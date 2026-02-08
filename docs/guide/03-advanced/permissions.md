---
title: 权限管理
description: 控制 Claude Code 的操作权限和安全策略
---

# 权限管理

Claude Code 的权限系统让你可以精确控制 Claude 可以执行哪些操作，防止意外修改重要文件或执行危险命令。

---

## 权限系统概览

### 为什么需要权限

**没有权限控制时**：
```bash
User> 优化这个项目
# Claude 可能会：
# - 删除它认为"不需要"的文件
# - 重构整个代码结构
# - 运行可能危险的命令
```

**有权限控制后**：
```bash
User> 优化这个项目
# Claude 会：
# - 先询问你是否可以删除文件
# - 征求同意后才能修改关键配置
# - 对于危险命令需要明确批准
```

### 实际例子

**场景 1：保护生产配置**
```bash
User> 帮我部署到生产环境
# Claude 不能直接执行，需要你批准：
# "运行 kubectl apply -f production/? (y/n)"
```

**场景 2：防止误删**
```bash
User> 清理不需要的文件
# Claude 会列出要删除的文件，逐个确认
```

---

## 权限类型

### 工具权限

控制 Claude 可以使用哪些工具。

#### 在 CLAUDE.md 中限制

```markdown
---
allowed-tools: Read, Edit, Grep, Glob
disallowed-tools: Bash(rm *), Bash(kubectl *)
---

# 项目上下文
...
```

**示例**：
```markdown
---
# 只读模式 - Claude 只能查看代码
allowed-tools: Read, Grep, Glob

# 可以编辑但不能删除
allowed-tools: Read, Edit, Write
disallowed-tools: Bash(rm *)

# 允许特定 git 命令
allowed-tools: Bash(git status), Bash(git diff)
disallowed-tools: Bash(git push)
```

#### 在 Skill 中限制

```markdown
---
name: deploy
description: 部署应用
allowed-tools: Bash(npm *), Bash(git *)
disallowed-tools: Bash(rm *)
---
```

### 命令权限

精确控制 Bash 命令的执行。

#### 语法模式

```bash
# 允许所有 npm 命令
Bash(npm *)

# 只允许 npm test
Bash(npm test)

# 禁止所有删除命令
Bash(rm -rf *)

# 禁止 kubectl 的生产操作
Bash(kubectl * production *)
```

#### 实际示例

```markdown
---
# 安全配置示例
allowed-tools:
  - Read
  - Edit
  - Write
  - Bash(git status)
  - Bash(git diff)
  - Bash(npm test)
  - Bash(npm run test:*)
  - Bash(npm run build)

disallowed-tools:
  - Bash(rm *)
  - Bash(kubectl *)
  - Bash(docker *)
  - Bash(git push --force)
---
```

### 路径权限

限制 Claude 可以操作的文件和目录。

#### 语法模式

```markdown
---
paths:
  include:
    - "src/**/*.ts"
    - "tests/**/*.ts"
  exclude:
    - "node_modules/**"
    - "dist/**"
    - ".env"
    - "production/**"
---
```

#### 实际示例

```markdown
---
# 只能修改源代码，不能碰配置
paths:
  include:
    - "src/**/*.{ts,tsx}"
    - "tests/**/*.ts"
  exclude:
    - "package.json"
    - "tsconfig.json"
    - ".env"
    - "production/**"
---
```

---

## 权限批准流程

### 对话中的批准

当 Claude 需要执行被限制的操作时：

```bash
Claude> 我需要运行 `rm -rf node_modules` 来清理依赖
       需要你的批准：y/n

User> y

Claude> [执行命令]
```

### 允许提示（Allowed Prompts）

预先批准常见操作模式。

#### 语法

```markdown
---
allowed-prompts:
  - tool: Bash
    prompt: 运行测试
  - tool: Bash
    prompt: 安装依赖
  - tool: Edit
    prompt: 修改代码
---
```

#### 实际示例

```markdown
---
allowed-prompts:
  # 自动批准测试命令
  - tool: Bash
    prompt: 运行测试
    commands:
      - npm test
      - pytest
      - cargo test

  # 自动批准构建命令
  - tool: Bash
    prompt: 构建项目
    commands:
      - npm run build
      - cargo build

  # 需要批准的部署命令
  - tool: Bash
    prompt: 部署到生产环境
    requiresApproval: true
---
```

### Hooks 拦截

使用 hooks 在操作前/后执行检查。

#### Pre-operation Hook

```markdown
---
name: protect-production
description: 保护生产环境

onPreOperation: |
  # 检查是否涉及生产环境
  if [[ "$PWD" == *"production"* ]]; then
    echo "⚠️  检测到生产环境操作"
    echo "请确认是否继续"
    read -r response
    if [[ "$response" != "yes" ]]; then
      exit 1
    fi
  fi
---
```

---

## 实用配置示例

### 只读代码审查者

```markdown
---
name: code-reviewer
description: 只读代码审查，不能修改

allowed-tools:
  - Read
  - Grep
  - Glob

disallowed-tools:
  - Edit
  - Write
  - Bash(*)
---
```

### 安全的开发助手

```markdown
---
name: safe-developer
description: 可以开发但不能删除

allowed-tools:
  - Read
  - Edit
  - Write
  - Bash(npm test)
  - Bash(npm run dev)
  - Bash(git status)
  - Bash(git diff)

disallowed-tools:
  - Bash(rm *)
  - Bash(kubectl *)
  - Bash(git push --force)

paths:
  exclude:
    - "production/**"
    - ".env"
    - "credentials/**"
---
```

