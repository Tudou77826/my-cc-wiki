---
title: 会话管理
description: 会话的创建、恢复和基本管理
---

# 会话管理

会话是你与 Claude Code 对话的记录。会话会自动保存，可以随时恢复继续之前的对话。

---

## 会话基础

### 会话自动保存

Claude Code 会自动保存你的对话历史和文件状态到：
- **macOS/Linux**: `~/.claude/sessions/`
- **Windows**: `%APPDATA%\claude\sessions\`

### 创建会话

```bash
# 启动交互模式（自动创建新会话）
$ claude

# 单次查询（不保存会话）
$ claude -p "解释这个函数"

# 带提示启动
$ claude "帮我实现用户登录"
```

---

## 会话恢复

### 继续最近会话

```bash
$ claude -c

# 恢复当前目录最近的会话
# 自动加载对话历史和上下文
```

### 按名称或 ID 恢复

```bash
# 恢复特定会话
$ claude -r "session-name-or-id"

# 使用搜索词（会打开交互选择器）
$ claude -r "auth"

# 会显示匹配的会话供选择
```

### 使用特定会话 ID

```bash
$ claude --session-id <uuid>

# 使用指定的会话 ID
```

---

## 多会话管理

### 并行会话

在不同终端窗口中运行独立的会话：

```bash
# 终端 1
$ claude "开发用户认证"
# 在这个会话中工作...

# 终端 2
$ claude -c "修复登录 bug"
# 同时在另一个会话中工作...
```

### 会话切换

```bash
# 在会话 A 中工作
User> [完成任务]
# 按 Ctrl+D 退出

# 切换到会话 B
$ claude -r "session-b"
# 继续之前的工作...
```

---

## 会话持久化

### 禁用持久化

```bash
# 单次查询时不保存会话
$ claude -p "查询内容" --no-session-persistence
```

### 手动管理会话文件

```bash
# 查看会话目录
$ ls ~/.claude/sessions/

# 删除旧会话
$ rm ~/.claude/sessions/old-session.json

# 备份会话
$ cp ~/.claude/sessions/important-session.json ~/backup/
```

---

## 实用技巧

### 会话命名

虽然 CLI 没有直接的重命名命令，但你可以通过记住会话的工作目录和任务来管理会话。

### 为不同任务使用不同目录

```bash
# 项目 A
$ cd ~/projects/project-a
$ claude
# 会话会与 project-a 关联

# 项目 B
$ cd ~/projects/project-b
$ claude
# 独立的会话上下文
```

### 会话隔离

```bash
# 使用 --no-session-persistence 避免污染历史
$ claude -p "一次性查询" --no-session-persistence
```

---

## 故障排除

### 会话文件损坏

```bash
# 找到会话文件
$ ls ~/.claude/sessions/

# 手动删除损坏的会话
$ rm ~/.claude/sessions/corrupted-session.json

# 重新开始
$ claude
```

### 找不到之前的会话

```bash
# 检查会话目录
$ ls ~/.claude/sessions/

# 查看最近修改的会话
$ ls -lt ~/.claude/sessions/ | head -10
```

---

## 总结

### 会话命令速查

| 命令 | 功能 |
|------|------|
| `claude` | 创建新会话 |
| `claude -c` | 继续最近会话 |
| `claude -r [name]` | 恢复指定会话 |
| `--session-id <uuid>` | 使用特定会话 ID |
| `--no-session-persistence` | 禁用持久化 |

### 最佳实践

- ✅ 为不同项目使用不同目录
- ✅ 定期清理旧会话文件
- ✅ 重要会话手动备份
- ✅ 使用有意义的搜索词恢复会话

---

**下一步：[代码执行](/guide/02-core/code-execution)**
