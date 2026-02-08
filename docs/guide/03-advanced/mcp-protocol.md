---
title: MCP 协议集成
description: Model Context Protocol - 让 Claude Code 连接外部工具和数据源
---

# MCP 协议集成

MCP (Model Context Protocol) 是 AI 工具集成的开源标准，让 Claude Code 能够连接到数百个外部工具、数据库和 API。

---

## MCP 是什么

### 核心概念

**MCP 是一座桥梁**，连接 AI 助手和外部世界：

```
Claude Code ←→ MCP 服务器 ←→ 外部系统
```

### 为什么需要 MCP

没有 MCP 时，AI 的能力受限于：
- 只能操作本地文件
- 无法访问生产数据库
- 看不到监控数据
- 读不到 JIRA/Notion 中的信息

有了 MCP 后，Claude Code 可以：
- 查询生产数据库的订单数据
- 从 Sentry 获取错误堆栈
- 在 GitHub 上创建 PR 和 Issue
- 读取 Notion 文档作为上下文

### 实际例子

```bash
# 没有 MCP：只能看本地代码
User> 帮我分析 sales-report.ts

# 有 MCP：可以直接问数据库
User> 上个月销售额最高的产品是哪个？
# Claude 通过 MCP 连接数据库查询并返回结果
```

---

## 工作原理

### Client-Server 架构

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│ Claude Code │ ←──→    │ MCP 服务器   │ ←──→    │ 外部系统    │
│  (Client)   │  请求/  │  (Server)    │  数据/  │  (API/DB)   │
└─────────────┘  响应   └──────────────┘  操作   └─────────────┘
                      ↓
                 提供工具列表
                 执行工具调用
                 返回结果数据
```

### 工作流程

**1. 启动时**
```
Claude Code → 加载 MCP 服务器配置
MCP 服务器 → 返回可用工具列表
Claude Code → 知道能做什么（如 queryDatabase, createIssue）
```

**2. 对话时**
```
User: "查询上周的错误"
  ↓
Claude Code: 需要使用 Sentry MCP 工具
  ↓
调用 MCP: sentry.listErrors(timeRange="lastWeek")
  ↓
MCP 服务器 → 查询 Sentry API
  ↓
返回数据: [{errorId, message, count}]
  ↓
Claude Code: 分析并回答用户
```

### 传输方式

MCP 服务器通过三种方式与 Claude Code 通信：

| 传输 | 用途 | 示例 |
|------|------|------|
| **HTTP** | 远程云服务 | GitHub、Notion、Sentry |
| **SSE** | 需要实时推送的服务 | Asana、实时监控 |
| **stdio** | 本地进程/脚本 | 文件系统、本地数据库 |

> **技术细节**：官方 MCP 规范将 HTTP 和 SSE 统称为 "Streamable HTTP"，Claude Code CLI 为向后兼容保持独立选项。

---

## 能做什么

### 开发工具集成

**GitHub / GitLab**
- 审查 PR 代码
- 创建 Issue 追踪 bug
- 查看项目活跃度

```bash
User> 审查一下 PR #123
# Claude 调用 GitHub MCP 获取 PR diff，分析代码并给出建议
```

**JIRA / Linear**
- 创建任务卡片
- 更新任务状态
- 查询 Sprint 进度

```bash
User> 为刚发现的性能问题创建 JIRA 任务
# Claude 调用 Jira MCP 创建 issue，自动填充描述
```

### 数据访问

**PostgreSQL / MySQL / MongoDB**
- 自然语言查询数据
- 分析业务指标
- 生成报表

```bash
User> 我们上个月新增了多少付费用户？
User> 哪些用户的订阅快过期了？
```

**Google Sheets / Airtable**
- 读取表格数据
- 更新记录
- 创建新行

```bash
User> 把这个分析结果更新到共享表格
```

### 监控和日志

**Sentry / Datadog**
- 查看错误趋势
- 分析堆栈跟踪
- 关联部署版本

```bash
User> 为什么错误率突然升高？
# Claude 查询 Sentry MCP，分析错误时间点和部署记录
```

**日志文件**
- 搜索错误日志
- 分析请求模式
- 统计异常频率

### 生产力工具

**Notion**
- 读取文档作为上下文
- 创建页面
- 更新数据库

```bash
User> 根据 Notion 中的需求文档生成代码
# Claude 读取 Notion MCP 获取需求，然后编写实现
```

**Gmail / Slack**
- 创建邮件草稿
- 发送通知消息

```bash
User> 部署完成后在 Slack 通知团队
```

### 设计协作

**Figma**
- 读取设计规范
- 获取组件信息
- 查看样式属性

```bash
User> 根据 Figma 设计实现这个按钮
# Claude 读取 Figma MCP 获取颜色、尺寸、圆角等
```

### 云服务管理

**AWS / GCP / Azure**
- 查询资源状态
- 读取监控数据
- 管理配置

```bash
User> 生产环境的 EC2 实例状态怎么样？
```

---

## 配置管理

### 配置文件位置

MCP 服务器配置存储在以下位置：

| 范围 | 文件位置 | 用途 |
|------|----------|------|
| **Local** | `~/.claude.json` | 项目特定，个人配置 |
| **Project** | `.mcp.json` | 团队共享，提交到 git |
| **User** | `~/.claude.json` | 跨项目，个人工具 |

### 查看已安装的服务器

```bash
# 命令行查看
claude mcp list

