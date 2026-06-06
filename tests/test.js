const DocForge = require('../src/index');
const fs = require('fs-extra');
const path = require('path');
const assert = require('assert');

async function runTests() {
  console.log('🧪 Running DocForge-CLI Tests...\n');
  
  const forge = new DocForge();
  const testDir = path.join(__dirname, 'fixtures');
  
  // Test 1: Language Detection
  console.log('Test 1: Language Detection');
  assert.strictEqual(forge.detectLanguage('test.js'), 'JavaScript');
  assert.strictEqual(forge.detectLanguage('test.py'), 'Python');
  assert.strictEqual(forge.detectLanguage('test.java'), 'Java');
  console.log('✅ Language Detection passed\n');
  
  // Test 2: File Analysis
  console.log('Test 2: File Analysis');
  const testCode = `
class TestClass {
  constructor() {}
  
  async testMethod() {
    if (true) {
      for (let i = 0; i < 10; i++) {
        console.log(i);
      }
    }
  }
}

function helperFunction() {
  return 42;
}
`;
  const analysis = forge.analyzeFile(testCode, 'test.js');
  assert.strictEqual(analysis.classes.length, 1);
  assert.strictEqual(analysis.functions.length, 2); // testMethod + helperFunction (constructor not matched by current patterns)
  assert.strictEqual(analysis.classes[0].name, 'TestClass');
  console.log('✅ File Analysis passed\n');
  
  // Test 3: Complexity Calculation
  console.log('Test 3: Complexity Calculation');
  const complexCode = `
function complexFunction() {
  if (a) {
    if (b) {
      for (let i = 0; i < 10; i++) {
        while (c) {
          switch (d) {
            case 1: break;
          }
        }
      }
    }
  }
}
`;
  const complexAnalysis = forge.analyzeFile(complexCode, 'test.js');
  assert(complexAnalysis.functions[0].complexity > 5, 'Complexity should be high');
  console.log('✅ Complexity Calculation passed\n');
  
  // Test 4: i18n Support
  console.log('Test 4: i18n Support');
  const zhCN = forge.getI18n('zh-CN');
  const zhTW = forge.getI18n('zh-TW');
  const en = forge.getI18n('en');
  assert(zhCN.title.includes('项目文档'));
  assert(zhTW.title.includes('專案文件'));
  assert(en.title.includes('Project Documentation'));
  console.log('✅ i18n Support passed\n');
  
  console.log('🎉 All tests passed!');
}

runTests().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
