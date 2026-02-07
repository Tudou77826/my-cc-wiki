---
title: Git 集成
description: Claude Code 如何帮助你进行版本控制
---

# Git 集成

Claude Code 可以智能地处理 Git 操作，让你专注于代码而不是命令。

---

## 能力概览

通过自然语言，Claude Code 能够：

- 📝 **创建提交**：自动生成规范的 commit message
- 🔀 **管理分支**：创建、切换、比较分支
- 📊 **查看差异**：理解代码变更
- 🔄 **解决冲突**：帮助处理 merge conflicts
- 🏷️ **打标签**：创建版本标签

---

## 提交代码

### 创建提交

```bash
User> 提交这些更改

# Claude Code 会：
# 1. 查看修改的文件
# 2. 分析变更内容
# 3. 生成规范的 commit message
# 4. 执行 git commit
```

### 带说明的提交

```bash
User> 提交这次修复，说明是修复了登录超时的问题

# Claude Code 会：
# 1. 生成详细的 commit message
# 2. 包含你的说明
# 3. 执行提交
```

---

## 管理分支

### 创建分支

```bash
User> 创建一个新分支 feature/user-auth

# Claude Code 会：
# 1. 创建分支
# 2. 切换到新分支
# 3. 确认操作
```

### 切换分支

```bash
User> 切换到 develop 分支

# Claude Code 会：
# 1. 检查当前状态
# 2. 切换分支
# 3. 处理可能的冲突
```

### 比较分支

```bash
User> feature 分支和 main 分支有什么不同？

# Claude Code 会：
# 1. 比较两个分支
# 2. 总结主要变更
# 3. 列出修改的文件
```

---

## 查看差异

### 理解变更

```bash
User> 看看最近的修改

# Claude Code 会：
# 1. 查看 git diff
# 2. 用通俗语言解释变更
# 3. 指出关键改动
```

### 审查代码

```bash
User> review 一下这些变更

# Claude Code 会：
# 1. 逐文件检查变更
# 2. 指出潜在问题
# 3. 提供改进建议
```

---

## 解决冲突

### 处理 merge conflicts

```bash
User> 帮我解决这些合并冲突

# Claude Code 会：
# 1. 识别冲突的文件
# 2. 分析双方的更改
# 3. 智能合并代码
# 4. 标记需要手动处理的地方
```

### 比较冲突版本

```bash
User> 显示冲突的两个版本

# Claude Code 会：
# 1. 展示当前分支的版本
# 2. 展示传入分支的版本
# 3. 说明差异点
```

---

## 高级操作

### 修改历史

```bash
User> 修改最后一次提交，添加遗漏的文件

# Claude Code 会：
# 1. 添加文件到暂存区
# 2. 修改最后一次提交
# 3. 保持 commit message
```

### Rebase 变基

```bash
User> 把当前分支 rebase 到 main 上

# Claude Code 会：
# 1. 执行 rebase
# 2. 处理冲突
# 3. 确保历史干净
```

### Cherry-pick

```bash
User> 把 main 分支的 abc123 提交应用到当前分支

# Claude Code 会：
# 1. cherry-pick 指定提交
# 2. 处理可能的冲突
# 3. 应用更改
```

---

## 最佳实践

### 1. 频繁提交

```bash
# ✅ 好的做法
User> 提交：完成了用户登录功能
User> 提交：添加了邮箱验证
User> 提交：修复了边界情况

# ❌ 不好的做法
# 一次性提交太多变更
```

### 2. 清晰的提交信息

```bash
# ✅ 好的做法
User> 提交，说明这是"修复：用户登录时的空指针错误"

# ❌ 不好的做法
User> 提交  # 让 Claude 猜，可能不准确
```

### 3. 分支管理

```bash
# ✅ 好的做法
User> 为每个功能创建独立分支
User> feature/add-user-auth
User> feature/payment-integration

# ❌ 不好的做法
# 所有功能都在一个分支上
```

---

## Commit Message 风格

Claude Code 会自动生成规范的 commit message：

```
feat: 添加用户认证功能

- 实现登录/注册接口
- 添加 JWT token 管理
- 编写单元测试

Closes #123
```

**遵循约定式提交**：
- `feat:` 新功能
- `fix:` Bug修复
- `docs:` 文档更新
- `refactor:` 重构
- `test:` 测试
- `chore:` 构建/工具

---

## 工作流示例

### 功能开发完整流程

```bash
# 1. 开始新功能
User> 创建功能分支 feature/user-profile

# 2. 开发过程
User> 添加用户头像上传功能
User> 提交这些更改
User> 添加头像裁剪功能
User> 提交这些更改

# 3. 完成功能
User> 切换到 main 分支
User> 合并 feature/user-profile
User> 删除已合并的分支
```

### Bug 修复流程

```bash
# 1. 创建修复分支
User> 创建 hotfix/login-timeout

# 2. 修复问题
User> 修复登录超时问题
User> 提交修复

# 3. 应用到所有分支
User> 合并到 main 和 develop
```

---

## 总结

### 核心要点

- ✅ **自然语言操作**：用说话代替 Git 命令
- ✅ **智能提交信息**：自动生成规范的 commit message
- ✅ **安全操作**：会确认重要操作
- ✅ **上下文感知**：理解你的工作流程

### 你不需要关心

- ❌ 复杂的 Git 命令参数
- ❌ 手动编写 commit message
- ❌ 记住 Git 工作流程细节
- ❌ 处理原始的 merge conflicts

这些 Git 细节，Claude Code 会帮你处理。

---

**下一步：[代码执行](/guide/02-core/code-execution)**
