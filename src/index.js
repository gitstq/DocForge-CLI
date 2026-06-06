const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const ora = require('ora');
const glob = require('glob');
const { execSync } = require('child_process');

class DocForge {
  constructor() {
    this.config = {
      version: '1.0.0',
      templatesDir: path.join(__dirname, '../templates'),
      defaultTemplate: 'standard'
    };
  }

  async init(options = {}) {
    const spinner = ora('Initializing DocForge...').start();
    try {
      const configPath = path.join(process.cwd(), 'docforge.config.json');
      const config = {
        name: path.basename(process.cwd()),
        template: options.template || 'standard',
        language: 'zh-CN',
        outputDir: './docs',
        sourceDir: './src',
        include: ['**/*.js', '**/*.ts', '**/*.py', '**/*.java', '**/*.go'],
        exclude: ['node_modules/**', 'dist/**', 'build/**', 'test/**', 'tests/**'],
        features: {
          autoGenerate: true,
          deepAnalysis: false,
          multiLanguage: true,
          codeDiagrams: true,
          apiDocs: true
        }
      };
      await fs.writeJson(configPath, config, { spaces: 2 });
      spinner.succeed(chalk.green('DocForge initialized successfully!'));
      console.log(chalk.blue('Config file:'), configPath);
    } catch (error) {
      spinner.fail(chalk.red(`Initialization failed: ${error.message}`));
      process.exit(1);
    }
  }

  async generate(options = {}) {
    const spinner = ora('Analyzing source code...').start();
    try {
      const config = await this.loadConfig();
      const inputDir = options.input || config.sourceDir;
      const outputDir = options.output || config.outputDir;
      const format = options.format || 'markdown';
      const language = options.language || config.language;
      const deepMode = options.deep || config.features.deepAnalysis;

      if (!await fs.pathExists(inputDir)) {
        throw new Error(`Source directory not found: ${inputDir}`);
      }

      await fs.ensureDir(outputDir);

      const files = await this.scanSourceFiles(inputDir, config);
      spinner.text = `Found ${files.length} source files, analyzing...`;

      const analysis = await this.analyzeFiles(files, deepMode);
      spinner.text = 'Generating documentation...';

      await this.generateDocs(analysis, outputDir, format, language);

      spinner.succeed(chalk.green(`Documentation generated successfully!`));
      console.log(chalk.blue('Output directory:'), path.resolve(outputDir));
      console.log(chalk.blue('Files analyzed:'), files.length);
      console.log(chalk.blue('Functions documented:'), analysis.functions.length);
      console.log(chalk.blue('Classes documented:'), analysis.classes.length);
    } catch (error) {
      spinner.fail(chalk.red(`Generation failed: ${error.message}`));
      process.exit(1);
    }
  }

  async watch(options = {}) {
    const chokidar = require('chokidar');
    const inputDir = options.input || './src';
    const outputDir = options.output || './docs';

    console.log(chalk.blue(`Watching ${inputDir} for changes...`));
    
    const watcher = chokidar.watch(inputDir, {
      ignored: /node_modules|\.git/,
      persistent: true
    });

    watcher.on('change', async (filePath) => {
      console.log(chalk.yellow(`File changed: ${filePath}`));
      await this.generate({ input: inputDir, output: outputDir });
    });

    watcher.on('add', async (filePath) => {
      console.log(chalk.yellow(`File added: ${filePath}`));
      await this.generate({ input: inputDir, output: outputDir });
    });
  }

  async validate(options = {}) {
    const spinner = ora('Validating documentation...').start();
    try {
      const docsDir = options.docs || './docs';
      const sourceDir = options.source || './src';

      const sourceFiles = await this.scanSourceFiles(sourceDir, {});
      const docFiles = await glob.glob('**/*.md', { cwd: docsDir });

      const issues = [];
      const stats = {
        sourceFiles: sourceFiles.length,
        docFiles: docFiles.length,
        coverage: 0,
        missingDocs: [],
        quality: 0
      };

      for (const sourceFile of sourceFiles) {
        const basename = path.basename(sourceFile, path.extname(sourceFile));
        const hasDoc = docFiles.some(doc => doc.includes(basename));
        if (!hasDoc) {
          stats.missingDocs.push(sourceFile);
        }
      }

      stats.coverage = sourceFiles.length > 0 
        ? ((sourceFiles.length - stats.missingDocs.length) / sourceFiles.length * 100).toFixed(1)
        : 0;

      spinner.succeed(chalk.green('Validation complete!'));
      console.log(chalk.blue('Documentation Coverage:'), `${stats.coverage}%`);
      console.log(chalk.blue('Source files:'), stats.sourceFiles);
      console.log(chalk.blue('Doc files:'), stats.docFiles);
      
      if (stats.missingDocs.length > 0) {
        console.log(chalk.yellow('Missing documentation for:'));
        stats.missingDocs.forEach(file => console.log(chalk.yellow(`  - ${file}`)));
      }
    } catch (error) {
      spinner.fail(chalk.red(`Validation failed: ${error.message}`));
    }
  }

