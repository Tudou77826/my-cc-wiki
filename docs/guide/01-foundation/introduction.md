---
title: 快速开始
description: 了解 Claude Code 并在 5 分钟内开始使用
---

# 快速开始

## 什么是 Claude Code？

Claude Code 是 Anthropic 推出的 **AI 智能编程助手**。与传统的代码补全工具或聊天机器人不同，Claude Code 是一个真正的 **Agent（智能体）**，它可以：

- **理解你的整个代码库**：不仅看到单个文件，还能理解项目结构、依赖关系和业务逻辑
- **直接采取行动**：不只是提供建议，而是可以编辑文件、运行命令、创建 commits
- **进行复杂推理**：分析问题、制定计划、分步骤执行
- **持续学习**：从你的编码模式中学习，逐渐适应你的工作风格

## 核心特性

### 🧠 智能代码理解

- **上下文感知**：理解函数调用链、数据流、模块依赖
- **跨文件推理**：追踪跨越多个文件的逻辑和引用
- **架构理解**：识别设计模式、架构风格和最佳实践

### 🛠️ 主动行动能力

```bash
# 不只是建议，而是直接执行
> "为用户服务添加分页功能"

# Claude Code 会：
# 1. 分析现有代码结构
# 2. 设计分页方案
# 3. 修改相关文件
# 4. 运行测试验证
# 5. 创建 commit
```

**内置工具**：
- `Read`：读取文件内容
- `Edit`：精确编辑代码
- `Write`：创建新文件
- `Bash`：执行命令
- `Glob/Grep`：搜索代码

### 🌐 多平台支持

| 平台 | 方式 | 特点 |
|------|------|------|
| **终端 (CLI)** | `claude` 命令 | 核心体验，完整功能 |
| **VS Code** | 扩展插件 | IDE 内集成，inline diff |
| **JetBrains** | 插件 | IntelliJ IDEA、PyCharm 等 |
| **桌面应用** | 独立应用 | Diff review、并行会话 |
| **Web 应用** | claude.ai/code | 无需安装，云端协作 |

### 🔌 MCP 协议集成

通过 **Model Context Protocol (MCP)**，Claude Code 可以连接到 300+ 外部服务：

- **Google Drive**：读取设计文档
- **GitHub**：查看 issues 和 PRs
- **Jira**：管理项目任务
- **Figma**：查看 UI 设计
- **数据库**：查询数据
- 以及更多...

### 🤖 Agent 与技能系统

- **Subagents**：专门的子代理处理特定任务（规划、架构、代码审查、TDD 指导等）
- **Skills**：可复用的工作流（`/plan`、`/tdd`、`/code-review` 等）

## 安装

### 方法 1：原生安装（推荐）

**macOS / Linux / WSL**
```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**Windows (PowerShell)**
```powershell
irm https://claude.ai/install.ps1 | iex
```

**Windows (CMD)**
```cmd
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

### 方法 2：包管理器

**Homebrew (macOS / Linux)**
```bash
brew install --cask claude-code
```

**WinGet (Windows)**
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

### 1. 配置模型（推荐：智谱 Coding）

对于中国用户，推荐使用**智谱 GLM Coding** 作为 Claude Code 的后端模型，无需 API key 即可使用。

创建或编辑配置文件 `~/.claude/settings.json`：

```json
{
  "env": {
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-4.5-air",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-4.7",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-4.7"
  }
}
```

> 📖 **详细配置**：参考 [智谱 Coding 官方文档](https://docs.bigmodel.cn/cn/coding-plan/tool/claude)

### 2. 启动 Claude Code

```bash
claude
```

### 3. 验证配置

启动后输入 `/status` 检查模型状态：

```bash
User> /status

Model Configuration:
  Haiku: glm-4.5-air
  Sonnet: glm-4.7
  Opus: glm-4.7

✓ Connected to Zhipu GLM
```

### 4. Hello World

验证成功后，你将看到交互式提示符：

```bash
User> 你好，请介绍一下你自己
```

Claude Code 会回复自我介绍。

## 基础使用

### 交互模式

```bash
claude

User> 解释这个函数
Agent> [分析文件中的函数...]

User> 帮我重构这段代码
Agent> [重构代码...]

User> 运行测试
Agent> [执行测试命令...]
```

### 单次查询

```bash
# 基础用法
claude -p "解释这个项目"

# 管道输入
cat app.log | claude -p "分析这个日志文件"

# Git diff
git diff | claude -p "review 这些变更"
```

### 继续会话

```bash
# 继续最近的会话
claude -c "现在运行测试"

# 恢复特定会话
claude -r "auth-refactor"

# 交互式选择
claude -r
```

## 你的第一个任务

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

# 会话会自动保存，下次使用 claude -c 可以继续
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
  "env": {
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-4.5-air",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-4.7",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-4.7"
  },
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
  "env": {
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-4.7"
  },
  "tools": ["Read", "Edit", "Write", "Bash", "Glob", "Grep"],
  "allowedTools": ["Bash(git *)", "Bash(npm test)"]
}
```

### 模型选择

智谱 GLM 模型对应关系：

| Claude 模型级别 | 智谱模型 | 用途 |
|----------------|---------|------|
| Haiku | glm-4.5-air | 快速任务、简单查询 |
| Sonnet | glm-4.7 | 日常开发、平衡性能 |
| Opus | glm-4.7 | 复杂推理、深度分析 |

> 📖 **更多配置**：参考 [智谱 Coding 文档](https://docs.bigmodel.cn/cn/coding-plan/tool/claude)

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
3. **配置管理** → 自定义你的环境
4. **实战教程** → 学习真实场景应用

### 快速链接

- [基本概念](/guide/01-foundation/concepts) - 深入理解核心概念
- [CLI 命令详解](/guide/02-core/cli-commands) - 掌握所有命令
- [配置管理](/guide/01-foundation/configuration) - 配置你的环境
- [故障排除](/guide/06-reference/troubleshooting) - 解决常见问题

---

**恭喜！你已成功安装 Claude Code 🎉**

继续探索：[基本概念 →](/guide/01-foundation/concepts)
