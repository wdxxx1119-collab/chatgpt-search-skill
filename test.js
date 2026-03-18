#!/usr/bin/env node

/**
 * ChatGPT Search Skill - 测试脚本
 * 
 * 用法：node test.js
 */

const { chatgptSearch } = require('./index');

async function runTests() {
  console.log('🧪 开始 ChatGPT Search Skill 测试...\n');

  // 测试 1：基础搜索
  console.log('=== 测试 1：基础搜索 ===');
  try {
    const result1 = await chatgptSearch({
      query: 'OpenClaw 是什么？',
      timeout: 30000,
    });
    console.log('✅ 测试 1 通过:', result1.success ? '成功' : '失败');
    if (result1.answer) {
      console.log('📝 回答预览:', result1.answer.substring(0, 100) + '...');
    }
  } catch (error) {
    console.log('❌ 测试 1 失败:', error.message);
  }

  console.log('\n');

  // 测试 2：带保存的搜索
  console.log('=== 测试 2：保存搜索结果 ===');
  try {
    const result2 = await chatgptSearch({
      query: '2026 年 AI 发展趋势',
      timeout: 30000,
      saveResult: true,
      outputPath: './test-result.json',
    });
    console.log('✅ 测试 2 通过:', result2.success ? '成功' : '失败');
  } catch (error) {
    console.log('❌ 测试 2 失败:', error.message);
  }

  console.log('\n');

  // 测试 3：错误处理（空查询）
  console.log('=== 测试 3：错误处理（空查询）===');
  try {
    const result3 = await chatgptSearch({
      query: '',
    });
    console.log('❌ 测试 3 失败：应该抛出错误');
  } catch (error) {
    console.log('✅ 测试 3 通过：正确捕获错误 -', error.message);
  }

  console.log('\n');
  console.log('🎉 测试完成！');
}

// 运行测试
runTests().catch(console.error);