  async template(options = {}) {
    if (options.list) {
      console.log(chalk.blue('Available templates:'));
      const templates = await fs.readdir(this.config.templatesDir);
      templates.forEach(t => console.log(chalk.green(`  - ${t}`)));
    }
    if (options.create) {
      console.log(chalk.blue(`Creating template: ${options.create}`));
    }
  }

  async loadConfig() {
    const configPath = path.join(process.cwd(), 'docforge.config.json');
    if (await fs.pathExists(configPath)) {
      return await fs.readJson(configPath);
    }
    return {
      sourceDir: './src',
      outputDir: './docs',
      language: 'zh-CN',
      include: ['**/*.js', '**/*.ts', '**/*.py'],
      exclude: ['node_modules/**'],
      features: { deepAnalysis: false }
    };
  }

  async scanSourceFiles(dir, config) {
    const patterns = config.include || ['**/*.js', '**/*.ts', '**/*.py'];
    const exclude = config.exclude || ['node_modules/**'];
    
    const files = [];
    for (const pattern of patterns) {
      const matches = await glob.glob(pattern, {
        cwd: dir,
        absolute: true,
        ignore: exclude
      });
      files.push(...matches);
    }
    return [...new Set(files)];
  }

  async analyzeFiles(files, deepMode = false) {
    const analysis = {
      files: [],
      functions: [],
      classes: [],
      modules: [],
      dependencies: [],
      complexity: {
        total: 0,
        average: 0,
        max: 0
      }
    };

    for (const file of files) {
      const content = await fs.readFile(file, 'utf8');
      const fileAnalysis = this.analyzeFile(content, file);
      
      analysis.files.push({
        path: file,
        language: this.detectLanguage(file),
        lines: content.split('\n').length,
        ...fileAnalysis
      });
      
      analysis.functions.push(...fileAnalysis.functions);
      analysis.classes.push(...fileAnalysis.classes);
    }

    analysis.complexity.total = analysis.functions.reduce((sum, f) => sum + (f.complexity || 1), 0);
    analysis.complexity.average = analysis.functions.length > 0 
      ? (analysis.complexity.total / analysis.functions.length).toFixed(2) 
      : 0;

    return analysis;
  }

