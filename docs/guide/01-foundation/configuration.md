---
title: 配置管理
description: 配置 Claude Code 环境：设置文件、选项和最佳实践
---

# 配置管理

通过合理的配置，可以让 Claude Code 更好地适应你的工作流程和项目需求。

---

## 配置文件位置

### 配置层级

Claude Code 支持多层级配置，按优先级从高到低：

```
┌─────────────────────────────────────────────────────────┐
│              配置优先级（从高到低）                     │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  1. 命令行标志 (CLI Flags)                             │
│     └─ claude --model opus "查询"                        │
│                                                           │
│  2. 环境变量 (Environment Variables)                     │
│     └─ export CLAUDE_MODEL="opus"                         │
│                                                           │
│  3. 项目配置 (Project Config)                            │
│     └─ .claude/settings.json                             │
│                                                           │
│  4. 用户配置 (User Config)                               │
│     └─ ~/.claude/settings.json                           │
│                                                           │
│  5. 默认值 (Defaults)                                    │
│     └─ Claude 的内置默认设置                             │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### 配置文件路径

| 平台 | 用户级配置 | 项目级配置 |
|------|-----------|-----------|
| **macOS/Linux** | `~/.claude/settings.json` | `.claude/settings.json` |
| **Windows** | `%APPDATA%\claude\settings.json` | `.claude\settings.json` |

### 目录结构

```
~/.claude/                      # 用户配置目录
├── settings.json                # 全局设置
├── sessions/                    # 会话存储
├── cache/                       # 缓存目录
├── agents/                      # 自定义 Agents
├── skills/                      # 自定义 Skills
├── commands/                    # 自定义 Commands
├── hooks/                       # Hooks 配置
└── rules/                       # 永久规则

project/.claude/                 # 项目配置目录
├── settings.json                # 项目设置
├── instructions/                # 项目指令
└── context/                     # 项目上下文
```

---

## settings.json 结构

### 最小化配置

```json
{
  "model": "claude-sonnet-4-5-20250929"
}
```

### 推荐配置

```json
{
  // 模型选择
  "model": "claude-sonnet-4-5-20250929",

  // 权限模式
  "permissions": {
    "mode": "default",
    "allowedTools": [
      "Read",
      "Edit",
      "Write",
      "Bash(git *)",
      "Bash(npm test)",
      "Bash(npm run build)"
    ]
  },

  // Agent 配置
  "agent": {
    "temperature": 0.7,
    "maxTurns": 20
  },

  // MCP 服务器
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  },

  // 钩子配置
  "hooks": {
    "PreToolUse": [...],
    "PostToolUse": [...]
  }
}
```

---

## 核心配置选项

### 1. 模型选择

```json
{
  "model": "claude-sonnet-4-5-20250929"
}
```

**可用模型**：

| 模型别名 | 全名 | 特点 | 适用场景 |
|---------|------|------|---------|
| `sonnet` | `claude-sonnet-4-5-20250929` | 平衡性能和速度 | 日常开发 |
| `opus` | `claude-opus-4-20250514` | 最高质量 | 复杂任务 |
| `haiku` | `claude-3-5-haiku-20241022` | 最快响应 | 简单查询 |

**使用建议**：

```bash
# 日常开发使用 Sonnet（默认）
claude "重构这个函数"

# 复杂架构设计使用 Opus
claude --model opus "设计微服务架构"

# 快速查询使用 Haiku
claude --model haiku "这个函数做什么？"
```

### 2. 权限管理

```json
{
  "permissions": {
    "mode": "default",
    "allowDangerouslySkipPermissions": false,
    "allowedTools": [
      "Read",
      "Edit",
      "Write",
      "Glob",
      "Grep"
    ],
    "disallowedTools": [
      "Bash(rm *)",
      "Bash(del *)",
      "Write(node_modules/**)"
    ]
  }
}
```

**权限模式**：

- `default`：默认模式，大多数操作需要确认
- `plan`：计划模式，只显示计划不执行
- `auto`：自动模式，尽可能少提示

**工具权限语法**：

```
完全匹配:
  "Bash"        // 所有 Bash 命令
  "Read"        // 所有读取操作

模式匹配:
  "Bash(git *)"      // 只允许 git 命令
  "Bash(npm test)"  // 只允许测试命令
  "Read(**/*.ts)"    // 只允许读 TypeScript 文件

否定模式:
  "-Bash(rm *)"  // 禁止删除命令
  "-Write(node_modules)"  // 禁止修改依赖
