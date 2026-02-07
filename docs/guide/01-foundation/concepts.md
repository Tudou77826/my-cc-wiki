---
title: 基本概念
description: Claude Code 的核心概念简介
---

# 基本概念

Claude Code 由四个核心概念组成，理解它们有助于更好地使用这个工具。

---

## Agent 智能代理

**Agent** 是 Claude Code 的大脑，它不只是回答问题，而是：

- **理解需求**：分析你想要完成的任务
- **制定计划**：规划实施步骤
- **执行操作**：使用工具修改代码、运行命令
- **验证结果**：确保改动正确有效

与传统 AI 聊天机器人不同，Agent 是**主动执行**而不是**被动回答**。

### Subagents 子代理

复杂任务可以委托给专业子代理：

- `/plan` - 制定实施计划
- `/tdd` - TDD 测试驱动开发指导
- `/code-review` - 代码审查

---

## Tools 工具系统

**Tools** 是 Agent 操作代码的手段：

| 工具 | 功能 |
|------|------|
| **Read** | 读取文件 |
| **Edit** | 精确编辑文件 |
| **Write** | 创建新文件 |
| **Bash** | 执行命令 |
| **Glob** | 查找文件 |
| **Grep** | 搜索代码内容 |

### 工具权限控制

你可以限制 Agent 使用的工具：

```json
{
  "allowedTools": ["Read", "Edit", "Write", "Bash(npm test)"]
}
```

---

## Context 上下文

**Context** 是 Agent 对你代码库的理解：

- **项目结构**：目录组织、文件位置
- **代码关系**：模块依赖、函数调用
- **业务逻辑**：功能实现、数据流

Agent 不是只看单个文件，而是理解整个项目的工作方式。

### 上下文容量

Claude Code 拥有 200K token 的上下文窗口，可以理解大型代码库。

---

## Session 会话

**Session** 记录你与 Agent 的完整对话：

- 对话历史
- 访问的文件
- 修改的内容
- 项目的理解

### 会话命令

```bash
# 保存当前会话
User> /save "user-auth"

# 继续最近会话
$ claude -c

# 恢复命名会话
$ claude -r "user-auth"
```

### 会话存储

位置：`~/.claude/sessions/`

自动保存，随时恢复。

---

## 概念关系

```
Agent 使用 Tools 操作代码
    ↓
通过 Context 理解项目
    ↓
在 Session 中保持对话连贯
```

---

## 总结

| 概念 | 作用 |
|------|------|
| **Agent** | 思考和执行的大脑 |
| **Tools** | 操作代码的手段 |
| **Context** | 对项目的理解 |
| **Session** | 对话的持久化 |

---

**下一步：[配置管理](/guide/01-foundation/configuration)**
