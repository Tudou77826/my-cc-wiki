---
title: 会话管理
description: 高级会话技巧：持久化、恢复、多会话管理和上下文优化
---

# 会话管理

会话是 Claude Code 与你对话的容器。掌握会话管理技巧，可以让你更高效地处理复杂任务和长期项目。

---

## 会话管理概览

### 会话生命周期

```
┌─────────────────────────────────────────────────────┐
│            会话完整生命周期                          │
├─────────────────────────────────────────────────────┤
│                                                     │
│  1️⃣ 创建会话                                       │
│     claude "开始新任务"                              │
│     或: claude -p                                   │
│     → 生成唯一 Session ID                           │
│                                                     │
│  2️⃣ 活动阶段                                       │
│     - 多轮对话                                       │
│     - 工具调用                                       │
│     - 文件修改                                       │
│     - 上下文累积                                     │
│                                                     │
│  3️⃣ 持久化                                         │
│     - 自动保存到磁盘                                 │
│     - 定期快照                                       │
│     - 压缩存储                                       │
│                                                     │
│  4️⃣ 暂停/恢复                                      │
│     - Ctrl+D 退出                                    │
│     - claude -c 继续                                 │
│     - claude -r "name" 恢复                          │
│                                                     │
│  5️⃣ 清理                                           │
│     - 自动清理旧会话                                 │
│     - 手动删除                                       │
│     - 导出/导入                                      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 会话创建与命名

### 自动创建

```bash
# 启动会话时自动生成 ID
$ claude "实现用户登录"

# 会话信息
Session ID: a1b2c3d4-e5f6-7890-abcd-ef1234567890
Created: 2025-02-07 10:30:00
Working Directory: /path/to/project
```

### 命名会话

```bash
# 交互式命名
User> /save "user-auth-feature"

# 会话已命名
✓ Session renamed to "user-auth-feature"

# 后续可以更易识别
$ claude -r "user-auth-feature"
```

### 有意义的命名约定

```bash
# 功能开发
feature/user-authentication
feature/payment-system
feature/admin-dashboard

# Bug 修复
fix/login-timeout
fix/memory-leak
fix/cors-error

# 重构
refactor/optimize-queries
refactor/clean-architecture

# 学习/实验
learn/nextjs-ssr
experiment/graphql-api
```

---

## 会话持久化

### 自动保存

```bash
# Claude Code 自动保存会话

# 保存内容
{
  "sessionId": "uuid-123",
  "name": "user-auth",
  "createdAt": "2025-02-07T10:00:00Z",
  "lastActive": "2025-02-07T11:30:00Z",
  "workingDirectory": "/path/to/project",
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "fileState": {
    "recentFiles": ["src/auth.ts", "src/user.ts"],
    "modifiedFiles": ["src/auth.service.ts"]
  },
  "context": {
    // 保存的上下文理解
  }
}
```

### 保存位置

```bash
# 会话存储目录
~/.claude/sessions/

# 会话文件结构
~/.claude/sessions/
├── user-auth.json
├── fix-memory-leak.json
├── learn-react-hooks.json
└── ...
```

### 手动保存

```bash
# 立即保存当前会话
User> /save

# 保存并命名
User> /save "important-work"

# 保存到特定位置
User> /save --output /backup/sessions/my-session.json
```

---

## 会话恢复

### 继续最近会话

```bash
# 恢复最近一次会话
$ claude -c

# 加载状态
Resuming session: user-auth
Last active: 2 hours ago
Working directory: /path/to/project

# 恢复的上下文
✓ Conversation history restored
✓ File context restored
✓ Recent files accessible

# 继续对话
User> 继续实现密码重置功能
Agent> 基于之前的认证系统，我来添加密码重置...
```

### 按名称恢复

```bash
# 列出所有会话
$ claude --list-sessions

Available sessions:
  🟢 user-auth           (2 hours ago)  - [Active]
  🟡 payment-system      (1 day ago)
  ⚪ refactor-api        (3 days ago)
  🔵 learn-rust          (1 week ago)

# 恢复特定会话
$ claude -r "payment-system"

# 恢复并开始新任务
$ claude -r "refactor-api" "继续优化查询"
```

### 按模式恢复

```bash
# 使用通配符
$ claude -r "feature-*"

# 或使用正则表达式
$ claude -r "*auth*"

# 列出匹配的会话并选择
Multiple sessions found:
  1. user-authentication
  2. auth-middleware
  3. oauth-integration

