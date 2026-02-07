---
title: Git 集成
description: Claude Code 与 Git 深度集成：自动提交、分支管理、PR 创建等
---

# Git 集成

Claude Code 与 Git 深度集成，让你在开发过程中自然地进行版本控制，无需手动执行 Git 命令。

---

## Git 集成概览

### 核心特性

```
┌─────────────────────────────────────────────────────┐
│              Claude Code + Git                      │
├─────────────────────────────────────────────────────┤
│                                                     │
│  📝 自动追踪变更                                    │
│     ├─ 监控文件修改                                 │
│     ├─ 建议 commit 消息                             │
│     └─ 创建有意义的提交                             │
│                                                     │
│  🌿 智能分支管理                                    │
│     ├─ 基于任务创建分支                             │
│     ├─ 自动命名分支                                 │
│     └─ 分支切换建议                                 │
│                                                     │
│  🔍 代码审查集成                                    │
│     ├─ 分析 diff                                    │
│     ├─ 生成 PR 描述                                 │
│     └─ 代码质量检查                                 │
│                                                     │
│  🚀 工作流自动化                                    │
│     ├─ 自动提交                                     │
│     ├─ 测试后提交                                   │
│     └─ Hook 集成                                    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Git 命令映射

| Git 操作 | Claude Code | 说明 |
|---------|-------------|------|
| `git status` | 自动检测 | 实时追踪变更 |
| `git diff` | 自动分析 | 理解修改内容 |
| `git add` | 自动执行 | 智能暂存文件 |
| `git commit` | 自动/手动 | 生成提交消息 |
| `git branch` | 自动创建 | 任务相关分支 |
| `git checkout` | 建议切换 | 智能分支建议 |

---

## 自动提交工作流

### 默认行为

Claude Code 会在合适的时候建议创建 Git 提交。

```bash
$ claude "实现用户登录功能"

# Agent 执行任务
✓ 创建 login 函数
✓ 添加验证逻辑
✓ 编写测试

# Agent 自动建议
💾 检测到以下更改：
  - src/services/auth.service.ts (新建)
  - src/controllers/auth.controller.ts (修改)
  - tests/auth.test.ts (新建)

是否创建 Git 提交？[Y/n]
```

### 提交消息生成

Claude Code 会根据你的更改自动生成有意义的提交消息。

```bash
# 场景 1: 新功能
提交消息:
feat: implement user authentication

- Add login/logout functionality
- Implement JWT token validation
- Add unit tests for auth service

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

# 场景 2: Bug 修复
提交消息:
fix: resolve memory leak in session manager

- Properly cleanup interval timers
- Add dispose method to SessionManager
- Update tests to verify cleanup

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

# 场景 3: 重构
提交消息:
refactor: extract validation logic to separate module

- Create Validator class for reusable validation
- Move validation from controllers to services
- Improve testability

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

### 提交最佳实践

Claude Code 遵循业界最佳实践：

```bash
# Conventional Commits 格式
<type>(<scope>): <subject>

<body>

<footer>

# 类型 (type)
feat:     新功能
fix:      Bug 修复
docs:     文档更新
style:    代码风格（不影响功能）
refactor: 重构
perf:     性能优化
test:     测试相关
chore:    构建/工具相关

# 示例
feat(auth): add OAuth2 authentication support
fix(api): resolve race condition in user creation
docs(readme): update installation instructions
refactor(user): simplify validation logic
```

---

## 分支管理

### 自动创建分支

```bash
$ claude "实现用户角色管理功能"

# Agent 建议
🌿 建议创建新分支: feature/user-roles
基于分支: main

是否创建并切换？[Y/n]

# 确认后执行
Switched to a new branch 'feature/user-roles'

# 开始工作
✓ 创建 role model
✓ 实现 role service
✓ 添加角色权限
```

### 分支命名约定

```bash
# 功能开发
feature/user-authentication
feature/payment-integration
feature/admin-dashboard

# Bug 修复
fix/login-timeout-error
fix/memory-leak-in-cache
fix/cors-configuration

# 重构
refactor/optimize-database-queries
refactor/simplify-auth-flow
refactor/extract-common-utilities

# 热修复
hotfix/security-patch
hotfix/critical-bug-production

# 发布
release/v1.2.0
release/v2.0.0-beta
```

### 分支工作流

