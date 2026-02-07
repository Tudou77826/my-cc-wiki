---
title: CLI 命令详解
description: Claude Code 完整 CLI 命令参考：所有命令、标志和用法示例
---

# CLI 命令详解

Claude Code 提供了丰富的命令行接口，让你能够以各种方式与 Claude 交互。本节涵盖了所有可用的命令和标志。

---

## 命令概览

### 基本命令结构

```bash
claude [命令] [标志] [查询]
```

### 快速参考表

| 命令 | 简写 | 描述 | 示例 |
|------|------|------|------|
| `claude "query"` | - | 直接执行查询 | `claude "重构这个函数"` |
| `claude -p` | --prompt | 启动交互模式 | `claude -p "你是 Rust 专家"` |
| `claude -c` | --continue | 继续上次会话 | `claude -c` |
| `claude -r` | --resume | 恢复指定会话 | `claude -r "auth-feature"` |
| `claude update` | - | 更新到最新版本 | `claude update` |
| `claude --help` | -h | 显示帮助信息 | `claude --help` |

---

## 基本命令

### 1. 直接执行查询

最简单的使用方式，直接在命令行中执行查询并退出。

```bash
# 基本用法
claude "解释这段代码"

# 带标志使用
claude --model opus "设计一个 REST API"
```

**特点**：
- ✅ 快速单次查询
- ✅ 自动清理会话
- ✅ 适合脚本集成

**示例**：

```bash
# 代码审查
claude "审查 src/auth.ts 的代码质量"

# 生成测试
claude --model sonnet "为 UserService 编写单元测试"

# 文档生成
claude "为 API 接口生成 Markdown 文档"
```

### 2. 交互模式（Interactive Mode）

启动一个持续的交互式会话。

```bash
# 启动交互模式
claude -p

# 带系统提示启动
claude -p "你是一个专注于测试驱动开发的专家"
```

**交互模式特点**：

```bash
$ claude -p
# 进入交互式会话

You> 帮我实现用户认证
Agent> [执行操作...]

You> 添加密码重置功能
Agent> [基于上下文继续...]

You> 运行测试
Agent> [执行测试...]
```

**系统提示示例**：

```bash
# 指定角色
claude -p "你是性能优化专家，专注 Web 应用"

# 指定工作流程
claude -p "1. 分析问题 2. 制定计划 3. 征求同意 4. 执行"

# 指定代码风格
claude -p "使用 TypeScript 严格模式，遵循 Airbnb 风格指南"
```

### 3. 继续会话（Continue）

恢复最近的会话，保持上下文和历史。

```bash
# 继续最近一次会话
claude -c

# 继续并添加新查询
claude -c "继续优化这个函数"
```

**使用场景**：

```bash
# 第一次会话
$ claude "开始实现用户登录功能"
# [会话进行中...]
# Ctrl+D 退出

# 稍后继续
$ claude -c
# 自动恢复上下文，继续工作
```

### 4. 恢复会话（Resume）

从已保存的会话列表中选择并恢复。

```bash
# 列出所有会话并选择
claude -r

# 恢复指定名称的会话
claude -r "auth-feature"

# 恢复并继续新任务
claude -r "refactoring" "检查性能问题"
```

**会话管理**：

```bash
# 查看所有会话
$ claude --list-sessions

# 会话列表输出：
# 🔵 auth-feature (2小时前)
# 🟡 refactoring (昨天)
# ⚪ bug-fix (3天前)

# 恢复指定会话
$ claude -r "auth-feature"
# [加载会话历史和上下文]
```

### 5. 更新命令

更新 Claude Code 到最新版本。

```bash
# 更新到最新版本
claude update

# 检查更新但不安装
claude update --check

# 强制重新安装
claude update --force
```

---

## 命令标志

### 模型选择标志

控制使用哪个 Claude 模型。

```bash
# 指定模型
claude --model sonnet "实现快速排序"
claude --model opus "设计微服务架构"
claude --model haiku "这个函数做什么？"

# 使用模型别名
claude -m opus "复杂任务"
```

**模型对比**：

