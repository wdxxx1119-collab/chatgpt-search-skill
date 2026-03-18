# ChatGPT 搜索 Skill

使用浏览器自动化调用 ChatGPT 进行智能搜索的 Skill。

## 📖 功能描述

通过 OpenClaw 浏览器工具自动：
1. 打开 ChatGPT 网站
2. 输入搜索问题
3. 等待 AI 回答
4. 返回搜索结果

**优势：**
- ✅ 自动继承登录状态（使用 `profile="user"`）
- ✅ 无需重复登录
- ✅ 支持复杂问题搜索
- ✅ 可集成到其他工作流

## 🚀 使用方法

### **基础用法**

```bash
openclaw skill run chatgpt-search --query "你的问题"
```

### **在对话中使用**

```
@chatgpt-search 量子计算的工作原理是什么？
```

### **编程调用**

```javascript
const result = await skill.run('chatgpt-search', {
  query: 'OpenClaw 的最新功能',
  model: 'auto',  // 或 'gpt-4', 'gpt-3.5-turbo'
  waitForAnswer: true,
  timeout: 30000
});
```

## 📋 参数说明

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `query` | string | 必填 | 要搜索的问题 |
| `model` | string | 'auto' | ChatGPT 模型选择 |
| `waitForAnswer` | boolean | true | 是否等待回答 |
| `timeout` | number | 30000 | 超时时间（毫秒） |
| `saveResult` | boolean | false | 是否保存结果到文件 |
| `outputPath` | string | null | 结果保存路径 |

## 🔧 配置选项

### **浏览器配置**

在 `openclaw.json` 中确保已配置：

```json5
{
  "browser": {
    "enabled": true,
    "profiles": {
      "user": {
        "driver": "existing-session",
        "attachOnly": true,
        "color": "#00AA00"
      }
    }
  }
}
```

### **Skill 配置**

在 `skill-config.json` 中：

```json5
{
  "chatgpt-search": {
    "enabled": true,
    "defaultModel": "auto",
    "defaultTimeout": 30000,
    "autoSave": false,
    "saveDirectory": "./search-results"
  }
}
```

## 📤 输出格式

### **成功响应**

```json
{
  "success": true,
  "query": "你的问题",
  "answer": "ChatGPT 的回答内容",
  "timestamp": "2026-03-19T03:26:00Z",
  "model": "auto",
  "conversationId": "abc123",
  "screenshot": "path/to/screenshot.png"
}
```

### **错误响应**

```json
{
  "success": false,
  "error": "错误描述",
  "errorCode": "BROWSER_TIMEOUT",
  "suggestion": "建议的解决方案"
}
```

## 🎯 使用场景

### **1. 快速搜索**

```
@chatgpt-search 今天香港天气如何？
```

### **2. 技术研究**

```
@chatgpt-search 多智能体系统的最新架构有哪些？
```

### **3. 代码问题**

```
@chatgpt-search 如何用 Python 实现异步 HTTP 请求？
```

### **4. 数据分析**

```
@chatgpt-search 分析 2026 年 AI 行业发展趋势
```

## 🔗 相关 Skill

- `browser-automation` - 通用浏览器自动化
- `web-search` - 通用网页搜索
- `screenshot-capture` - 截图保存
- `pdf-export` - 导出为 PDF

## ⚠️ 注意事项

1. **需要登录状态** - 首次使用需手动登录 ChatGPT
2. **网络要求** - 需要稳定的网络连接
3. **速率限制** - 避免频繁调用触发限制
4. **隐私保护** - 不要搜索敏感信息

## 🐛 故障排除

### **问题：浏览器未连接**

```bash
# 检查浏览器状态
openclaw browser --profile user status

# 重新启动浏览器
openclaw browser --profile user start
```

### **问题：登录状态失效**

- 手动打开 ChatGPT 重新登录
- 清除浏览器 Cookie 后重试
- 检查 `profile="user"` 配置

### **问题：超时错误**

- 增加 `timeout` 参数值
- 检查网络连接
- 确认 ChatGPT 服务可用

## 📝 更新日志

- **v1.0.0** (2026-03-19) - 初始版本
  - 基础搜索功能
  - 浏览器自动化集成
  - 结果保存支持

## 📄 许可证

MIT License

## 👥 作者

Created by OpenClaw Community
