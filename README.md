# 🚀 ChatGPT 搜索 Skill 使用指南

## 📦 安装

Skill 已创建在：`C:\Users\79066\.openclaw\workspace\skills\chatgpt-search\`

**无需额外安装**，直接使用即可！

## ⚡ 快速开始

### **方式 1：命令行调用**

```bash
# 基础搜索
openclaw skill run chatgpt-search --query "你的问题"

# 带超时设置
openclaw skill run chatgpt-search --query "复杂问题" --timeout 60000

# 保存结果
openclaw skill run chatgpt-search --query "研究问题" --save-result --output-path result.json
```

### **方式 2：对话中调用**

```
@chatgpt-search 量子计算的工作原理是什么？
```

### **方式 3：编程调用**

```javascript
const { chatgptSearch } = require('./skills/chatgpt-search');

const result = await chatgptSearch({
  query: 'OpenClaw 的最新功能',
  model: 'auto',
  waitForAnswer: true,
  timeout: 30000,
});

console.log(result.answer);
```

## 🎯 使用场景

### **场景 1：快速知识查询**

```bash
openclaw skill run chatgpt-search --query "今天香港天气"
```

### **场景 2：技术研究**

```bash
openclaw skill run chatgpt-search --query "多智能体系统架构 2026" --timeout 60000
```

### **场景 3：代码问题**

```bash
openclaw skill run chatgpt-search --query "Python 异步 HTTP 请求实现"
```

### **场景 4：数据分析**

```bash
openclaw skill run chatgpt-search --query "2026 AI 行业趋势分析" --save-result
```

## 📋 完整参数

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `--query` | string | ✅ | - | 搜索问题 |
| `--model` | string | ❌ | 'auto' | 模型选择 |
| `--timeout` | number | ❌ | 30000 | 超时时间 (ms) |
| `--wait-for-answer` | boolean | ❌ | true | 等待回答 |
| `--save-result` | boolean | ❌ | false | 保存结果 |
| `--output-path` | string | ❌ | null | 保存路径 |

## 🔧 前置要求

### **1. 浏览器配置**

确保 `openclaw.json` 中已配置：

```json5
{
  "browser": {
    "enabled": true,
    "profiles": {
      "user": {
        "driver": "existing-session",
        "attachOnly": true
      }
    }
  }
}
```

### **2. Chrome 浏览器**

- ✅ Chrome 已安装（版本 120+）
- ✅ Chrome 已运行（至少一个标签页）
- ✅ 已登录 ChatGPT（首次需要）

### **3. OpenClaw 版本**

- ✅ OpenClaw >= 2026.3.0
- ✅ Node.js >= 18.0.0

## 🛠️ 故障排除

### **问题 1：浏览器未连接**

```bash
# 检查状态
openclaw browser --profile user status

# 重新启动
openclaw browser --profile user start
```

### **问题 2：登录失效**

1. 手动打开 https://chatgpt.com
2. 重新登录账号
3. 保持浏览器运行
4. 重试 Skill

### **问题 3：超时错误**

```bash
# 增加超时时间
openclaw skill run chatgpt-search --query "长问题" --timeout 60000
```

### **问题 4：找不到输入框**

- 刷新 ChatGPT 页面
- 确认页面完全加载
- 检查网络连接

## 📊 输出示例

### **成功响应**

```json
{
  "success": true,
  "query": "OpenClaw 是什么？",
  "answer": "OpenClaw 是一个 AI 代理运行时环境...",
  "timestamp": "2026-03-19T03:26:00Z",
  "model": "auto",
  "conversationId": "abc123",
  "screenshot": null
}
```

### **错误响应**

```json
{
  "success": false,
  "error": "浏览器超时",
  "errorCode": "BROWSER_TIMEOUT",
  "suggestion": "增加 timeout 参数值，或检查网络连接"
}
```

## 🔄 集成到其他工作流

### **示例 1：多步骤研究**

```javascript
// 1. 搜索主题
const search1 = await chatgptSearch({
  query: '多智能体系统架构',
});

// 2. 深入搜索
const search2 = await chatgptSearch({
  query: `基于${search1.answer}，详细说明实现细节`,
});

// 3. 保存结果
await saveResults([search1, search2]);
```

### **示例 2：批量搜索**

```javascript
const queries = [
  'AI 发展趋势 2026',
  '多智能体技术',
  '浏览器自动化',
];

const results = await Promise.all(
  queries.map(q => chatgptSearch({ query: q }))
);
```

## 📝 最佳实践

1. **合理设置超时** - 复杂问题设置 60 秒以上
2. **保存重要结果** - 使用 `--save-result` 参数
3. **避免频繁调用** - 防止触发速率限制
4. **保护隐私** - 不搜索敏感信息
5. **验证结果** - AI 可能犯错，重要信息需核实

## 🆘 获取帮助

```bash
# 查看 Skill 帮助
openclaw skill help chatgpt-search

# 查看浏览器状态
openclaw browser status

# 查看日志
openclaw logs --skill chatgpt-search
```

## 📚 相关资源

- [OpenClaw 文档](https://docs.openclaw.ai)
- [浏览器工具文档](https://docs.openclaw.ai/tools/browser)
- [Skill 开发指南](https://docs.openclaw.ai/tools/skills)

## 🎉 开始使用

```bash
# 现在就试试！
openclaw skill run chatgpt-search --query "OpenClaw 的最新功能"
```

祝你使用愉快！🚀