| 模型 | 速度 | 质量 | 成本 | 适用场景 |
|------|------|------|------|---------|
| `haiku` | ⚡⚡⚡ | ⭐⭐ | 💰 | 快速查询、简单任务 |
| `sonnet` | ⚡⚡ | ⭐⭐⭐⭐ | 💰💰 | 日常开发、代码编写 |
| `opus` | ⚡ | ⭐⭐⭐⭐⭐ | 💰💰💰 | 复杂架构、深度分析 |

### 系统提示标志

设置系统级别的指令和偏好。

```bash
# 简短系统提示
claude --prompt "你是 Rust 专家" "编写一个宏"

# 长系统提示
claude -p "你是一个专注于以下方面的专家：
1. 测试驱动开发
2. 代码审查
3. 重构
总是先编写测试，然后实现功能。"

# 从文件读取系统提示
claude --prompt-file .claude/prompts/tdd-expert.txt
```

### 工具控制标志

精细控制可用工具和权限。

```bash
# 允许特定工具
claude --allowed-tools Read,Edit,Write "查看并修改代码"

# 禁用特定工具
claude --disallowed-tools Bash "只分析不执行"

# 完全跳过权限确认
claude --dangerously-skip-permissions "自动执行所有操作"

# 计划模式（只显示计划不执行）
claude --plan "设计数据库架构"
```

**权限模式示例**：

```bash
# 严格模式（只读）
claude \
  --allowed-tools Read,Grep,Glob \
  "分析代码库结构"

# 开发模式（完全访问）
claude \
  --allowed-tools Read,Edit,Write,Bash,Glob,Grep \
  "实现新功能"

# 测试模式（只运行测试）
claude \
  --allowed-tools Read,Bash(npm\ test) \
  "运行测试套件"
```

### 会话管理标志

控制会话行为和持久化。

```bash
# 命名会话
claude --session-name "auth-feature" "实现登录"

# 不保存会话
claude --no-save "临时查询"

# 会话超时时间（秒）
claude --session-timeout 3600 "长时间任务"

# 自动保存间隔
claude --save-interval 60 "定期保存"
```

### 输出控制标志

自定义输出格式和详细程度。

```bash
# 详细输出
claude --verbose "详细执行过程"

# 静默模式（最小输出）
claude --quiet "只显示结果"

# JSON 格式输出
claude --json "分析结果以 JSON 输出"

# 流式输出
claude --stream "实时显示响应"
```

### 配置标志

指定自定义配置文件。

```bash
# 使用特定配置文件
claude --settings .claude/settings.dev.json "开发环境任务"

# 覆盖特定配置
claude --temperature 0.9 --max-tokens 4096 "创意写作"

# 组合多个配置
claude \
  --settings .claude/team-config.json \
  --model opus \
  --allowed-tools Read,Edit \
  "代码审查"
```

### Git 集成标志

控制 Git 相关行为。

```bash
# 自动提交更改
claude --git-auto-commit "修复 bug"

# 提交前运行测试
claude --git-commit-hook "npm test" "实现功能"

# 自定义提交消息模板
claude --git-commit-template "fix: {{description}}" "bug 修复"

# 不自动添加到 Git
claude --no-git "不要提交更改"
```

### 调试标志

用于调试和故障排除。

```bash
# 启用调试日志
claude --debug "查看详细日志"

# 指定调试级别
claude --log-level debug "调试信息"

# 保存 API 请求/响应
claude --save-api-log "记录 API 调用"

# 显示工具调用详情
claude --show-tool-calls "显示所有工具调用"
```

---

## 高级用法

### 管道输入

从标准输入读取查询。

```bash
# 从文件读取
cat query.txt | claude

# 从其他命令输出
git diff | claude "审查这些更改"

# 多行输入
claude << EOF
分析以下代码：
$(cat src/app.ts)
给出优化建议
EOF
```

### 脚本集成

在 shell 脚本中使用 Claude Code。

