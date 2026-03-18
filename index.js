#!/usr/bin/env node

/**
 * ChatGPT 搜索 Skill - 主执行脚本
 * 
 * 功能：通过浏览器自动化调用 ChatGPT 进行智能搜索
 * 版本：1.0.0
 * 日期：2026-03-19
 */

const { browser } = require('@openclaw/tools');

// 配置常量
const CONFIG = {
  chatgptUrl: 'https://chatgpt.com',
  defaultTimeout: 30000,
  defaultModel: 'auto',
  loadWaitTime: 5000,
  answerWaitTime: 10000,
};

/**
 * 主函数：执行 ChatGPT 搜索
 * 
 * @param {Object} params - 参数对象
 * @param {string} params.query - 搜索问题（必填）
 * @param {string} params.model - 模型选择（可选，默认 'auto'）
 * @param {boolean} params.waitForAnswer - 是否等待回答（可选，默认 true）
 * @param {number} params.timeout - 超时时间（可选，默认 30000ms）
 * @param {boolean} params.saveResult - 是否保存结果（可选，默认 false）
 * @param {string} params.outputPath - 结果保存路径（可选）
 * 
 * @returns {Promise<Object>} 搜索结果
 */
async function chatgptSearch(params) {
  const {
    query,
    model = CONFIG.defaultModel,
    waitForAnswer = true,
    timeout = CONFIG.defaultTimeout,
    saveResult = false,
    outputPath = null,
  } = params;

  // 参数验证
  if (!query || typeof query !== 'string') {
    throw new Error('缺少必填参数：query（搜索问题）');
  }

  console.log(`🔍 开始 ChatGPT 搜索：${query}`);
  console.log(`⏱️  超时时间：${timeout}ms`);

  try {
    // 步骤 1：打开 ChatGPT 网站
    console.log('📱 步骤 1：打开 ChatGPT...');
    const openResult = await browser({
      action: 'open',
      profile: 'user',
      targetUrl: CONFIG.chatgptUrl,
      timeoutMs: timeout,
    });

    const targetId = openResult.targetId;
    console.log(`✅ ChatGPT 已打开，标签页 ID: ${targetId}`);

    // 步骤 2：等待页面加载
    console.log('⏳ 步骤 2：等待页面加载...');
    await sleep(CONFIG.loadWaitTime);

    // 步骤 3：获取页面快照，找到输入框
    console.log('📸 步骤 3：获取页面快照...');
    const snapshot = await browser({
      action: 'snapshot',
      profile: 'user',
      targetId: targetId,
      compact: true,
      refs: 'aria',
    });

    // 解析输入框引用（通常是最主要的 textbox）
    const inputRef = findInputRef(snapshot);
    if (!inputRef) {
      throw new Error('未找到 ChatGPT 输入框，请检查页面是否加载完成');
    }
    console.log(`✅ 找到输入框，引用：${inputRef}`);

    // 步骤 4：输入问题
    console.log('✍️  步骤 4：输入问题...');
    await browser({
      action: 'act',
      kind: 'type',
      profile: 'user',
      targetId: targetId,
      ref: inputRef,
      text: query,
    });
    console.log('✅ 问题已输入');

    // 步骤 5：提交问题（按 Enter）
    console.log('🚀 步骤 5：提交问题...');
    await browser({
      action: 'act',
      kind: 'press',
      profile: 'user',
      targetId: targetId,
      key: 'Enter',
    });
    console.log('✅ 问题已提交');

    // 步骤 6：等待回答
    let answer = '';
    if (waitForAnswer) {
      console.log('⏳ 步骤 6：等待 ChatGPT 回答...');
      await sleep(CONFIG.answerWaitTime);

      // 获取回答内容
      const answerSnapshot = await browser({
        action: 'snapshot',
        profile: 'user',
        targetId: targetId,
        compact: false,
        refs: 'aria',
      });

      answer = extractAnswer(answerSnapshot);
      console.log('✅ 已获取回答');
    }

    // 步骤 7：截图保存（可选）
    let screenshotPath = null;
    if (saveResult) {
      console.log('📷 步骤 7：截图保存...');
      const screenshotResult = await browser({
        action: 'screenshot',
        profile: 'user',
        targetId: targetId,
        fullPage: true,
      });
      screenshotPath = screenshotResult.path;
      console.log(`✅ 截图已保存：${screenshotPath}`);
    }

    // 构建结果对象
    const result = {
      success: true,
      query: query,
      answer: answer,
      timestamp: new Date().toISOString(),
      model: model,
      targetId: targetId,
      screenshot: screenshotPath,
    };

    // 保存到文件（可选）
    if (saveResult && outputPath) {
      await saveResultToFile(result, outputPath);
      console.log(`✅ 结果已保存到：${outputPath}`);
    }

    console.log('🎉 ChatGPT 搜索完成！');
    return result;

  } catch (error) {
    console.error('❌ ChatGPT 搜索失败:', error.message);
    return {
      success: false,
      error: error.message,
      errorCode: getErrorCode(error),
      suggestion: getSuggestion(error),
    };
  }
}