```

### 3. Agent 设置

```json
{
  "agent": {
    "temperature": 0.7,
    "maxTurns": 20,
    "timeoutMs": 300000
  }
}
```

**参数说明**：

- `temperature`：创造性程度（0.0-1.0）
  - `0.0-0.3`：精确，遵循性强
  - `0.4-0.7`：平衡（推荐）
  - `0.8-1.0`：创造性，多样

- `maxTurns`：最大交互轮数
  - 避免无限循环
  - 复杂任务可以设置更高

- `timeoutMs`：超时时间（毫秒）
  - 防止任务卡死

### 4. 会话管理

```json
{
  "session": {
    "sessionId": null,
    "sessionPersistence": true,
    "saveDirectory": "~/.claude/sessions"
  }
}
```

### 5. MCP 服务器配置

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allow"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "your-token-here"
      }
    }
  }
}
```

---

## 项目级配置 vs 用户级配置

### 用户级配置

**位置**: `~/.claude/settings.json`

**用途**: 全局默认设置，影响所有项目

**示例**：

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "default"
  },
  "agent": {
    "temperature": 0.7
  }
}
```

**适用场景**：
- ✅ 个人偏好设置
- ✅ 常用 MCP 服务器
- ✅ 全局 Skills 和 Hooks

### 项目级配置

**位置**: `.claude/settings.json`

**用途**: 项目特定设置，优先级高于用户级配置

**示例**：

```json
{
  "model": "claude-opus-4-20250514",
  "permissions": {
    "allowedTools": [
      "Read",
      "Edit",
      "Write",
      "Bash(npm test)",
      "Bash(npm run dev)"
    ]
  },
  "mcpServers": {
    "project-db": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://localhost/db"]
    }
  }
}
```

**适用场景**：
- ✅ 项目特定模型选择
- ✅ 限制某些工具使用
- ✅ 项目专用 MCP 服务器
- ✅ 团队共享配置

---

## 环境变量配置

### 常用环境变量

```bash
# API 配置
export ANTHROPIC_API_KEY="your-api-key"
export CLAUDE_API_BASE_URL="https://api.anthropic.com"

# 模型选择
export CLAUDE_MODEL="claude-sonnet-4-5-20250929"

# 权限模式
export CLAUDE_PERMISSION_MODE="default"

# 包管理器
export CLAUDE_PACKAGE_MANAGER="pnpm"

# 调试
export CLAUDE_DEBUG="api,mcp"
export CLAUDE_LOG_LEVEL="debug"
```

### 项目特定环境变量

在项目根目录创建 `.env` 文件：

```bash
# .env
CLAUDE_MODEL=claude-opus-4-20250514
CLAUDE_PERMISSION_MODE=plan
CLAUDE_MAX_TURNS=50
```

**⚠️ 注意**: `.env` 文件应该添加到 `.gitignore`，避免泄露敏感信息。

---

## 配置最佳实践

### 1. 分层配置

```
用户级 (.claude/settings.json)
├── 全局模型设置
├── 常用 MCP 服务器
└── 个人偏好

项目级 (.claude/settings.json)
├── 项目模型选择
├── 工具权限限制
└── 项目 MCP 服务器

命令行 (CLI Flags)
├── 临时覆盖
└── 单次设置
```

### 2. 敏感信息管理

```json
// ❌ 不要硬编码敏感信息
{
  "mcpServers": {
    "github": {
      "env": {
        "GITHUB_TOKEN": "ghp_xxxxx"  // 危险！
      }
    }
  }
}

// ✅ 使用环境变量引用
{
  "mcpServers": {
    "github": {
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}"
      }
    }
  }
}
```

### 3. 团队协作配置

**共享配置文件**（提交到 Git）：

```json
// .claude/settings.json (团队配置)
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "default",
    "allowedTools": [
      "Read",
      "Edit",
      "Write",
      "Bash(git status)",
      "Bash(git diff)",
      "Bash(npm test)"
    ]
  },
  "agent": {
    "temperature": 0.7
  }
}
```

**个人配置**（不提交）：

```json
// ~/.claude/settings.json
{
  "mcpServers": {
    "personal-github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}"
      }
    }
  }
}
```

### 4. 不同环境的配置

**开发环境**：

```json
// .claude/settings.development.json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "auto"
  }
}
```

**生产环境**：

```json
// .claude/settings.production.json
{
  "model": "claude-opus-4-20250514",
  "permissions": {
    "mode": "plan",
    "allowedTools": ["Read", "Grep"]
  }
}
```

切换配置：

```bash
# 使用特定配置文件
claude --settings .claude/settings.production.json "检查代码质量"
```

---

## 常见配置场景

### 场景 1: 严格的代码审查配置

```json
{
  "model": "claude-opus-4-20250514",
  "permissions": {
    "mode": "plan",
    "allowedTools": ["Read", "Grep", "Glob"],
    "allowDangerouslySkipPermissions": false
  },
  "agent": {
    "temperature": 0.3,
    "maxTurns": 10
  }
}
```

### 场景 2: 自由的开发配置

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "auto",
    "allowDangerouslySkipPermissions": true
  },
  "agent": {
    "temperature": 0.8,
    "maxTurns": 50
  }
}
```