Select session [1-3]: 1
```

---

## 多会话管理

### 并行会话

```bash
# 终端 1：功能开发
$ claude "开发用户认证"
Session: feature-user-auth

User> 实现登录
User> 实现注册
User> 添加测试

# 终端 2：同时修复 Bug
$ claude -c "修复登录 bug"
Session: fix-login-bug

User> 分析错误
User> 修复问题
User> 验证修复
```

### 会话切换

```bash
# 在不同会话间切换
$ claude -r "feature-auth"
# [在功能开发会话中工作]

$ # 暂停当前工作
$ ^D

$ claude -r "fix-bug"
# [切换到 bug 修复会话]

$ # 完成后回到功能开发
$ claude -r "feature-auth"
# [继续之前的工作]
```

### 会话间信息共享

```bash
# 方式 1: 导出/导入
# 在会话 A 中
User> /export /tmp/auth-context.json

# 在会话 B 中
User> /import /tmp/auth-context.json

# 方式 2: 共享文件
# 两个会话都读取同一个配置文件
Read: config/shared.json

# 方式 3: 使用 Git
# 在会话 A 中提交
User> "提交这些更改"

# 在会话 B 中拉取
User> "拉取最新更改"
```

---

## 上下文优化

### 上下文窗口管理

Claude Code 有 200K token 的上下文窗口，需要高效利用。

```bash
# 策略 1: 优先级排序
User> "重点关注以下文件：
  1. src/auth.ts (核心逻辑)
  2. src/user.service.ts (主要服务)
  3. config/auth.json (配置)"

# Agent 会优先关注这些文件

# 策略 2: 分阶段加载
User> "先分析认证流程，然后再看具体实现"

# Agent 先理解高层流程，再深入细节

# 策略 3: 摘要模式
User> "给我这个模块的简要概述，不要详细代码"

# Agent 生成摘要，节省 token
```

### 清理无用上下文

```bash
# 查看当前上下文使用
User> /context

Context usage:
  Messages: 15,234 tokens
  Files: 45,678 tokens
  Total: 60,912 / 200,000 tokens (30%)

# 清理历史对话
User> /clear-history
# 保留文件上下文，清除对话历史

# 清理文件上下文
User> /clear-files
# 保留对话历史，清除已读取的文件内容

# 完全重置
User> /reset
# 清除所有上下文，开始新会话
```

### 上下文压缩

```bash
# Agent 自动压缩旧对话
# 详细交互 → 摘要

原始:
User> 添加邮箱验证
Agent> 我会在注册函数中添加...
[详细代码修改...]

压缩后:
[Summary] 添加了邮箱验证功能到注册流程

# 节省 token，保留关键信息
```

---

## 高级会话技巧

### 技巧 1: 分支开发会话

```bash
# 为每个 Git 分支创建独立会话

# 功能分支 A
$ git checkout feature/user-auth
$ claude "开发用户认证"
Session: feature-user-auth

# 功能分支 B
$ git checkout feature/payment
$ claude "开发支付功能"
Session: feature-payment

# 每个会话记住各自的分支和上下文
```

### 技巧 2: 模板会话

```bash
# 创建可重用的会话模板

# 保存 TDD 开发会话
$ claude -p "你是 TDD 专家，遵循红-绿-重构循环"
User> /save template/tdd-workflow

# 后续使用
$ claude -r "template/tdd-workflow"
# 立即获得 TDD 专家角色和预设
```

### 技巧 3: 会话链接

```bash
# 链接相关会话

# 在会话 A 中
User> /link "feature-auth" "此会话实现了认证基础"

# 在会话 B 中
User> /linked
→ 显示相关会话:
   - feature-auth: 认证基础
   - feature-auth-middleware: 基于 feature-auth
```

### 技巧 4: 会话书签

```bash
# 在重要位置添加书签

User> /bookmark "实现了核心登录逻辑"

# 后续跳转到书签
User> /jump "实现了核心登录逻辑"
→ 恢复到该书签时的状态
```

---

## 长期会话管理

### 会话归档

```bash
# 归档旧会话
$ claude --archive-sessions --older-than 30days

# 归档位置
~/.claude/sessions/archive/
├── 2025-01/
├── 2024-12/
└── 2024-11/
```

### 会话导出

```bash
# 导出会话为 Markdown
User> /export auth-session.md

# 导出为 JSON
User> /export auth-session.json --format json