#### Git Flow 工作流

```bash
$ claude "开始开发新功能：用户通知系统"

# Agent 执行
1. 检查当前分支
   → 当前在: main

2. 建议创建功能分支
   → feature/user-notifications

3. 创建并切换
   ✓ git checkout -b feature/user-notifications

4. 开发功能
   ✓ 实现通知服务
   ✓ 创建通知模板
   ✓ 添加邮件/短信集成

5. 提交更改
   ✓ git add .
   ✓ git commit -m "feat: implement user notification system"

6. 建议：
   "是否需要创建 Pull Request？"
```

#### Trunk-Based Development

```bash
$ claude "使用短期分支快速迭代"

# Agent 策略
1. 从 main 创建短生命周期分支
   branch: quick-feature/login-optimization

2. 快速开发并频繁提交
   commit 1: "feat: add email validation"
   commit 2: "fix: resolve edge case"
   commit 3: "perf: optimize login query"

3. 立即合并到 main
   ✓ Squash merge to main

4. 删除功能分支
   ✓ git branch -d quick-feature/login-optimization
```

---

## 代码审查集成

### 分析代码变更

```bash
$ claude "审查我的更改"

# Agent 执行
1. 运行 git diff
   → 分析所有修改

2. 检查代码质量
   ✓ 代码风格
   ✓ 潜在 bug
   ✓ 性能问题
   ✓ 安全漏洞

3. 生成审查报告
   ────────────────────────────────
   📊 代码审查报告

   ✅ 整体质量: 良好

   ⚠️ 发现问题:
   1. src/auth.ts:42
      潜在的 SQL 注入风险
      建议使用参数化查询

   2. src/user.service.ts:15
      未处理的 Promise rejection
      添加 try-catch 或 .catch()

   💡 改进建议:
   - 提取重复的验证逻辑
   - 添加错误类型定义
   - 考虑使用 Zod 进行 schema 验证

   是否自动修复这些问题？[Y/n]
```

### PR 描述生成

```bash
$ claude "为这些更改创建 Pull Request"

# Agent 执行
1. 分析所有提交
   commits: 5
   files changed: 12
   additions: 234
   deletions: 45

2. 生成 PR 描述
   ────────────────────────────────
   ## 🎯 实现用户认证功能

   ### 概述
   这个 PR 实现了完整的用户认证系统，包括：
   - 用户注册和登录
   - JWT Token 管理
   - 密码加密和验证
   - 会话管理

   ### 更改内容
   - **新增**:
     - `src/services/auth.service.ts` - 认证服务
     - `src/middleware/auth.middleware.ts` - 认证中间件
     - `src/controllers/auth.controller.ts` - 认证控制器
     - `tests/auth.test.ts` - 完整测试套件

   - **修改**:
     - `src/app.ts` - 注册认证路由
     - `src/types/user.ts` - 添加认证相关类型

   ### 测试
   - ✅ 所有单元测试通过 (23/23)
   - ✅ 集成测试通过
   - ✅ 代码覆盖率: 95%

   ### 检查清单
   - [x] 代码遵循项目规范
   - [x] 添加了必要的测试
   - [x] 文档已更新
   - [x] 无安全漏洞
   - [x] 性能测试通过

   ### 截图/演示
   [登录界面演示]
   [Token 验证流程]

   Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

3. 创建 PR
   ✓ gh pr create --title "feat: implement user authentication" --body ...
```

---

## Git Hooks 集成

### Pre-commit Hook

```json
// .claude/settings.json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "tool == 'Write' && tool_input.file_path matches '\\.(ts|js)$'",
        "hooks": [
          {
            "type": "command",
            "command": "npm run lint -- --fix {{tool_input.file_path}}"
          }
        ]
      }
    ]
  }
}
```

```bash
# 效果
$ claude "修复这个 bug"

# Agent 修改文件后自动触发
✓ Edit: src/user.service.ts
→ 自动运行: npm run lint -- --fix src/user.service.ts
→ 代码风格已自动修复
```

### Post-commit Hook

```json
{
  "hooks": {
    "PostCommit": [
      {
        "type": "command",
        "command": "npm run notify -- 'Commit created: {{commit.message}}'"
      }
    ]
  }
}
```

### 测试驱动的提交