# 在 Claude Code 中
User> /mcp
```

输出示例：
```
MCP Servers:
✓ github (http) - Connected
✓ sentry (http) - Connected, Authenticated
✗ database (stdio) - Failed to start
```

### 排查问题

**服务器未连接**
```bash
# 查看服务器详情
claude mcp get <server-name>

# 删除并重新添加
claude mcp remove <server-name>
# 然后重新添加（或让 Claude Code 重新安装）
```

**Project 服务器未批准**
```bash
# 首次使用需要批准
claude mcp reset-project-choices  # 重置批准记录
```

**环境变量问题**
```bash
# 检查环境变量是否设置
echo $API_KEY

# Project 配置中使用环境变量
.mcp.json:
{
  "mcpServers": {
    "notion": {
      "url": "https://mcp.notion.com/mcp",
      "headers": {
        "Authorization": "Bearer ${NOTION_API_KEY}"
      }
    }
  }
}
```

### 手动编辑配置

如果需要手动修改配置，编辑对应文件：

**`.mcp.json` (Project)**
```json
{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    },
    "database": {
      "command": "npx",
      "args": ["-y", "@bytebase/dbhub", "--dsn", "${DATABASE_URL}"],
      "env": {
        "DATABASE_URL": "${DATABASE_URL}"
      }
    }
  }
}
```

修改后重启 Claude Code 生效。

---

## 实用技巧

### 团队共享配置

将 `.mcp.json` 提交到版本控制，团队共享：

```bash
# .mcp.json
{
  "mcpServers": {
    "github": {"type": "http", "url": "..."}
  }
}

# .env.example
DATABASE_URL=postgresql://user:pass@localhost:5432/db
NOTION_API_KEY=your-key-here
```

团队成员：
```bash
cp .env.example .env
# 编辑 .env 填入真实凭据
```

### 环境变量最佳实践

✅ **好的做法**：使用环境变量
```json
{
  "headers": {
    "Authorization": "Bearer ${API_KEY}"
  }
}
```

❌ **不好的做法**：硬编码敏感信息
```json
{
  "headers": {
    "Authorization": "Bearer sk-1234567890"
  }
}
```

### 配置范围选择

- **个人敏感凭据** → Local 范围（默认）
- **团队共享工具** → Project 范围
- **个人跨项目工具** → User 范围

```bash
# Project：团队共享
claude mcp add --scope project github https://...

# User：个人所有项目可用
claude mcp add --scope user my-tool https://...
```

---

## 常用 MCP 服务器

### 开发相关
- **GitHub** - PR/Issue 管理
- **GitLab** - 仓库和 CI/CD
- **Jira** - 问题跟踪
- **Figma** - 设计文件访问

### 数据相关
- **PostgreSQL** - `@bytebase/dbhub`
- **MySQL/MongoDB** - 社区服务器
- **Google Sheets** - 表格操作
- **Airtable** - 数据库访问

### 生产力
- **Notion** - 文档和数据库
- **Slack** - 消息发送
- **Gmail** - 邮件草稿
- **Google Drive** - 文件操作

### 监控
- **Sentry** - 错误跟踪
- **Datadog** - 监控数据
- **Statsig** - 功能分析

### 云服务
- **AWS** - 资源管理
- **Google Cloud** - 服务管理
- **Azure** - 资源操作

---

## 常见问题

### Q: 如何添加 MCP 服务器？

现在最简单的方式是直接告诉 Claude Code：

```bash
User> 帮我安装 GitHub MCP 服务器
# Claude 会自动添加配置
```

或者手动添加：
```bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp/
```

### Q: 配置文件在哪里？

- **Project**: `.mcp.json`（项目根目录）
- **Local/User**: `~/.claude.json`

### Q: 服务器不工作怎么办？

```bash
# 1. 检查状态
claude mcp list

# 2. 查看详情
claude mcp get <name>

# 3. 删除重装
claude mcp remove <name>
```

### Q: 敏感信息如何保护？

使用环境变量，不要硬编码：
```json
{"url": "${API_URL}"}
```

个人凭据使用 Local 范围，不提交到 git。

---

## 总结

### MCP 的价值

- **扩展能力**：从本地文件到整个技术栈
- **自然交互**：用对话代替 API 调用
- **统一标准**：一个协议连接数百种工具

### 快速上手

1. **添加服务器**：让 Claude Code 帮你安装
2. **检查状态**：`claude mcp list` 或 `/mcp`
3. **开始使用**：直接用自然语言操作外部系统

### 配置要点

- 配置文件：`.mcp.json` (Project) 或 `~/.claude.json` (Local/User)
- 排查问题：`claude mcp get <name>`
- 敏感信息：使用环境变量

---

**下一步：[Agent 技能系统](/guide/03-advanced/agent-skills)**

**Sources:**
- [通过 MCP 将 Claude Code 连接到工具 - Claude Code 官方文档](https://code.claude.com/docs/zh-CN/mcp)
- [Connect Claude Code to tools via MCP - Claude Code Official Documentation](https://code.claude.com/docs/en/mcp)
- [MCP (Model Context Protocol) - 官方网站](https://modelcontextprotocol.io/)
