<div align="center">

# 🚀 DocForge-CLI

**轻量级终端AI文档自动生成引擎**

*Lightweight Terminal AI Documentation Auto-Generation Engine*

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D16.0.0-green)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/gitstq/DocForge-CLI?style=social)](https://github.com/gitstq/DocForge-CLI)

[简体中文](#简体中文) | [繁體中文](#繁體中文) | [English](#english)

</div>

---

## 简体中文

### 🎉 项目介绍

**DocForge-CLI** 是一款轻量级终端AI文档自动生成引擎，灵感来源于 [APIDocForge](https://github.com/gitstq/APIDocForge) 和 [LiteParse](https://github.com/run-llama/liteparse) 等优秀项目。我们致力于解决开发者在项目维护过程中面临的**文档滞后、手动编写繁琐、多语言支持困难**等核心痛点。

与现有工具不同，DocForge-CLI 专注于**代码智能分析 → 自动化文档生成 → 多语言输出**的全链路闭环，无需复杂配置即可开箱即用。通过静态代码分析技术，自动提取函数、类、模块结构，生成包含复杂度分析、依赖关系、调用图谱的专业级文档。

**自研差异化亮点：**
- 🎯 **零依赖核心**：纯Node.js实现，无需Python/Rust等运行时
- 🌍 **原生多语言**：内置简中、繁中、英文三种文档模板，一键切换
- ⚡ **实时监听**：支持文件变更自动重新生成文档
- 📊 **复杂度分析**：自动计算圈复杂度，识别代码风险点
- 🔍 **智能验证**：文档覆盖率检测，确保不遗漏任何源文件

### ✨ 核心特性

- **🤖 智能代码分析**：自动识别 JavaScript、TypeScript、Python、Java、Go、Rust 等主流语言的函数、类、模块结构
- **📝 多格式输出**：支持 Markdown、HTML、JSON 三种输出格式
- **🌏 多语言文档**：一键生成简体中文、繁体中文、英文三种语言版本的文档
- **👁️ 实时监听模式**：监控源码目录变更，自动增量更新文档
- **📈 复杂度评估**：基于圈复杂度算法，标记高风险函数
- **✅ 文档验证**：检测文档覆盖率，识别缺失文档的源文件
- **🎨 模板系统**：支持自定义文档模板，灵活适配团队规范
- **⚡ 高性能**：基于流式文件扫描，轻松处理万级文件项目

### 🚀 快速开始

#### 环境要求

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

#### 安装步骤

```bash
# 全局安装
npm install -g docforge-cli

# 或本地安装
npm install --save-dev docforge-cli
```

#### 本地启动

```bash
# 1. 初始化配置
docforge init

# 2. 生成文档（默认中文Markdown）
docforge generate -i ./src -o ./docs

# 3. 生成英文文档
docforge generate -i ./src -o ./docs-en -l en

# 4. 实时监听模式
docforge watch -i ./src -o ./docs

# 5. 验证文档完整性
docforge validate -s ./src -d ./docs
```

### 📖 详细使用指南

#### 命令列表

| 命令 | 别名 | 说明 |
|------|------|------|
| `init` | - | 初始化 DocForge 配置文件 |
| `generate` | `gen` | 分析源码并生成文档 |
| `watch` | - | 监听文件变化自动重新生成 |
| `validate` | - | 验证文档完整性和覆盖率 |
| `template` | - | 管理文档模板 |

#### generate 命令参数

```bash
docforge generate [选项]

选项：
  -i, --input <path>      源码目录 (默认: ./src)
  -o, --output <path>     输出目录 (默认: ./docs)
  -f, --format <type>     输出格式: markdown|html|json (默认: markdown)
  -l, --language <lang>   文档语言: zh-CN|zh-TW|en (默认: zh-CN)
  --deep                  启用深度分析模式
```

#### 配置文件示例

```json
{
  "name": "my-project",
  "template": "standard",
  "language": "zh-CN",
  "outputDir": "./docs",
  "sourceDir": "./src",
  "include": ["**/*.js", "**/*.ts", "**/*.py"],
  "exclude": ["node_modules/**", "dist/**", "test/**"],
  "features": {
    "autoGenerate": true,
    "deepAnalysis": false,
    "multiLanguage": true,
    "codeDiagrams": true,
    "apiDocs": true
  }
}
```

### 💡 设计思路与迭代规划

#### 技术选型原因

- **Node.js**：确保与前端生态无缝集成，降低使用门槛
- **glob + fs-extra**：成熟稳定的文件系统操作方案
- **Commander.js**：业界标准的CLI框架，提供优秀的命令行体验
- **Chalk + Ora**：美观的终端输出和进度指示

#### 后续迭代计划

- [ ] **v1.1.0**：支持 JSDoc/TSDoc 注释解析，生成API文档
- [ ] **v1.2.0**：增加 Mermaid 流程图自动生成
- [ ] **v1.3.0**：支持插件扩展机制
- [ ] **v2.0.0**：集成LLM能力，生成自然语言描述

### 📦 打包与部署指南

本项目为 **Node.js CLI 工具**，无需打包，直接通过 npm 发布：

```bash
# 本地测试
npm link

# 发布到 npm
npm publish
```

### 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！请遵循以下规范：

- **提交规范**：使用 Angular 提交规范 (`feat:` / `fix:` / `docs:` / `refactor:`)
- **代码风格**：遵循 ESLint 配置
- **测试覆盖**：新功能需附带测试用例

### 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源。

---

## 繁體中文

### 🎉 專案介紹

**DocForge-CLI** 是一款輕量級終端AI文件自動生成引擎，靈感來源於 [APIDocForge](https://github.com/gitstq/APIDocForge) 和 [LiteParse](https://github.com/run-llama/liteparse) 等優秀專案。我們致力於解決開發者在專案維護過程中面臨的**文件滯後、手動編寫繁瑣、多語言支援困難**等核心痛點。

與現有工具不同，DocForge-CLI 專注於**程式碼智慧分析 → 自動化文件生成 → 多語言輸出**的全鏈路閉環，無需複雜配置即可開箱即用。

**自研差異化亮點：**
- 🎯 **零依賴核心**：純Node.js實現，無需Python/Rust等執行時
- 🌍 **原生多語言**：內建簡中、繁中、英文三種文件模板，一鍵切換
- ⚡ **即時監聽**：支援檔案變更自動重新生成文件
- 📊 **複雜度分析**：自動計算圈複雜度，識別程式碼風險點
- 🔍 **智慧驗證**：文件覆蓋率檢測，確保不遺漏任何原始檔

### ✨ 核心特性

- **🤖 智慧程式碼分析**：自動識別 JavaScript、TypeScript、Python、Java、Go、Rust 等主流語言的函式、類別、模組結構
- **📝 多格式輸出**：支援 Markdown、HTML、JSON 三種輸出格式
- **🌏 多語言文件**：一鍵生成簡體中文、繁體中文、英文三種語言版本的文件
- **👁️ 即時監聽模式**：監控原始碼目錄變更，自動增量更新文件
- **📈 複雜度評估**：基於圈複雜度演算法，標記高風險函式
- **✅ 文件驗證**：檢測文件覆蓋率，識別缺失文件的原始檔
- **🎨 模板系統**：支援自定義文件模板，靈活適配團隊規範
- **⚡ 高效能**：基於流式檔案掃描，輕鬆處理萬級檔案專案

### 🚀 快速開始

#### 環境要求

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

#### 安裝步驟

```bash
# 全域安裝
npm install -g docforge-cli

# 或本地安裝
npm install --save-dev docforge-cli
```

#### 本地啟動

```bash
# 1. 初始化設定
docforge init

# 2. 生成文件（預設中文Markdown）
docforge generate -i ./src -o ./docs

# 3. 生成英文文件
docforge generate -i ./src -o ./docs-en -l en

# 4. 即時監聽模式
docforge watch -i ./src -o ./docs

# 5. 驗證文件完整性
docforge validate -s ./src -d ./docs
```

### 📖 詳細使用指南

#### 命令列表

| 命令 | 別名 | 說明 |
|------|------|------|
| `init` | - | 初始化 DocForge 設定檔 |
| `generate` | `gen` | 分析原始碼並生成文件 |
| `watch` | - | 監聽檔案變化自動重新生成 |
| `validate` | - | 驗證文件完整性和覆蓋率 |
| `template` | - | 管理文件模板 |

#### generate 命令參數

```bash
docforge generate [選項]

選項：
  -i, --input <path>      原始碼目錄 (預設: ./src)
  -o, --output <path>     輸出目錄 (預設: ./docs)
  -f, --format <type>     輸出格式: markdown|html|json (預設: markdown)
  -l, --language <lang>   文件語言: zh-CN|zh-TW|en (預設: zh-CN)
  --deep                  啟用深度分析模式
```

### 💡 設計思路與迭代規劃

#### 技術選型原因

- **Node.js**：確保與前端生態無縫整合，降低使用門檻
- **glob + fs-extra**：成熟穩定的檔案系統操作方案
- **Commander.js**：業界標準的CLI框架，提供優秀的命令列體驗

#### 後續迭代計劃

- [ ] **v1.1.0**：支援 JSDoc/TSDoc 註釋解析，生成API文件
- [ ] **v1.2.0**：增加 Mermaid 流程圖自動生成
- [ ] **v2.0.0**：整合LLM能力，生成自然語言描述

### 📦 打包與部署指南

本專案為 **Node.js CLI 工具**，無需打包，直接透過 npm 發布：

```bash
# 本地測試
npm link

# 發布到 npm
npm publish
```

### 🤝 貢獻指南

歡迎提交 Issue 和 Pull Request！請遵循以下規範：

- **提交規範**：使用 Angular 提交規範 (`feat:` / `fix:` / `docs:` / `refactor:`)
- **程式碼風格**：遵循 ESLint 配置
- **測試覆蓋**：新功能需附帶測試用例

### 📄 開源協議

本專案基於 [MIT License](LICENSE) 開源。

---

## English

### 🎉 Project Introduction

**DocForge-CLI** is a lightweight terminal AI documentation auto-generation engine, inspired by excellent projects like [APIDocForge](https://github.com/gitstq/APIDocForge) and [LiteParse](https://github.com/run-llama/liteparse). We focus on solving core pain points developers face: **outdated docs, manual writing overhead, and multi-language support difficulties**.

Unlike existing tools, DocForge-CLI provides a complete **code analysis → auto-generation → multi-language output** pipeline that works out of the box without complex configuration.

**Key Differentiators:**
- 🎯 **Zero-dependency core**: Pure Node.js implementation, no Python/Rust runtime needed
- 🌍 **Native multi-language**: Built-in Simplified Chinese, Traditional Chinese, and English templates
- ⚡ **Real-time watch**: Auto-regenerate docs on file changes
- 📊 **Complexity analysis**: Automatic cyclomatic complexity calculation
- 🔍 **Smart validation**: Documentation coverage detection

### ✨ Core Features

- **🤖 Intelligent Code Analysis**: Auto-detect functions, classes, and modules in JS, TS, Python, Java, Go, Rust
- **📝 Multi-format Output**: Markdown, HTML, and JSON support
- **🌏 Multi-language Docs**: One-click generation in three languages
- **👁️ Watch Mode**: Monitor source directory and auto-update docs
- **📈 Complexity Assessment**: Cyclomatic complexity-based risk marking
- **✅ Doc Validation**: Coverage detection for missing documentation
- **🎨 Template System**: Custom templates for team standards
- **⚡ High Performance**: Stream-based file scanning for large projects

### 🚀 Quick Start

#### Requirements

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

#### Installation

```bash
# Global install
npm install -g docforge-cli

# Or local install
npm install --save-dev docforge-cli
```

#### Usage

```bash
# 1. Initialize configuration
docforge init

# 2. Generate docs (default Chinese Markdown)
docforge generate -i ./src -o ./docs

# 3. Generate English docs
docforge generate -i ./src -o ./docs-en -l en

# 4. Watch mode
docforge watch -i ./src -o ./docs

# 5. Validate documentation
docforge validate -s ./src -d ./docs
```

### 📖 Detailed Usage Guide

#### Command Reference

| Command | Alias | Description |
|---------|-------|-------------|
| `init` | - | Initialize DocForge configuration |
| `generate` | `gen` | Analyze source and generate docs |
| `watch` | - | Watch files and auto-regenerate |
| `validate` | - | Validate doc completeness and coverage |
| `template` | - | Manage document templates |

#### Generate Options

```bash
docforge generate [options]

Options:
  -i, --input <path>      Source directory (default: ./src)
  -o, --output <path>     Output directory (default: ./docs)
  -f, --format <type>     Output format: markdown|html|json (default: markdown)
  -l, --language <lang>   Doc language: zh-CN|zh-TW|en (default: zh-CN)
  --deep                  Enable deep analysis mode
```

### 💡 Design Philosophy & Roadmap

#### Tech Stack Rationale

- **Node.js**: Seamless frontend ecosystem integration
- **glob + fs-extra**: Mature and stable file operations
- **Commander.js**: Industry-standard CLI framework

#### Roadmap

- [ ] **v1.1.0**: JSDoc/TSDoc annotation parsing for API docs
- [ ] **v1.2.0**: Auto-generated Mermaid flowcharts
- [ ] **v2.0.0**: LLM integration for natural language descriptions

### 📦 Packaging & Deployment

This is a **Node.js CLI tool** — no packaging needed, publish via npm:

```bash
# Local testing
npm link

# Publish to npm
npm publish
```

### 🤝 Contributing

Issues and Pull Requests are welcome! Please follow:

- **Commit convention**: Angular style (`feat:` / `fix:` / `docs:` / `refactor:`)
- **Code style**: Follow ESLint configuration
- **Test coverage**: New features require test cases

### 📄 License

This project is open-sourced under the [MIT License](LICENSE).

---

<div align="center">

**Made with ❤️ by gitstq**

[⭐ Star this repo](https://github.com/gitstq/DocForge-CLI) | [🐛 Report Issue](https://github.com/gitstq/DocForge-CLI/issues)

</div>