```bash
$ claude --git-commit-hook "npm test" "实现新功能"

# Agent 工作流程
1. ✓ Write: src/feature.ts
2. ✓ Edit: src/feature.test.ts

3. 🔄 尝试提交
   → 运行: npm test
   → 测试失败

4. 🔧 修复测试
   ✓ Edit: src/feature.ts

5. 🔄 再次尝试提交
   → 运行: npm test
   → 测试通过

6. ✓ 提交成功
   Commit: feat: implement new feature
```

---

## 高级 Git 工作流

### 功能开关开发

```bash
$ claude "使用功能开关开发新 API"

# Agent 实现
1. 创建功能开关配置
   Write: config/features.ts
   export const FEATURE_FLAGS = {
     NEW_API: process.env.ENABLE_NEW_API === 'true'
   }

2. 实现新 API（带开关）
   Write: src/api/v2/users.ts
   export async function getUsersV2() {
     if (!FEATURE_FLAGS.NEW_API) {
       throw new Error('Feature not enabled')
     }
     // 新实现
   }

3. 更新路由（使用开关）
   Edit: src/routes/index.ts
   if (FEATURE_FLAGS.NEW_API) {
     app.use('/api/v2/users', userRoutesV2)
   }

4. 提交
   Commit: feat: add v2 API with feature flag

5. 后续启用功能时创建配置提交
   Commit: feat: enable new v2 API
```

### Bisect 调试

```bash
$ claude "使用 git bisect 找到引入 bug 的提交"

# Agent 执行
1. 启动 bisect
   $ git bisect start
   $ git bisect bad HEAD    # 当前版本有 bug
   $ git bisect good v1.0.0  # 旧版本正常

2. 自动测试每个版本
   → 检出中间版本
   → 运行测试
   → 标记 good/bad

3. 找到问题提交
   Commit abc123: "refactor: optimize database queries"

4. 分析问题
   Read: 该提交的更改
   → 发现查询优化引入了 bug

5. 修复问题
   Edit: 修复 bug

6. 结束 bisect
   $ git bisect reset
```

### Cherry-pick 精选提交

```bash
$ claude "将特定提交应用到其他分支"

# Agent 执行
User> "把提交 def456 (hotfix) 应用到 feature 分支"

1. 查看提交详情
   $ git show def456
   → "fix: resolve login timeout issue"

2. 检查是否可以应用
   → 分析冲突可能性

3. 切换到目标分支
   $ git checkout feature/user-auth

4. 应用提交
   $ git cherry-pick def456

5. 如果有冲突，帮助解决
   → 分析冲突内容
   → 提供解决方案

6. 提交
   ✓ Cherry-pick successful
```

---

## 协作工作流

### 代码审查请求

```bash
$ claude "请求代码审查"

# Agent 执行
1. 分析当前更改
   → git diff HEAD

2. 生成审查请求
   ────────────────────────────────
   👋 代码审查请求

   变更摘要:
   - 实现用户认证功能
   - 添加 3 个新文件
   - 修改 2 个现有文件

   重点审查区域:
   ⚠️ src/auth.ts - 密码加密逻辑
   ⚠️ src/middleware/auth.ts - Token 验证
   ⚠️ src/controllers/user.ts - 权限检查

   测试状态:
   ✅ 单元测试通过
   ⚠️ 集成测试待运行

   建议审查者:
   - @security-team (安全相关)
   - @backend-team (架构相关)

3. 创建 PR 或发送通知
   ✓ gh pr create --reviewer @security-team,@backend-team
```

### 冲突解决

```bash
$ claude "解决 Git 合并冲突"

# Agent 执行
1. 检测冲突
   $ git merge feature/new-auth
   → CONFLICT: src/auth.ts

2. 分析冲突内容
   <<<<<<< HEAD
   function login(email, password) {
     return authenticate(email, password)
   }
   =======
   async function login(email, password) {
     return await authenticate(email, password)
   }
   >>>>>>> feature/new-auth

3. 理解两个版本
   - HEAD: 同步版本
   - feature/new-auth: 异步版本

4. 提供解决方案
   建议使用异步版本，因为：
   - 认证操作是 I/O 密集型
   - 需要数据库查询
   - 避免阻塞事件循环

5. 应用解决方案
   Edit: src/auth.ts
   async function login(email, password) {
     return await authenticate(email, password)
   }

6. 标记冲突已解决
   $ git add src/auth.ts

7. 完成合并
   $ git commit
```

