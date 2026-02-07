---
title: CLI 命令
description: Claude Code 命令行基础用法
---

# CLI 命令

Claude Code 提供简单的命令行接口，用于启动和管理会话。

---

## 常用命令

### 启动交互模式

```bash
# 直接启动（最常用）
claude

# 带初始问题启动
claude "帮我重构这个函数"
```

### 单次查询

```bash
# 查询后退出（不保存会话）
claude -p "解释这段代码"

# 适合脚本和管道使用
cat app.log | claude -p "分析这个日志"
```

### 会话管理

```bash
# 继续最近的会话
claude -c

# 恢复指定会话
claude -r "session-name"

# 使用搜索词恢复
claude -r "auth"
```

---

## 常用选项

### 模型选择

```bash
# 使用特定模型
claude --model opus "深度分析这段代码"
claude --model sonnet "常规开发任务"

# 简写
claude -m opus "设计系统架构"
```

### 权限控制

```bash
# 只读模式
claude --allowed-tools Read,Grep "查看代码"

# 禁用危险操作
claude --disallowed-tools "Bash(rm *)"
```

### 其他选项

```bash
# 显示版本
claude --version

# 更新 Claude Code
claude update

# 显示帮助
claude --help
```

---

## 使用场景

### 场景1：快速提问

```bash
# 不需要会话的快速查询
claude -p "什么是闭包？"
```

### 场景2：开发会话

```bash
# 启动开发会话
claude

# 开始工作
User> 实现用户登录功能
User> 添加邮箱验证
User> 运行测试

# 下次继续
claude -c
```

### 场景3：脚本集成

```bash
# 在脚本中使用
claude -p "检查这个文件的错误" src/app.ts

# 处理 Git diff
git diff | claude -p "review 这些变更"
```

---

## 实际示例

### 日常工作流

```bash
# 1. 开始工作
claude "开始重构 UserService"

# 2. 工作过程中...
User> 添加缓存层
User> 优化查询性能

# 3. 提交工作
User> 提交这些更改

# 4. 下次继续
claude -c "继续优化"
```

### 特定任务

```bash
# 代码审查
claude -c "review 所有改动"

# Bug 调试
claude "调试登录超时问题"

# 性能优化
claude -m opus "优化数据库查询"
```

---

## 提示和技巧

### 1. 使用会话

```bash
# ✅ 好的做法：使用会话进行复杂任务
claude "实现用户认证"
claude -c "添加邮箱验证"
claude -c "编写测试"

# ❌ 不好的做法：每次都用单次查询
claude -p "第一步"
claude -p "第二步"
claude -p "第三步"
```

### 2. 选择合适的模型

```bash
# 快速任务：Haiku（默认）
claude "解释这个函数"

# 常规开发：Sonnet（默认）
claude "实现登录功能"

# 复杂推理：Opus
claude -m opus "设计系统架构"
```

### 3. 利用会话恢复

```bash
# 为不同任务使用不同会话
claude "开发用户认证"      # 会话 A
claude "修复登录 bug"      # 会话 B

# 恢复特定会话
claude -r "user-auth"
claude -r "login-bug"
```

---

## 常见问题

### Q: 如何查看所有命令？

```bash
claude --help
```

### Q: 如何避免保存会话？

```bash
claude -p "查询内容" --no-session-persistence
```

### Q: 如何使用特定会话？

```bash
# 使用会话 ID
claude --session-id <uuid>
```

### Q: 如何限制操作权限？

```bash
# 配置文件：~/.claude/settings.json
{
  "allowedTools": ["Read", "Edit"],
  "disallowedTools": ["Bash(rm *)"]
}
```

---

## 总结

### 核心命令

| 命令 | 用途 |
|------|------|
| `claude` | 启动交互模式 |
| `claude -p` | 单次查询 |
| `claude -c` | 继续会话 |
| `claude -r` | 恢复会话 |
| `claude update` | 更新版本 |

### 你需要知道的

- ✅ **基本启动**：`claude` 启动交互模式
- ✅ **会话管理**：`-c` 继续，`-r` 恢复
- ✅ **模型选择**：`-m opus` 使用高级模型
- ✅ **单次查询**：`-p` 不保存会话

### 你不需要关心

- ❌ 所有命令行参数和选项
- ❌ 复杂的配置标志
- ❌ 内部工作原理

大部分情况下，只需要 `claude` 就够了。

---

**完成核心功能模块！继续学习：[高级特性](/guide/03-advanced/agent-skills)**