### 部署专用配置

```markdown
---
name: deployment
description: 部署权限管理

allowed-prompts:
  - tool: Bash
    prompt: 查看部署状态
    requiresApproval: false
    commands:
      - kubectl get pods
      - kubectl get services

  - tool: Bash
    prompt: 部署到开发环境
    requiresApproval: false
    commands:
      - kubectl apply -f dev/

  - tool: Bash
    prompt: 部署到生产环境
    requiresApproval: true
    commands:
      - kubectl apply -f production/
---
```

### Monorepo 子项目权限

```markdown
---
# backend/CLAUDE.md
paths:
  include:
    - "backend/**/*"
  exclude:
    - "frontend/**"
    - "shared/**"

allowed-tools:
  - Read
  - Edit
  - Bash(cd backend && npm test)
---
```

---

## 最佳实践

### 1. 分层权限策略

```markdown
# 全局：宽松但安全
~/.claude/CLAUDE.md:
  allowed-tools: Read, Edit, Write, Bash(git *)

# 项目：中等限制
.claude/CLAUDE.md:
  disallowed-tools: Bash(rm *), Bash(kubectl *)

# 敏感目录：严格限制
production/.claude/CLAUDE.md:
  allowed-tools: Read
```

### 2. 使用路径限制

```markdown
# ✅ 好的做法
paths:
  exclude:
    - "node_modules/**"
    - ".env"
    - "production/**"

# ❌ 不好的做法（过于宽松）
paths: null
```

### 3. 明确禁止危险操作

```markdown
# ✅ 好的做法
disallowed-tools:
  - Bash(rm -rf *)
  - Bash(kubectl * --force)
  - Bash(git push --force)

# ❌ 不好的做法（没有限制）
# （没有 disallowed-tools）
```

### 4. 生产环境额外保护

```markdown
# production/CLAUDE.md
---
allowed-tools:
  - Read

allowed-prompts:
  - prompt: 修改生产配置
    requiresApproval: true
  - prompt: 部署到生产
    requiresApproval: true

onPreOperation: |
  if [[ "$PWD" == *"production"* ]]; then
    echo "⚠️  生产环境操作需要二次确认"
  fi
---
```

### 5. 团队共享权限配置

```bash
# .claude/permissions.md
---
# 团队通用权限规则
allowed-tools:
  - Read
  - Edit
  - Write
  - Bash(npm test)
  - Bash(npm run build)

disallowed-tools:
  - Bash(rm -rf *)
  - Bash(git push --force)

paths:
  exclude:
    - "production/**"
    - ".env"
    - "credentials/**"
---
```

---

## 常见问题

### Q: 如何防止 Claude 修改特定文件？

使用路径排除：

```markdown
---
paths:
  exclude:
    - "package-lock.json"
    - "yarn.lock"
    - ".env"
---
```

### Q: 如何允许测试但禁止部署？

```markdown
---
allowed-tools:
  - Bash(npm test)
  - Bash(npm run test:*)

disallowed-tools:
  - Bash(npm run deploy)
  - Bash(kubectl *)
---
```

### Q: 如何让特定操作需要批准？

使用 allowed-prompts：

```markdown
---
allowed-prompts:
  - prompt: 部署到生产
    requiresApproval: true
---
```

### Q: 权限限制会影响 MCP 工具吗？

不会。MCP 服务器提供的工具不受 CLAUDE.md 中的 `allowed-tools` 限制。要限制 MCP 工具，需要在 MCP 配置中单独设置。

### Q: 如何调试权限问题？

```bash
# 查看当前权限
User> /context

# 测试特定操作
User> 尝试删除 node_modules
# 观察 Claude 是否被限制
```

---

## 总结

### 核心要点

- ✅ **分层限制**：全局 → 项目 → 目录
- ✅ **工具控制**：allowed-tools / disallowed-tools
- ✅ **命令精确**：`Bash(command pattern)`
- ✅ **路径隔离**：include / exclude
- ✅ **批准流程**：allowed-prompts + requiresApproval

### 安全策略

1. **生产环境保护**：严格的读取权限 + 人工批准
2. **危险命令禁止**：rm -rf, kubectl --force, git push --force
3. **路径隔离**：exclude 敏感目录
4. **测试自动化**：测试命令不需要批准
5. **部署需批准**：部署命令明确要求人工确认

### 快速配置模板

```markdown
---
# 基础安全配置
allowed-tools:
  - Read
  - Edit
  - Write
  - Bash(npm test)
  - Bash(git status)
  - Bash(git diff)

disallowed-tools:
  - Bash(rm -rf *)
  - Bash(kubectl *)
  - Bash(git push --force)

paths:
  exclude:
    - "production/**"
    - ".env"
    - "node_modules/**"
---
```

---

**下一步：[实战教程](/guide/05-tutorials/scenario-tutorials)**

**Sources:**
- [Permissions - Claude Code Official Documentation](https://code.claude.com/docs/en/permissions)
- [Settings and permissions - Claude Code Official Documentation](https://code.claude.com/docs/en/settings)
- [Understanding tool use and permissions - Anthropic](https://docs.anthropic.com/en/docs/tool-use)
