---
title: 子代理
description: 创建和使用专业子代理处理特定任务
---

# 子代理

Claude Code 可以创建专业子代理（Agents），每个子代理有独立的上下文窗口、自定义的系统提示和专门的工具集。

---

## Agent 管理界面

在 Claude Code 中输入 `/agents` 即可打开 Agent 管理界面：

```bash
User> /agents

# 会显示：
# - 当前可用的 agents
# - 创建新 agent 的选项
# - 内置 agents 列表
```

---

## 内置 Agents

Claude Code 自带几个内置 agents：

### Plan

**用途**：制定详细的实施计划

```bash
# 在对话中选择 Plan agent
User> [选择 Plan agent]

User> 实现用户认证系统

# Plan agent 会：
# - 深入分析需求
# - 制定详细步骤
# - 考虑依赖关系
# - 创建任务清单
```

### Explore

**用途**：快速探索和理解代码库

```bash
# 使用轻量级的 Explore agent
# Model: Haiku (快速响应)
```

### General-purpose

**用途**：日常开发任务的默认 agent

```bash
# Model: Sonnet (平衡性能)
# 大多数对话的默认选择
```

---

## 创建自定义 Agent

### 打开创建界面

```bash
User> /agents

# 选择 "Create new agent"
```

### Agent 配置项

创建 agent 时需要设置：

#### 1. 基本信息

- **名称**：如 "Code Reviewer"
- **描述**：这个 agent 的用途

#### 2. Model 选择

- **Haiku**：快速任务
- **Sonnet**：日常任务
- **Opus**：复杂推理

#### 3. System Prompt（系统提示）

定义 agent 的角色和行为：

```markdown
你是专业的代码审查者，专注于：
- 代码质量
- 最佳实践
- 潜在问题
- 改进建议

请始终：
- 建设性地提出问题
- 提供具体的改进方案
- 遵循项目代码规范
```

#### 4. 工具权限

选择 agent 可以使用的工具：

```json
{
  "allowedTools": ["Read", "Edit", "Grep"],
  "disallowedTools": ["Bash(rm *)"]
}
```

---

## 实际示例

### 创建 Code Reviewer

```bash
User> /agents
> Create new agent

# 配置：
Name: Code Reviewer
Description: 审查代码质量和最佳实践
Model: Sonnet

System Prompt:
你是代码审查专家，专注于：
- 代码质量和可维护性
- 潜在的 bug 和边界情况
- 最佳实践和设计模式
- 性能优化建议

审查时请：
1. 先指出优点
2. 然后列出问题
3. 提供具体的改进建议
4. 解释为什么这样改进

Tools: Read, Grep, Glob
```

### 使用 Code Reviewer

```bash
User> /agents
> [选择 Code Reviewer]

User> 审查这段代码

# Code Reviewer 会按照系统提示中的角色进行审查
```

### 创建 Tech Lead

```bash
User> /agents
> Create new agent

# 配置：
Name: Tech Lead
Description: 技术决策和架构设计
Model: Opus

System Prompt:
你是技术负责人，负责：
- 架构设计决策
- 技术选型
- 代码规范制定
- 团队最佳实践

做决策时请考虑：
- 可扩展性
- 可维护性
- 团队技术水平
- 项目时间线
```

---

## Agent 场景示例

### 场景1：代码审查流程

```bash
# 1. 使用 Code Reviewer
User> /agents > Code Reviewer
User> 审查最近的提交

# [获得专业的代码审查意见]

# 2. 切换到 Plan agent
User> /agents > Plan
User> 根据审查意见制定改进计划

# [获得详细的实施步骤]

# 3. 切换回 General-purpose
User> /agents > General-purpose
User> 开始实施改进
```

### 场景2：架构讨论

```bash
# 使用 Opus 模型的 agent 进行深度思考
User> /agents > Create new agent

Name: Architect
Model: Opus

System Prompt:
你是系统架构师，专注于：
- 系统设计
- 技术选型
- 架构权衡
- 长期规划

User> 设计一个微服务架构

# [获得深入的架构分析]
```

### 场景3：快速代码探索

```bash
# 使用 Haiku 模型的 Explore agent 快速理解代码
User> /agents > Explore

User> 这个项目是做什么的？

# [快速获得项目概览]
```

---

## Agent 管理

### 查看 Agents

```bash
User> /agents

# 显示所有可用 agents：
# - Built-in agents
# - 自定义 agents
```

### 切换 Agent

```bash
# 方式1：通过界面
User> /agents
> [选择要切换的 agent]

# 方式2：直接指定（如果支持）
User> @Code Reviewer 审查这段代码
```

### 删除 Agent

```bash
User> /agents
> [选择自定义 agent]
> Delete
```

---

## 最佳实践

### 1. 何时使用不同的 Agent

```bash
# ✅ 根据任务类型选择
Plan agent      → 规划阶段
Explore agent   → 理解代码
Code Reviewer   → 代码审查
General-purpose → 日常开发

# ✅ 根据复杂度选择模型
Haiku  → 快速探索
Sonnet → 常规任务
Opus   → 复杂推理
```

### 2. 定义清晰的系统提示

```bash
# ✅ 好的系统提示
角色明确 + 职责清晰 + 输出格式

你是数据科学家，负责：
- 数据分析
- 模型训练
- 结果可视化

输出格式：
1. 数据摘要
2. 分析方法
3. 可视化图表
4. 结论建议

# ❌ 模糊的系统提示
"你很聪明，帮我做数据分析"
```

### 3. 合理的工具权限

```bash
# ✅ 只读 agent
{
  "allowedTools": ["Read", "Grep"]
}

# ✅ 审查 agent
{
  "allowedTools": ["Read", "Edit"],
  "disallowedTools": ["Bash(rm *)"]
}

# ❌ 过于宽松
{
  "allowedTools": ["*"]  // 危险
}
```

---

## 配置文件方式

除了使用 `/agents` 界面，也可以通过配置文件创建 agents：

### 项目级 Agents

创建 `.claude/agents.json`：

```json
{
  "code-reviewer": {
    "description": "代码审查专家",
    "model": "claude-sonnet-4-5-20250929",
    "systemPrompt": "你是代码审查专家...",
    "allowedTools": ["Read", "Grep", "Glob"]
  },
  "architect": {
    "description": "架构设计师",
    "model": "claude-opus-4-5-20251101",
    "systemPrompt": "你是系统架构师...",
    "allowedTools": ["Read", "Write", "Edit"]
  }
}
```

### 全局 Agents

创建 `~/.claude/agents.json`，格式相同。

---

## 提示

- **内置 agents 始终可用**：Plan、Explore、General-purpose
- **自定义 agents**：存储在项目中或全局配置
- **上下文独立**：每个 agent 有自己的上下文窗口
- **工具隔离**：可以限制每个 agent 能使用的工具

---

## 总结

### 核心要点

- ✅ **专业分工**：不同任务使用专门的 agent
- ✅ **独立上下文**：每个 agent 有独立的记忆
- ✅ **自定义提示**：为 agent 定义专门的角色
- ✅ **工具限制**：控制 agent 的能力范围

### 何时使用 Agents

- 📋 **规划阶段**：使用 Plan agent
- 🔍 **代码探索**：使用 Explore agent
- 🔎 **代码审查**：创建 Code Reviewer agent
- 🏗️ **架构设计**：创建 Architect agent

### 创建建议

- 从简单开始：先创建 1-2 个 agents
- 明确用途：每个 agent 有清晰的职责
- 逐步优化：根据使用效果调整系统提示

---

**下一步：[自定义系统提示](/guide/03-advanced/custom-prompts)**