```bash
#!/bin/bash
# auto-review.sh

# 获取更改的文件
FILES=$(git diff --name-only HEAD~1 HEAD)

# 为每个文件运行代码审查
for FILE in $FILES; do
  echo "正在审查: $FILE"
  claude --quiet "审查 $FILE 的代码质量" >> review.log
done

echo "审查完成，结果保存在 review.log"
```

### 别名配置

创建常用命令的快捷方式。

```bash
# 添加到 ~/.bashrc 或 ~/.zshrc

# 快速代码审查
alias claude-review='claude -p "你是代码审查专家，专注于代码质量、安全性和性能"'

# TDD 开发
alias claude-tdd='claude -p "遵循 TDD 原则：红-绿-重构"'

# 性能分析
alias claude-perf='claude -p "你是性能优化专家"'

# 使用
claude-review "审查这段代码"
claude-tdd "实现用户认证"
claude-perf "分析并优化性能"
```

### 组合标志

实际场景中的标志组合。

```bash
# 场景 1: 严格的代码审查
claude \
  --model opus \
  --prompt "你是严格的代码审查专家" \
  --allowed-tools Read,Grep \
  --session-name "code-review" \
  "审查 src/auth/ 目录"

# 场景 2: TDD 功能开发
claude \
  --model sonnet \
  --prompt "遵循 TDD：先写测试，再写实现" \
  --allowed-tools Read,Edit,Write,Bash(npm\ test) \
  --git-auto-commit \
  "实现用户登录功能"

# 场景 3: 快速原型开发
claude \
  --model sonnet \
  --temperature 0.9 \
  --dangerously-skip-permissions \
  "快速创建一个 API 原型"

# 场景 4: 生产环境分析（只读）
claude \
  --model opus \
  --allowed-tools Read,Grep,Glob \
  --settings .claude/production-settings.json \
  --no-save \
  "分析生产日志"
```

---

## 输入模式

### 单行查询

```bash
claude "实现快速排序算法"
```

### 多行查询

```bash
claude "
分析以下需求：
1. 用户认证
2. 权限管理
3. 审计日志

设计系统架构
"
```

### 带代码的查询

```bash
claude "
优化这段代码：
\`\`\`
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
      }
    }
  }
  return arr
}
\`\`\`
"
```

---

## 输出格式

### 标准输出

默认的交互式输出。

```bash
$ claude "解释 Promise"
# [彩色、格式化的输出]
```

### 静默输出

最小化输出，适合脚本。

```bash
$ claude --quiet "生成代码" > output.js
# [只输出结果，无额外信息]
```

### JSON 输出

机器可读的格式。

```bash
$ claude --json "分析这段代码"
# {
#   "analysis": "...",
#   "suggestions": ["..."],
#   "issues": ["..."]
# }
```

### Markdown 输出

生成 Markdown 格式。

```bash
$ claude --format markdown "生成 API 文档" > api.md
```

---

## 环境变量

除了命令行标志，你也可以使用环境变量。

```bash
# 设置默认模型
export CLAUDE_MODEL="claude-sonnet-4-5-20250929"

# 设置 API 密钥
export ANTHROPIC_API_KEY="your-api-key"

# 设置权限模式
export CLAUDE_PERMISSION_MODE="default"

# 设置默认系统提示
export CLAUDE_DEFAULT_PROMPT="你是 TypeScript 专家"

# 使用环境变量
claude "这个查询会使用上述环境变量"
```

**优先级**：

```
命令行标志 > 环境变量 > 配置文件 > 默认值
```

---

## 实战示例

### 示例 1: 完整的开发工作流

```bash
# 1. 启动会话
claude -p "你是全栈开发专家，使用 TypeScript + Node.js + React" --session-name "fullstack-dev"

# 2. 设计 API
You> "设计一个 RESTful API 用于用户管理"

# 3. 实现后端
You> "实现用户注册和登录接口"

# 4. 编写测试
You> "为认证接口编写单元测试"

# 5. 运行测试
You> "运行测试并修复失败"

# 6. 实现前端
You> "创建 React 登录表单"

# 7. 代码审查
You> "审查整个功能的代码"

# 8. 提交代码
You> "提交这些更改"

# 9. 保存会话
You> /save "user-auth-complete"
```