/**
 * 辅助函数：查找输入框引用
 */
function findInputRef(snapshot) {
  // 查找主要的 textbox 元素
  const textboxMatch = snapshot.match(/textbox\s+\[ref=([^\]]+)\]/);
  if (textboxMatch) {
    return textboxMatch[1];
  }

  // 备用：查找 combobox
  const comboboxMatch = snapshot.match(/combobox\s+"搜索"\s+\[ref=([^\]]+)\]/);
  if (comboboxMatch) {
    return comboboxMatch[1];
  }

  return null;
}

/**
 * 辅助函数：从快照中提取回答
 */
function extractAnswer(snapshot) {
  // 提取 ChatGPT 回答的文本内容
  const lines = snapshot.split('\n');
  const answerLines = [];
  let inAnswer = false;

  for (const line of lines) {
    if (line.includes('ChatGPT 说：')) {
      inAnswer = true;
      continue;
    }

    if (inAnswer) {
      if (line.includes('button') || line.includes('textbox')) {
        break;
      }
      if (line.includes('statictext')) {
        const textMatch = line.match(/statictext\s+"([^"]+)"/);
        if (textMatch) {
          answerLines.push(textMatch[1]);
        }
      }
    }
  }

  return answerLines.join('\n');
}

/**
 * 辅助函数：延迟执行
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 辅助函数：获取错误代码
 */
function getErrorCode(error) {
  const message = error.message.toLowerCase();
  if (message.includes('timeout')) return 'BROWSER_TIMEOUT';
  if (message.includes('not found')) return 'ELEMENT_NOT_FOUND';
  if (message.includes('login')) return 'LOGIN_REQUIRED';
  if (message.includes('network')) return 'NETWORK_ERROR';
  return 'UNKNOWN_ERROR';
}

/**
 * 辅助函数：获取错误建议
 */
function getSuggestion(error) {
  const code = getErrorCode(error);
  switch (code) {
    case 'BROWSER_TIMEOUT':
      return '增加 timeout 参数值，或检查网络连接';
    case 'ELEMENT_NOT_FOUND':
      return '刷新页面后重试，或检查 ChatGPT 是否正常加载';
    case 'LOGIN_REQUIRED':
      return '请手动登录 ChatGPT 后重试';
    case 'NETWORK_ERROR':
      return '检查网络连接，确认可以访问 ChatGPT';
    default:
      return '请查看错误日志，或联系技术支持';
  }
}

/**
 * 辅助函数：保存结果到文件
 */
async function saveResultToFile(result, outputPath) {
  const fs = require('fs').promises;
  await fs.writeFile(outputPath, JSON.stringify(result, null, 2), 'utf-8');
}

// 导出模块
module.exports = {
  chatgptSearch,
  CONFIG,
};