---

## Git 配置选项

### Claude Code 特定配置

```json
// .claude/settings.json
{
  "git": {
    // 自动提交行为
    "autoCommit": true,
    "autoCommitMessage": "auto",
    "commitTemplate": "{{type}}: {{description}}\n\n{{body}}\n\nCo-Authored-By: Claude",

    // 分支管理
    "autoBranch": true,
    "branchNaming": "conventional",
    "defaultBranch": "main",

    // 提交前检查
    "preCommitChecks": [
      "npm test",
      "npm run lint"
    ],

    // PR 创建
    "autoCreatePR": false,
    "prTemplate": ".github/PULL_REQUEST_TEMPLATE.md",

    // 协作
    "suggestReviewers": true,
    "assignOnCreate": false
  }
}
```

### Git 忽略配置

```bash
# .gitignore 中建议添加的 Claude Code 相关内容

# Claude Code 会话和缓存
.claude/sessions/
.claude/cache/

# Claude Code 生成的临时文件
*.claude-temp.*
.claude-backup/

# 敏感配置（包含 API 密钥）
.claude/settings.local.json
.env.claude
```

---

## 实战示例

### 示例 1: 完整功能开发

```bash
$ claude "从零开始实现用户管理功能"

# 1. 创建功能分支
🌿 Creating branch: feature/user-management
✓ Switched to new branch

# 2. 数据模型
✓ Write: src/models/User.ts
✓ Write: src/migrations/001-create-users.ts

# 3. 服务层
✓ Write: src/services/UserService.ts
✓ Write: src/services/validators/user.validator.ts

# 4. 控制器
✓ Write: src/controllers/UserController.ts

# 5. 路由
✓ Write: src/routes/user.routes.ts
✓ Edit: src/app.ts (注册路由)

# 6. 测试
✓ Write: tests/services/UserService.test.ts
✓ Write: tests/controllers/UserController.test.ts

# 7. 文档
✓ Write: docs/api/user-management.md

# 8. 自动提交
💾 Commit 1: "feat: add user data model and migration"
💾 Commit 2: "feat: implement user service layer"
💾 Commit 3: "feat: add user controller and routes"
💾 Commit 4: "test: add comprehensive test suite"
💾 Commit 5: "docs: add API documentation"

# 9. 运行测试
✓ All tests passing

# 10. 创建 PR
📝 Creating Pull Request...
✓ PR created: feature/user-management → main
Link: https://github.com/repo/pull/123
```

### 示例 2: 紧急 Bug 修复

```bash
$ claude "生产环境有严重的内存泄漏，需要立即修复"

# 1. 创建 hotfix 分支
🌿 Creating branch: hotfix/memory-leak
Based on: production (v1.2.0)

# 2. 分析问题
🔍 Analyzing memory profiles...
Found leak: src/cache/CacheManager.ts:45
→ Interval not cleaned up on dispose

# 3. 修复问题
✓ Edit: src/cache/CacheManager.ts
添加 cleanup 逻辑

# 4. 添加测试
✓ Write: tests/cache/CacheManager.leak.test.ts
验证修复有效

# 5. 验证修复
✓ npm test
✓ npm run memory-test

# 6. 提交修复
💾 Commit: "fix: resolve memory leak in CacheManager

- Properly cleanup interval timers in dispose method
- Add memory leak test to prevent regression
- Verified with memory profiling tools

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

# 7. 合并到生产
🔄 Merging hotfix/memory-leak → production
✓ Merge successful

# 8. 回溯到 main
🔄 Cherry-picking fix to main...
✓ Fix applied to main

# 9. 标记版本
✓ git tag -a v1.2.1 -m "Hotfix: memory leak fix"

# 10. 部署
🚀 Ready for deployment
```

### 示例 3: 大型重构