### 示例 2: 代码重构会话

```bash
# 使用 Opus 模型进行深度重构
claude \
  --model opus \
  --prompt "你是重构专家，专注代码质量和可维护性" \
  --allowed-tools Read,Edit,Write,Grep \
  "重构 src/utils/ 中的所有工具函数"

# 继续优化
claude -c "优化错误处理"

# 验证重构
claude -c "运行测试确保重构没有破坏功能"
```

### 示例 3: 团队代码审查

```bash
# 审查 Pull Request
claude \
  --model opus \
  --prompt "你是严格的代码审查专家，检查：安全性、性能、可维护性" \
  --allowed-tools Read,Grep \
  "审查 PR #123 的更改"

# 生成审查报告
claude \
  --format markdown \
  --output review-report.md \
  -r "pr-123-review" \
  "生成审查报告"
```

### 示例 4: 批量处理

```bash
# 批量生成文档
for FILE in src/components/*.tsx; do
  claude --quiet "为 $(basename $FILE) 生成 JSDoc 注释" >> docs.md
done

# 批量代码审查
git diff --name-only | while read FILE; do
  claude --json "审查 $FILE" >> reviews.json
done
```

---

## 故障排除

### 问题 1: 命令未找到

```bash
# 错误
bash: claude: command not found

# 解决方案
# 重新安装 Claude Code
npm install -g @anthropic-ai/claude-code

# 或使用包管理器
brew install claude-code  # macOS
winget install claude-code  # Windows
```

### 问题 2: 标志不生效

```bash
# 确保标志在查询之前
# ❌ 错误
claude "查询" --model opus

# ✅ 正确
claude --model opus "查询"
```

### 问题 3: 权限被拒绝

```bash
# 检查允许的工具
claude --allowed-tools Read,Edit,Write "只允许文件操作"

# 或跳过权限确认（谨慎使用）
claude --dangerously-skip-permissions "自动执行"
```

### 问题 4: 会话未保存

```bash
# 确保启用了会话持久化
claude --session-name "my-session" "命名会话"

# 检查会话目录
ls ~/.claude/sessions/
```

---

## 快速参考卡片

```bash
# 基本命令
claude "query"                    # 直接执行
claude -p                         # 交互模式
claude -c                         # 继续会话
claude -r [name]                  # 恢复会话
claude update                     # 更新版本

# 常用标志
--model {sonnet|opus|haiku}       # 模型选择
-p, --prompt "text"               # 系统提示
--allowed-tools TOOLS             # 允许的工具
--session-name NAME               # 会话名称
--verbose                         # 详细输出
--quiet                           # 静默模式
--help                            # 帮助信息

# 模型别名
-m sonnet                         # Sonnet 4.5（日常）
-m opus                           # Opus 4（复杂任务）
-m haiku                          # Haiku（快速查询）
```

---

## 总结

### 命令要点

| 场景 | 推荐命令 |
|------|---------|
| **快速查询** | `claude "query"` |
| **持续对话** | `claude -p` |
| **恢复工作** | `claude -c` 或 `claude -r "name"` |
| **代码审查** | `claude --model opus --allowed-tools Read,Grep "审查"` |
| **功能开发** | `claude --model sonnet -p "TDD 专家"` |
| **脚本集成** | `claude --quiet --json "分析"` |

### 学习检查点

掌握 CLI 命令后，你应该能够：

- ✅ 使用所有基本命令（query, -p, -c, -r, update）
- ✅ 根据场景选择合适的模型
- ✅ 配置权限和工具控制
- ✅ 管理会话（命名、恢复、保存）
- ✅ 在脚本中集成 Claude Code
- ✅ 创建自定义别名

---

## 下一步

现在你已经掌握了 CLI 命令，继续学习：

- [文件操作详解](/guide/02-core/file-operations) - 深入理解工具系统
- [Git 集成](/guide/02-core/git-integration) - 版本控制最佳实践
- [代码执行](/guide/02-core/code-execution) - 运行和测试代码

---

**准备好深入了解文件操作了吗？让我们继续 →**