# 导出特定内容
User> /export --messages-only conversation.txt
```

### 会话搜索

```bash
# 搜索所有会话
$ claude --search-sessions "authentication"

# 匹配结果:
  - user-auth (2 days ago)
    "实现用户认证系统"

  - auth-middleware (1 week ago)
    "添加认证中间件"

  - oauth-integration (2 weeks ago)
    "集成 OAuth2"
```

---

## 会话协作

### 共享会话

```bash
# 导出会话供团队使用
User> /export team-reviews/auth-implementation.json

# 团队成员导入
$ claude --import team-reviews/auth-implementation.json

# 或通过 Git 共享
# 提交会话文件到仓库
$ git add .claude/sessions/shared/
$ git commit -m "Add shared session for auth review"
```

### 会话审查

```bash
# 生成会话报告
User> /report

# Session Report: user-auth
# Duration: 2 hours
# Messages: 45
# Files modified: 12
# Tests created: 8
# Commits: 5
#
# Summary:
# - Implemented user authentication
# - Added JWT token management
# - Created comprehensive tests
# - All tests passing
```

---

## 会话自动化

### 会话钩子

```json
// .claude/settings.json
{
  "sessionHooks": {
    "onCreate": [
      {
        "type": "command",
        "command": "echo 'New session started'"
      }
    ],
    "onSave": [
      {
        "type": "command",
        "command": "git add .claude/sessions/"
      }
    ],
    "onResume": [
      {
        "type": "log",
        "message": "Session resumed: {{session.name}}"
      }
    ]
  }
}
```

### 定期保存

```bash
# 自动定期保存
User> /auto-save --interval 300

# 每 5 分钟自动保存会话
✓ Auto-save enabled (5 min interval)
```

---

## 会话监控

### 活动监控

```bash
# 查看会话统计
User> /stats

Session Statistics:
  Duration: 2h 34m
  Messages: 67
  Files read: 23
  Files modified: 12
  Commands executed: 34
  Tokens used: 45,678

# 效率分析
Most active files:
  src/auth.service.ts (15 reads/writes)
  src/user.service.ts (12 reads/writes)
  tests/auth.test.ts (8 reads/writes)
```

### 性能监控

```bash
# 查看会话性能
User> /performance

Session Performance:
  Average response time: 2.3s
  Fastest tool: Read (0.5s)
  Slowest tool: Bash (5.2s)
  Context used: 45,678 / 200,000 tokens (23%)
```

---

## 故障恢复

### 崩溃恢复

```bash
# 会话意外关闭后
$ claude -c

# 检测到未保存的更改
⚠️ Found unsaved changes from previous session
Recover? [Y/n]

# 恢复到崩溃前的状态
✓ Session recovered
✓ Unsaved changes restored
```

### 损坏会话修复

```bash
# 会话文件损坏
$ claude -r "broken-session"

# 尝试自动修复
⚠️ Session file corrupted
Attempting repair...

✓ Session repaired (partial recovery)
⚠️ Some messages may be lost
```

---

## 实战场景

### 场景 1: 多阶段项目

```bash
# 第一阶段：设计
$ claude "设计用户系统架构"
Session: phase1-design
User> /save "phase1-design"

# 第二阶段：实现
$ claude -r "phase1-design"
→ 基于设计开始实现
Session: phase2-implementation
User> /save "phase2-implementation"

# 第三阶段：测试
$ claude -r "phase2-implementation"
→ 为实现编写测试
Session: phase3-testing
User> /save "phase3-testing"

# 阶段间无缝衔接
# 每个阶段都能访问之前的工作
```

### 场景 2: Bug 调试会话

```bash
# 创建调试会话
$ claude "调试内存泄漏"
Session: debug-memory-leak

# 记录调试过程
User> /note "发现泄漏在 CacheManager"

# 尝试修复
User> "修复 CacheManager"

# 验证修复
User> "运行内存测试"

# 成功后记录解决方案
User> /note "解决方案：在 dispose 中清理 interval"

# 导出调试记录
User> /export debugging-log.md
✓ 包含完整的调试过程和解决方案
```

### 场景 3: 学习会话

```bash
# 创建学习会话
$ claude -p "教我 React Hooks"
Session: learn-react-hooks

# 分步学习
User> "解释 useState"
User> "解释 useEffect"
User> "解释 useContext"

# 实践练习
User> "给我一个练习题"
User> "检查我的答案"