```bash
$ claude "重构整个认证系统，使其更模块化"

# 1. 创建重构分支
🌿 Creating branch: refactor/auth-system
Based on: main

# 2. 分析现有代码
🔍 Analyzing authentication flow...
Found issues:
  - 逻辑耦合在控制器中
  - 缺少清晰的分层
  - 难以测试

# 3. 制定重构计划
📋 Refactoring plan:
  1. 提取认证策略接口
  2. 创建独立的认证提供者
  3. 实现中间件模式
  4. 添加单元测试

# 4. 执行重构（多个提交）
💾 Commit 1: "refactor(auth): extract authentication strategy interface"
💾 Commit 2: "refactor(auth): implement JWT authentication provider"
💾 Commit 3: "refactor(auth): create OAuth provider"
💾 Commit 4: "refactor(auth): refactor middleware to use strategies"
💾 Commit 5: "refactor(auth): add comprehensive unit tests"
💾 Commit 6: "refactor(auth): update documentation"

# 5. 每个提交后运行测试
✓ All commits tested
✓ No regressions detected

# 6. 对比重构前后
📊 Metrics:
  - 代码行数: +150 (more modular)
  - 圈复杂度: -40% (simpler)
  - 测试覆盖率: 85% → 98%
  - 性能: +5% (optimized)

# 7. 创建 PR
📝 Creating comprehensive PR...
Includes:
  - Detailed refactoring plan
  - Before/after comparison
  - Performance benchmarks
  - Migration guide

✓ PR created for review
```

---

## 故障排除

### 问题 1: 自动提交失败

```bash
# 症状
自动提交时出错: git commit failed

# 原因
可能是 pre-commit hook 失败

# 解决方案
# 选项 1: 修复 hook 失败的原因
$ npm run lint -- --fix

# 选项 2: 跳过 hooks（不推荐）
$ git commit --no-verify

# 选项 3: 禁用该特定 hook
在 .claude/settings.json 中移除该 hook
```

### 问题 2: 分支命名冲突

```bash
# 症状
分支已存在: feature/user-auth

# 解决方案
# 让 Agent 建议替代名称
$ claude "继续开发用户认证，使用新分支名"

→ 建议: feature/user-auth-v2
→ 或: feature/user-auth-session
```

### 问题 3: PR 创建失败

```bash
# 症状
gh pr create failed

# 原因
可能缺少 gh CLI 或未认证

# 解决方案
# 安装 GitHub CLI
$ brew install gh  # macOS
$ winget install GitHub.cli  # Windows

# 认证
$ gh auth login

# 重试 PR 创建
$ claude "重新创建 Pull Request"
```

---

## 最佳实践

### 1. 提交粒度

```bash
# ❌ 太大的提交
"实现整个用户系统"
→ 一个提交包含 50 个文件修改

# ✅ 合理的粒度
"feat: add user model"
"feat: implement user service"
"feat: create user controller"
"test: add user tests"
```

### 2. 提交消息

```bash
# ❌ 糟糕的提交消息
"fix bugs"
"update stuff"
"work on feature"

# ✅ 好的提交消息
"fix: resolve null pointer exception in user login"
"feat: add OAuth2 authentication support"
"refactor: extract validation logic to Validator class"
```

### 3. 分支策略

```bash
# ❌ 混乱的分支
random-fix-123
stuff
temp-branch

# ✅ 清晰的分支
feature/user-authentication
fix/login-timeout-error
refactor/optimize-queries
hotfix/security-patch
```

### 4. PR 质量

```bash
# ✅ 优秀的 PR
- 清晰的标题和描述
- 说明更改原因
- 包含测试结果
- 添加截图/演示
- 关联相关 issue
- 标记合适的审查者
```

---

## 总结

### Git 集成要点

| 方面 | Claude Code 优势 |
|------|-----------------|
| **自动化** | 智能提交、自动创建分支 |
| **智能** | 生成有意义的提交消息 |
| **集成** | 与代码审查、测试无缝集成 |
| **协作** | 简化团队协作工作流 |

### 学习检查点

掌握 Git 集成后，你应该能够：

- ✅ 理解自动提交工作流
- ✅ 使用分支管理功能
- ✅ 生成和审查 Pull Request
- ✅ 配置 Git Hooks
- ✅ 解决合并冲突
- ✅ 遵循 Git 最佳实践

---

## 下一步

现在你已经掌握了 Git 集成，继续学习：

- [代码执行](/guide/02-core/code-execution) - 运行和测试代码
- [会话管理](/guide/02-core/session-management) - 高级会话技巧
- [Agent Skills](/guide/03-advanced/agent-skills) - 创建可重用的 Agent 技能

---

**准备好学习代码执行了吗？让我们继续 →**