### 场景 3: TDD 开发配置

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "allowedTools": [
      "Read",
      "Edit",
      "Write",
      "Bash(npm test)",
      "Bash(npm run test:watch)"
    ]
  },
  "hooks": {
    "PostToolUse": [{
      "matcher": "tool == 'Write' && tool_input.file_path matches '\\.test\\.(ts|js)$'",
      "hooks": [{
        "type": "command",
        "command": "npm test --"
      }]
    }]
  }
}
```

### 场景 4: 多语言项目配置

```json
{
  "mcpServers": {
    "python-docs": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_SEARCH_API_KEY": "${BRAVE_API_KEY}"
      }
    },
    "rust-docs": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/rust/docs"]
    }
  }
}
```

---

## 配置验证

### 检查当前配置

```bash
# 查看有效配置
claude --settings

# 查看使用的模型
echo $CLAUDE_MODEL

# 查看配置文件位置
claude --help | grep config
```

### 测试配置

```bash
# 创建测试配置
cat > test-config.json << EOF
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "default"
  }
}
EOF

# 使用测试配置
claude --settings test-config.json "测试配置是否生效"
```

---

## 故障排除

### 问题 1: 配置不生效

**症状**: 修改了 `settings.json` 但没有效果

**解决方案**:

```bash
# 1. 检查配置文件位置
# 用户级：
~/.claude/settings.json

# 项目级：
.claude/settings.json

# 2. 确认 JSON 格式正确
cat settings.json | python -m json.tool

# 3. 重启 Claude Code
# 退出当前会话，重新启动
```

### 问题 2: 权限被拒绝

**症状**: 工具调用被拒绝

**解决方案**:

```json
// 添加工具到允许列表
{
  "permissions": {
    "allowedTools": [
      // 添加你需要的工具
      "Bash(git status)",
      "Bash(npm test)"
    ]
  }
}
```

### 问题 3: MCP 服务器无法连接

**症状**: MCP 服务器连接失败

**解决方案**:

```bash
# 1. 检查 MCP 服务器配置
claude mcp

# 2. 测试 MCP 服务器
npx -y @modelcontextprotocol/server-github

# 3. 检查环境变量
echo $GITHUB_TOKEN
```

---

## 快速配置模板

### 最小化模板

```json
{
  "model": "claude-sonnet-4-5-20250929"
}
```

### 推荐模板

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "default"
  },
  "agent": {
    "temperature": 0.7
  }
}
```

### 完整模板

```json
{
  "model": "claude-sonnet-4-5-20250929",
  "permissions": {
    "mode": "default",
    "allowedTools": ["Read", "Edit", "Write", "Glob", "Grep", "Bash(git *)"]
  },
  "agent": {
    "temperature": 0.7,
    "maxTurns": 20
  },
  "mcpServers": {},
  "hooks": {}
}
```

---

## 总结

### 配置要点

| 方面 | 建议 |
|------|------|
| **模型选择** | Sonnet 日常，Opus 复杂任务 |
| **权限模式** | 默认模式，安全性优先 |
| **工具限制** | 明确允许需要的工具 |
| **分层配置** | 用户级 + 项目级 |
| **敏感信息** | 使用环境变量 |

### 学习检查点

完成本节后，你应该能够：

- ✅ 找到配置文件位置
- ✅ 理解配置优先级
- ✅ 创建用户级和项目级配置
- ✅ 配置权限和工具
- ✅ 排除配置问题

---

## 下一步

现在你已经掌握了配置管理，可以继续学习：

- [CLI 命令详解](/guide/02-core/cli-commands) - 掌握所有命令
- [文件操作](/guide/02-core/file-operations) - 学习工具使用
- [配置示例库](/guide/07-config-library/quick-start) - 获取即用配置

---

**准备好深入核心功能了吗？让我们开始 CLI 命令详解 →**
