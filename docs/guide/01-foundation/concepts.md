---
title: 基本概念
description: 理解 Claude Code 的核心概念：Agent、Tools、Session 和 Context
---

# 基本概念

在深入使用 Claude Code 之前，理解其核心概念至关重要。这些概念构成了 Claude Code 工作方式的基础。

## 核心概念概览

```
┌─────────────────────────────────────────────────────────────┐
│                    Claude Code 架构                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Agent (智能代理)                         │   │
│  │  - 理解需求                                          │   │
│  │  - 制定计划                                          │   │
│  │  - 协调任务                                          │   │
│  └──────────────┬──────────────────────────────────────┘   │
│                 │                                           │
│                 ▼                                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Tools (工具系统)                        │   │
│  │  Read  Edit  Write  Bash  Glob  Grep  ...         │   │
│  └──────────────┬──────────────────────────────────────┘   │
│                 │                                           │
│                 ▼                                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │          Context (上下文理解)                       │   │
│  │  - 代码库结构                                        │   │
│  │  - 文件关系                                          │   │
│  │  - 项目逻辑                                          │   │
│  └──────────────┬──────────────────────────────────────┘   │
│                 │                                           │
│                 ▼                                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         Session (会话管理)                           │   │
│  │  - 对话历史                                          │   │
│  │  - 上下文保持                                        │   │
│  │  - 持久化存储                                        │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 1. Agent 智能代理

### 什么是 Agent？

**Agent（代理）** 是 Claude Code 的核心，它不仅仅是一个聊天机器人，而是一个能够**主动思考和行动**的智能体。

### Agent 的能力

与传统 AI 助手不同，Claude Code Agent 能够：

```
传统聊天机器人：
  用户 → 提问 → AI → 回答
  (被动响应)

Claude Code Agent：
  用户 → 任务 → Agent → 分析 → 规划 → 执行 → 验证 → 反馈
  (主动执行)
```

### Agent 工作流程

#### 示例：实现用户认证功能

```bash
User> 帮我实现用户认证功能

# Agent 的思考过程：

1. **理解需求** (Understand)
   - 分析"用户认证"的含义
   - 识别需要的功能：注册、登录、注销

2. **探索代码库** (Explore)
   - 使用 Read 工具查看现有代码结构
   - 使用 Glob 查找相关文件
   - 确定技术栈和框架

3. **制定计划** (Plan)
   - 设计认证流程
   - 选择合适的方案（JWT、Session等）
   - 列出实施步骤

4. **执行操作** (Execute)
   - 使用 Write 工具创建新文件
   - 使用 Edit 工具修改现有代码
   - 使用 Bash 工具运行测试

5. **验证结果** (Verify)
   - 运行测试确保功能正常
   - 检查代码质量
   - 确认没有引入 bug

6. **反馈总结** (Feedback)
   - 汇总完成的工作
   - 说明如何使用新功能
   - 提供后续建议
```

### Subagents 子代理

Claude Code 可以将复杂任务**委托**给专门的子代理：

```
主 Agent
    │
    ├─→ Planner Agent      (制定计划)
    ├─→ Architect Agent    (架构设计)
    ├─→ Code-Reviewer Agent (代码审查)
    ├─→ TDD-Guide Agent     (测试指导)
    └─→ Debugger Agent     (调试分析)
```

**为什么要使用子代理？**

- ✅ **专业化**：每个代理专注于特定领域
- ✅ **深度**：可以深入分析而不分散注意力
- ✅ **一致性**：保证代码风格和质量标准
- ✅ **效率**：并行处理不同任务

---

## 2. Tools 工具系统

### 什么是 Tools？

**Tools（工具）** 是 Agent 与外部世界交互的接口。通过工具，Agent 可以：

- 📖 **读取**文件内容
- ✏️ **编辑**现有文件
- 📝 **创建**新文件
- ⚡ **执行**命令
- 🔍 **搜索**代码

### 内置工具列表

| 工具 | 功能 | 使用场景 |
|------|------|---------|
| **Read** | 读取文件内容 | 理解代码、查看配置 |
| **Edit** | 精确编辑文件 | 修改代码、修复 bug |
| **Write** | 创建新文件 | 生成新模块、添加文档 |
| **Bash** | 执行命令 | 运行测试、启动服务器 |
| **Glob** | 模式匹配文件 | 查找所有 `.ts` 文件 |
| **Grep** | 内容搜索 | 查找函数定义、引用 |
| **Lookup** | 符号查找 | 跳转到定义、查找引用 |

### 工具工作原理

#### Read 工具示例

```bash
# Agent 的内部操作
Agent: "让我查看用户服务代码"

