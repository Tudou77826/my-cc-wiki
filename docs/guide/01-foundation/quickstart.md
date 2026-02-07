---
title: 快速开始
description: 在 5 分钟内安装并开始使用 Claude Code
---

# 快速开始

本指南将帮助你在 5 分钟内安装并开始使用 Claude Code。

## 前置要求

### 系统要求

- **操作系统**：
  - macOS 10.15+
  - Linux (Ubuntu 20.04+, Debian 11+, 等)
  - Windows 10/11
  - WSL (Windows Subsystem for Linux)

- **硬件要求**：
  - 内存：至少 4GB RAM（推荐 8GB+）
  - 磁盘：至少 500MB 可用空间

### 账户要求

你需要以下之一：
- ✅ **Claude 订阅**（Pro、Max、Teams 或 Enterprise）
- ✅ **Claude Console 账户**（API key）

> 💡 **提示**：Claude Pro 订阅约 $20/月，包含 Claude Code 使用权限。

## 安装步骤

### 方法 1：原生安装（推荐）

#### macOS / Linux / WSL

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

#### Windows (PowerShell)

```powershell
irm https://claude.ai/install.ps1 | iex
```

#### Windows (CMD)

```cmd
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

### 方法 2：包管理器

#### Homebrew (macOS / Linux)

```bash
brew install --cask claude-code
```

#### WinGet (Windows)

```powershell
winget install Anthropic.ClaudeCode
```

### 验证安装

```bash
claude --version
```

你应该看到类似的输出：
```
Claude Code CLI v2.1.0
```

## 首次使用

### 1. 启动 Claude Code

```bash
claude
```

### 2. 身份验证

首次运行时，你会看到：

```
┌────────────────────────────────────┐
│  Welcome to Claude Code!           │
│                                    │
│  Please log in to continue.        │
│                                    │
│  [1] Log in with browser           │
│  [2] Enter API key manually        │
└────────────────────────────────────┘

Your choice:
```

**选择方式 1**：在浏览器中登录（推荐）
- 系统会打开浏览器
- 登录你的 Claude 账户
- 授权成功后返回终端

**选择方式 2**：手动输入 API key
- 从 [console.anthropic.com](https://console.anthropic.com) 获取 API key
- 粘贴到终端

### 3. Hello World

登录成功后，你将看到交互式提示符：

```bash
✓ Connected to Claude

Your conversation history will be saved to:
  ~/.claude/sessions/

User>
```

尝试你的第一个命令：

```bash
User> 你好，请介绍一下你自己
```

Claude Code 会回复自我介绍。

## 基础使用

### 交互模式（Interactive Mode）

默认情况下，`claude` 启动交互模式（REPL）：

```bash
claude

User> 解释这个函数
Agent> [分析文件中的函数...]

User> 帮我重构这段代码
Agent> [重构代码...]

User> 运行测试
Agent> [执行测试命令...]
```

### 单次查询模式

使用 `-p` 标志进行单次查询：

```bash
# 基础用法
claude -p "解释这个项目"

# 管道输入
cat app.log | claude -p "分析这个日志文件"

# Git diff
git diff | claude -p "review 这些变更"
```

### 继续会话

使用 `-c` 继续最近的会话：

```bash
claude -c "现在运行测试"
```

### 恢复特定会话

使用 `-r` 按名称或 ID 恢复：

```bash
# 按名称
claude -r "auth-refactor"

# 按 ID
claude -r "abc123-def456"

# 交互式选择
claude -r
```

## 你的第一个任务

让我们完成一个完整的任务流程。

### 任务：分析项目结构

```bash
# 1. 启动 Claude Code
claude

# 2. 询问项目结构
User> 请分析这个项目的结构，解释主要目录和文件的作用

# 3. Claude Code 会：
#    - 使用 Glob 查看文件结构
#    - 使用 Read 读取关键文件
#    - 总结项目架构
#    - 提供可视化图表

# 4. 继续对话
User> 这个项目用了哪些主要技术栈？

# 5. 保存会话
User> /save "项目分析"
```

### 任务：创建新功能

```bash
# 1. 规划功能
User> /plan "添加用户认证功能"

# Claude Code 会：
# - 分析现有代码
# - 设计认证流程
# - 列出实施步骤
# - 创建 TODO 列表

# 2. 实施 TDD
User> /tdd "实现登录功能"

# Claude Code 会：
# - 编写测试
# - 实现代码
# - 运行测试
# - 确保通过

# 3. 代码审查
User> /code-review

# Claude Code 会：
# - 检查代码质量
# - 识别潜在问题
# - 提供改进建议

# 4. 提交变更
User> 创建 commit

# Claude Code 会：
# - 生成规范的 commit message
# - 执行 git commit
```

## 配置（可选）

### 基础配置文件

创建 `~/.claude/settings.json`：

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "default"
  },
  "agent": {
    "temperature": 0.7
  }
}
```

### 项目级配置

在项目根目录创建 `.claude/settings.json`：

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "tools": ["Read", "Edit", "Write", "Bash", "Glob", "Grep"],
  "allowedTools": ["Bash(git *)", "Bash(npm test)"]
}
```

### 环境变量

```bash
# 设置默认模型
export CLAUDE_MODEL="claude-sonnet-4-5-20250929"

# 设置 API key
export ANTHROPIC_API_KEY="your-api-key-here"
```

## 常用命令

```bash
# 显示版本
claude --version

# 显示帮助
claude --help

# 启动交互模式
claude

# 单次查询
claude -p "your query"

# 继续最近会话
claude -c

# 恢复特定会话
claude -r "session-name"

# 更新 Claude Code
claude update

# 配置 MCP 服务器
claude mcp
```

## 下一步

现在你已经成功安装并运行了 Claude Code！

### 推荐学习路径

1. **基本概念** → 理解 Agent、Tools、Session
2. **CLI 命令详解** → 掌握所有命令和标志
3. **配置示例库** → 获取即用型配置
4. **实战教程** → 学习真实场景应用

### 快速链接

- [基本概念](/guide/01-foundation/concepts) - 深入理解核心概念
- [CLI 命令详解](/guide/02-core/cli-commands) - 掌握所有命令
- [配置示例](/guide/07-config-library/quick-start) - 获取推荐配置
- [故障排除](/guide/06-reference/troubleshooting) - 解决常见问题

## 获得帮助

### 文档资源

- [官方文档](https://code.claude.com/docs/en/overview)
- [API 参考](https://docs.anthropic.com/)
- [示例配置](https://github.com/affaan-m/everything-claude-code)

### 社区支持

- [GitHub Discussions](https://github.com/anthropics/claude-code/discussions)
- [Discord 社区](https://discord.gg/anthropic)
- [Reddit r/anthropic](https://reddit.com/r/anthropic)

### 报告问题

- [GitHub Issues](https://github.com/anthropics/claude-code/issues)
- [支持邮件](mailto:support@anthropic.com)

---

**恭喜！你已成功安装 Claude Code 🎉**

继续探索：[基本概念 →](/guide/01-foundation/concepts)