  analyzeFile(content, filePath) {
    const ext = path.extname(filePath);
    const result = {
      functions: [],
      classes: [],
      imports: [],
      exports: []
    };

    const functionPatterns = [
      /(?:async\s+)?function\s+(\w+)\s*\([^)]*\)/g,
      /(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s+)?\([^)]*\)\s*=>/g,
      /(?:^|\s{2,})(?!if|for|while|switch|catch)(\w+)\s*\([^)]*\)\s*\{/gm,
      /def\s+(\w+)\s*\([^)]*\)/g
    ];

    const classPatterns = [
      /class\s+(\w+)(?:\s+extends\s+(\w+))?/g,
      /class\s+(\w+)(?:\s*\([^)]*\))?\s*:/g
    ];

    for (const pattern of functionPatterns) {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        result.functions.push({
          name: match[1],
          line: content.substring(0, match.index).split('\n').length,
          complexity: this.calculateComplexity(content, match.index)
        });
      }
    }

    for (const pattern of classPatterns) {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        result.classes.push({
          name: match[1],
          extends: match[2] || null,
          line: content.substring(0, match.index).split('\n').length
        });
      }
    }

    const importPattern = /(?:import|require|from)\s+['"]([^'"]+)['"]/g;
    let importMatch;
    while ((importMatch = importPattern.exec(content)) !== null) {
      result.imports.push(importMatch[1]);
    }

    return result;
  }

  calculateComplexity(content, startIndex) {
    const snippet = content.substring(startIndex, startIndex + 500);
    let complexity = 1;
    complexity += (snippet.match(/if\s*\(/g) || []).length;
    complexity += (snippet.match(/else\s+if/g) || []).length;
    complexity += (snippet.match(/for\s*\(/g) || []).length;
    complexity += (snippet.match(/while\s*\(/g) || []).length;
    complexity += (snippet.match(/switch\s*\(/g) || []).length;
    complexity += (snippet.match(/catch\s*\(/g) || []).length;
    return complexity;
  }

  detectLanguage(filePath) {
    const ext = path.extname(filePath);
    const languages = {
      '.js': 'JavaScript',
      '.ts': 'TypeScript',
      '.py': 'Python',
      '.java': 'Java',
      '.go': 'Go',
      '.rs': 'Rust',
      '.cpp': 'C++',
      '.c': 'C',
      '.rb': 'Ruby'
    };
    return languages[ext] || 'Unknown';
  }

  async generateDocs(analysis, outputDir, format, language) {
    if (format === 'markdown') {
      await this.generateMarkdownDocs(analysis, outputDir, language);
    } else if (format === 'html') {
      await this.generateHtmlDocs(analysis, outputDir, language);
    } else if (format === 'json') {
      await fs.writeJson(path.join(outputDir, 'analysis.json'), analysis, { spaces: 2 });
    }
  }

  async generateMarkdownDocs(analysis, outputDir, language) {
    const i18n = this.getI18n(language);
    
    let mainDoc = `# ${i18n.title}\n\n`;
    mainDoc += `> ${i18n.generatedBy}\n\n`;
    mainDoc += `## ${i18n.overview}\n\n`;
    mainDoc += `- **${i18n.totalFiles}**: ${analysis.files.length}\n`;
    mainDoc += `- **${i18n.totalFunctions}**: ${analysis.functions.length}\n`;
    mainDoc += `- **${i18n.totalClasses}**: ${analysis.classes.length}\n`;
    mainDoc += `- **${i18n.avgComplexity}**: ${analysis.complexity.average}\n\n`;

    mainDoc += `## ${i18n.fileStructure}\n\n`;
    for (const file of analysis.files) {
      const relativePath = path.relative(process.cwd(), file.path);
      mainDoc += `### ${relativePath}\n\n`;
      mainDoc += `- **${i18n.language}**: ${file.language}\n`;
      mainDoc += `- **${i18n.lines}**: ${file.lines}\n`;
      
      if (file.functions.length > 0) {
        mainDoc += `- **${i18n.functions}**:\n`;
        for (const func of file.functions) {
          mainDoc += `  - \`${func.name}\` (Line ${func.line}, Complexity: ${func.complexity})\n`;
        }
      }
      
      if (file.classes.length > 0) {
        mainDoc += `- **${i18n.classes}**:\n`;
        for (const cls of file.classes) {
          mainDoc += `  - \`${cls.name}\`${cls.extends ? ` extends ${cls.extends}` : ''}\n`;
        }
      }
      mainDoc += '\n';
    }

    if (analysis.functions.length > 0) {
      mainDoc += `## ${i18n.functionIndex}\n\n`;
      mainDoc += `| ${i18n.name} | ${i18n.file} | ${i18n.line} | ${i18n.complexity} |\n`;
      mainDoc += `|------|------|------|-----------|\n`;
      for (const func of analysis.functions) {
        const fileName = path.basename(func.file || 'unknown');
        mainDoc += `| ${func.name} | ${fileName} | ${func.line} | ${func.complexity} |\n`;
      }
      mainDoc += '\n';
    }

    await fs.writeFile(path.join(outputDir, 'README.md'), mainDoc);
  }

  getI18n(language) {
    const i18n = {
      'zh-CN': {
        title: '📚 项目文档',
        generatedBy: '由 DocForge-CLI 自动生成',
        overview: '📊 项目概览',
        totalFiles: '源文件总数',
        totalFunctions: '函数总数',
        totalClasses: '类总数',
        avgComplexity: '平均复杂度',
        fileStructure: '📁 文件结构',
        language: '语言',
        lines: '代码行数',
        functions: '函数列表',
        classes: '类列表',
        functionIndex: '🔍 函数索引',
        name: '名称',
        file: '文件',
        line: '行号',
        complexity: '复杂度'
      },
      'zh-TW': {
        title: '📚 專案文件',
        generatedBy: '由 DocForge-CLI 自動產生',
        overview: '📊 專案概覽',
        totalFiles: '原始檔案總數',
        totalFunctions: '函式總數',
        totalClasses: '類別總數',
        avgComplexity: '平均複雜度',
        fileStructure: '📁 檔案結構',
        language: '語言',
        lines: '程式碼行數',
        functions: '函式列表',
        classes: '類別列表',
        functionIndex: '🔍 函式索引',
        name: '名稱',
        file: '檔案',
        line: '行號',
        complexity: '複雜度'
      },
      'en': {
        title: '📚 Project Documentation',
        generatedBy: 'Generated by DocForge-CLI',
        overview: '📊 Project Overview',
        totalFiles: 'Total Source Files',
        totalFunctions: 'Total Functions',
        totalClasses: 'Total Classes',
        avgComplexity: 'Average Complexity',
        fileStructure: '📁 File Structure',
        language: 'Language',
        lines: 'Lines of Code',
        functions: 'Functions',
        classes: 'Classes',
        functionIndex: '🔍 Function Index',
        name: 'Name',
        file: 'File',
        line: 'Line',
        complexity: 'Complexity'
      }
    };
    return i18n[language] || i18n['en'];
  }
}

module.exports = DocForge;