# 保存学习笔记
User> /save "learn-react-hooks-day1"

# 第二天继续
$ claude -r "learn-react-hooks-day1"
→ 回顾昨天内容
User> "继续学习 useReducer"
```

---

## 最佳实践

### 1. 会话命名

```bash
# ✅ 好的命名
feature/user-authentication
fix/login-timeout-error
refactor/optimize-database-queries
learn/react-hooks-patterns

# ❌ 不好的命名
session1
temp
stuff
work
```

### 2. 会话粒度

```bash
# ✅ 合理的粒度
- 每个功能一个会话
- 每个 bug 一个会话
- 每个学习主题一个会话

# ❌ 太大
- "整个项目"会话
- 包含多个不相关任务的会话

# ❌ 太小
- 每个函数一个会话
- 频繁创建短期会话
```

### 3. 上下文管理

```bash
# ✅ 定期清理
User> /clear-history  # 清理旧对话
User> /context        # 查看当前使用

# ❌ 让上下文无限增长
# 会导致效率下降和浪费 token
```

### 4. 会话持久化

```bash
# ✅ 重要节点保存
User> /save "milestone-completed"

# ✅ 定期自动保存
User> /auto-save --interval 300

# ❌ 只依赖自动保存
# 可能丢失工作
```

---

## 故障排除

### 问题 1: 会话无法恢复

```bash
# 症状
Session not found: user-auth

# 解决方案
# 1. 列出所有会话
$ claude --list-sessions

# 2. 搜索会话
$ claude --search-sessions "auth"

# 3. 检查会话目录
$ ls ~/.claude/sessions/

# 4. 从备份恢复
$ claude --import backup/user-auth.json
```

### 问题 2: 上下文丢失

```bash
# 症状
恢复会话后上下文不完整

# 解决方案
# 1. 检查最近文件
User> /recent-files

# 2. 重新加载关键文件
User> "重新读取 src/auth.ts"

# 3. 使用 Git 历史恢复
$ git diff HEAD~1
```

### 问题 3: 会话文件损坏

```bash
# 症状
Session file is corrupted

# 解决方案
# 1. 尝试自动修复
$ claude --repair-session "corrupted-session"

# 2. 从备份恢复
$ cp ~/.claude/sessions/backup/corrupted-session.json \
     ~/.claude/sessions/corrupted-session.json

# 3. 创建新会话并导入
$ claude --import partial-session.json
```

---

## 会话管理命令参考

```bash
# 会话操作
/save [name]              # 保存当前会话
/rename <name>            # 重命名会话
/export <path>            # 导出会话
/import <path>            # 导入会话
/delete [name]            # 删除会话

# 上下文管理
/context                  # 显示上下文使用
/clear-history            # 清除对话历史
/clear-files              # 清除文件上下文
/reset                    # 完全重置

# 会话导航
/recent                   # 显示最近会话
/list                     # 列出所有会话
/jump <bookmark>          # 跳转到书签
/bookmark <note>          # 添加书签

# 会话信息
/stats                    # 显示会话统计
/performance              # 显示性能指标
/report                   # 生成会话报告

# 多会话管理
/switch <name>            # 切换会话
/clone                    # 克隆当前会话
/merge <name>             # 合并会话
```

---

## 总结

### 会话管理要点

| 方面 | 关键技巧 |
|------|---------|
| **命名** | 使用有意义的前缀和描述 |
| **持久化** | 定期保存重要节点 |
| **恢复** | 按名称或模式快速恢复 |
| **上下文** | 定期清理，优化使用 |
| **多会话** | 为不同任务使用独立会话 |
| **协作** | 导出/导入共享会话 |

### 学习检查点

掌握会话管理后，你应该能够：

- ✅ 创建和命名会话
- ✅ 保存和恢复会话
- ✅ 管理多个并行会话
- ✅ 优化上下文使用
- ✅ 导出/导入会话
- ✅ 使用会话管理命令

---

## 下一步

现在你已经完成了 **02-核心功能** 模块！继续学习：

- [Agent Skills](/guide/03-advanced/agent-skills) - 创建可重用的 Agent 技能
- [MCP 协议](/guide/03-advanced/mcp-protocol) - 通过 MCP 扩展功能
- [子代理系统](/guide/03-advanced/subagents) - 使用专业子代理

---

**🎉 恭喜完成核心功能模块！准备好学习高级特性了吗？让我们继续 →**