Tool: Read
File: src/services/user.service.ts
Output:
  "class UserService {
    constructor(private db: Database) {}

    async createUser(data: UserData) {
      // ...
    }
  }"

Agent: "我看到了，这个类使用 Database 依赖注入..."
```

#### Edit 工具示例

```bash
# Agent 精确修改代码
Agent: "我需要在 createUser 中添加邮箱验证"

Tool: Edit
File: src/services/user.service.ts
Old: "async createUser(data: UserData) {
  return await this.db.users.insert(data)"
}

New: "async createUser(data: UserData) {
  // 验证邮箱格式
  if (!this.isValidEmail(data.email)) {
    throw new Error('Invalid email')
  }
  return await this.db.users.insert(data)
}"

Result: ✅ 文件已修改
```

#### Bash 工具示例

```bash
# Agent 执行命令
Agent: "让我运行测试验证修改"

Tool: Bash
Command: npm test

Output:
  ✓ UserService tests
  ✓ createUser
  ✓ email validation

Agent: "测试通过了，邮箱验证功能正常工作"
```

### 工具权限控制

你可以控制 Agent 可以使用哪些工具：

```json
// .claude/settings.json
{
  "allowedTools": [
    "Read",
    "Edit",
    "Write",
    "Bash(git status)",
    "Bash(npm test)"
  ]
}
```

**为什么需要权限控制？**

- 🔒 **安全性**：防止误删除重要文件
- 🎯 **可控性**：限制 Agent 的操作范围
- 📋 **审计**：记录所有工具调用

---

## 3. Context 上下文理解

### 什么是 Context？

**Context（上下文）** 是 Agent 对你项目的理解和感知。它不只是看到单个文件，而是理解**整个代码库的结构和关系**。

### 上下文的层次

```
┌─────────────────────────────────────────┐
│         项目级上下文                     │
│  - 项目结构                              │
│  - 技术栈                                │
│  - 依赖关系                              │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         模块级上下文                     │
│  - 模块职责                              │
│  - API 接口                              │
│  - 数据流                                │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         文件级上下文                     │
│  - 函数逻辑                              │
│  - 变量使用                              │
│  - 代码模式                              │
└─────────────────────────────────────────┘
```

### 上下文感知示例

#### 理解项目结构

```bash
User: "这个项目是做什么的？"

# Agent 使用 Glob 工具
Agent: (使用 Glob)
  找到了:
  - src/ (源代码)
  - tests/ (测试)
  - docs/ (文档)
  - package.json

Agent: (Read package.json)
  看到项目名称是 "claude-code-docs"
  使用 VitePress 框架

Agent: "这是一个 VitePress 文档项目，用于记录 Claude Code 的使用指南。"
```

#### 理解代码关系

```bash
User: "UserController 依赖什么？"

# Agent 使用 Grep 工具
Agent: (使用 Grep 搜索)
  找到 imports:
  - UserService
  - AuthService
  - Validator

Agent: "UserController 依赖三个服务：
  1. UserService - 用户数据操作
  2. AuthService - 认证授权
  3. Validator - 输入验证"
```

#### 跨文件推理

```bash
User: "修改 UserService 会影响哪些地方？"

# Agent 的分析过程
1. (使用 Grep) 查找 UserService 的引用
2. (使用 Read) 查看每个引用文件
3. 分析依赖关系
4. 识别潜在影响

Agent: "修改 UserService 可能影响：
  - UserController (使用用户服务)
  - ProfileController (扩展用户功能)
  - tests/user.service.test.spec.ts (测试文件)

  建议：运行完整测试套件验证变更"
```

### 上下文窗口

Claude Code 有一个**200K token 的上下文窗口**，相当于：

```
📊 上下文容量
├── 代码内容：约 15 万行代码
├── 对话历史：几十轮对话
└── 文档资料：多份技术文档

⚠️ 注意：
  - 不是越多越好
  - 需要精选关键信息
  - 定期清理无关内容
```

---

## 4. Session 会话管理

### 什么是 Session？

**Session（会话）** 是你与 Claude Code 的一次完整对话记录，包括：

- 💬 **对话历史**：所有问题和回答
- 📁 **文件状态**：访问过的文件和修改
- 🔗 **上下文关系**：建立的认知和关联
- 💾 **持久化存储**：保存以便后续恢复

### 会话生命周期

```
┌──────────────────────────────────────────────────┐
│          Session 生命周期                       │
├──────────────────────────────────────────────────┤
│                                                   │
│  1. 创建 (Create)                                │
│     运行: claude                                  │
│     或: claude "新任务"                            │
│                                                   │
│  2. 对话 (Dialog)                                 │
│     - 多轮交互                                     │
│     - 工具调用                                     │
│     - 文件修改                                     │
│                                                   │
│  3. 保持 (Persist)                                │
│     - 自动保存到磁盘                               │
│     - 存储位置: ~/.claude/sessions/               │
│                                                   │
│  4. 恢复 (Resume)                                 │
│     -c: 继续最近会话                               │
│     -r "名称": 按名称恢复                          │
│                                                   │
│  5. 结束 (End)                                    │
│     - Ctrl+D 或 exit                               │
│     - 自动保存最终状态                             │
│                                                   │
└──────────────────────────────────────────────────┘
```

### 会话示例

#### 创建命名会话

```bash
# 启动时会话
$ claude "实现用户登录功能"
# Session ID: auto-generated-12345

# 稍后继续对话
User> 添加密码重置功能
User> 运行测试

# 保存会话
User> /save "auth-feature"

# 会话被命名为 "auth-feature"
```

#### 恢复会话

```bash
# 查看所有会话
$ claude --resume

# 会话列表：
# 1. auth-feature (1小时前)
# 2. refactoring (昨天)
# 3. bug-fix (2天前)

# 选择恢复 auth-feature
# 自动加载之前的对话历史和上下文
```

### 会话持久化

Claude Code 会自动：

```javascript
// 自动保存的内容
{
  "sessionId": "uuid-123",
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "workingDirectory": "/path/to/project",
  "recentFiles": [
    "src/services/user.service.ts",
    "src/controllers/auth.controller.ts"
  ],
  "context": {
    // 保存的上下文信息
  }
}
```

**存储位置**：
- **macOS/Linux**: `~/.claude/sessions/`
- **Windows**: `%APPDATA%\claude\sessions\`

### 多会话管理

你可以**同时维护多个会话**：

```bash
# 终端 1：功能开发
$ claude "开发用户认证"
Session: auth-development

# 终端 2：Bug 修复
$ claude -c "修复登录 bug"
Session: bug-fixing

# 终端 3：代码审查
$ claude -r "code-review"
Session: review
```

---

## 概念之间的关系

```
┌─────────────────────────────────────────────┐
│              Agent                          │
│  (大脑：思考和决策)                         │
│                                             │
│  使用 Tools ────────▶ 操作外部世界        │
│  理解 Context ───────▶ 知道要改什么        │
│  通过 Session ──────▶ 保持对话连贯        │
└─────────────────────────────────────────────┘
```

### 实际工作流程示例

```
用户："帮我重构 UserController"

1. Agent 思考
   ├─→ 需要理解当前代码
   │   └─→ 使用 Read 工具
   │       └─→ 从 Context 了解项目结构
   │
   ├─→ 需要找到相关文件
   │   └─→ 使用 Glob/Grep 工具
   │       └─→ 从 Context 知道命名规范
   │
   ├─→ 需要制定重构计划
   │   └─→ 委托给 Planner 子代理
   │
   ├─→ 需要修改代码
   │   └─→ 使用 Edit 工具
   │
   ├─→ 需要验证修改
   │   └─→ 使用 Bash 工具运行测试
   │
   └─→ 记录在 Session 中
       └─→ 下次对话可以继续
```

---

## 总结

### 核心概念回顾

| 概念 | 角色 | 关键能力 |
|------|------|---------|
| **Agent** | 智能代理 | 理解、规划、执行、验证 |
| **Tools** | 工具系统 | Read、Edit、Write、Bash 等 |
| **Context** | 上下文 | 理解代码库结构和关系 |
| **Session** | 会话管理 | 保持对话历史和状态 |

### 学习检查点

理解这些概念后，你应该能够：

- ✅ 解释 Agent 和传统聊天机器人的区别
- ✅ 列举至少 5 个内置工具及其用途
- ✅ 说明 Context 如何帮助理解代码库
- ✅ 管理 Session（创建、恢复、命名）

---

## 下一步

现在你已经掌握了基本概念，继续学习：

- [配置管理](/guide/01-foundation/configuration) - 配置 Claude Code 环境
- [CLI 命令详解](/guide/02-core/cli-commands) - 掌握所有命令和标志
- [文件操作](/guide/02-core/file-operations) - 深入理解工具使用

---

**准备好继续学习了吗？让我们探索配置管理 →**
