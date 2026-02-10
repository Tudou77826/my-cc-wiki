---
title: CLAUDE.md
description: 使用 CLAUDE.md 文件为项目提供上下文信息
---

# CLAUDE.md

CLAUDE.md 是项目的上下文文件，告诉 Claude Code 这个项目的技术栈、代码规范和常用命令，避免每次都重复解释。

---

## 快速开始

### 自动生成

```bash
cd your-project
claude
User> /init
```

Claude Code 会分析项目并生成 CLAUDE.md。

### 手动创建

在项目根目录创建 `CLAUDE.md`：

```markdown
# 项目上下文

## 项目简介
FastAPI REST API，提供用户认证功能。

## 技术栈
- 后端：FastAPI + SQLAlchemy
- 数据库：PostgreSQL
- 测试：pytest

## 目录结构
- `app/models/` - 数据库模型
- `app/api/` - API 路由
- `app/core/` - 配置和工具

## 代码规范
- 所有函数必须有类型提示
- 遵循 PEP 8，行宽 100 字符

## 常用命令
uvicorn app.main:app --reload  # 开发服务器
pytest tests/ -v               # 运行测试

## 注意事项
- 所有路由使用 `/api/v1` 前缀
- JWT token 24 小时过期
```

---

## 文件位置

### 项目级（团队共享）

```
my-project/
├── CLAUDE.md          # 推荐：根目录
├── .claude/
│   ├── CLAUDE.md      # 或放这里
│   └── rules/         # 模块化规则
│       ├── testing.md
│       └── api.md
```

- 提交到 git
- 团队所有成员使用

### 个人全局

```
~/.claude/CLAUDE.md
```

- 适用于所有项目
- 个人通用规范

### 个人项目级覆盖

```
CLAUDE.local.md
```

- 自动 gitignore
- 个人偏好配置
- **优先级最高**

### 企业级（Managed）

```
macOS:  /Library/Application Support/ClaudeCode/CLAUDE.md
Linux:  /etc/claude-code/CLAUDE.md
Windows: C:\Program Files\ClaudeCode\CLAUDE.md
```

- IT 部署
- 全组织共享
- 不可覆盖

---

## 优先级规则

### 从高到低

1. **CLAUDE.local.md**（个人项目级覆盖）
2. **CLAUDE.md 或 .claude/CLAUDE.md**（团队共享）
3. **~/.claude/CLAUDE.md**（个人全局）
4. **Managed policy**（企业级）

### 多层目录的处理

**父目录的 CLAUDE.md**：启动时自动加载

**子目录的 CLAUDE.md**：按需加载（只有读取该目录文件时才加载）

**示例**：

```
company-monorepo/
├── CLAUDE.md          # 全公司规范（自动加载）
├── backend/
│   ├── CLAUDE.md      # 后端特定（自动加载）
│   └── api/
│       └── CLAUDE.md  # API 模块特定（读取 api/ 文件时才加载）
```

**优先级**：子目录（更具体）> 父目录（更宽泛）

---

## 模块化规则

`.claude/rules/` 目录可以组织多个规则文件：

```
your-project/
├── .claude/
│   └── rules/
│       ├── code-style.md   # 代码风格
│       ├── testing.md      # 测试规范
│       └── security.md     # 安全要求
```

所有 `.md` 文件自动加载，优先级与 `.claude/CLAUDE.md` 相同。

### 路径特定规则

使用 YAML frontmatter 限定规则到特定文件：

```markdown
---
paths:
  - "src/api/**/*.ts"
---

# API 开发规则

- 所有 API 端点必须包含输入验证
- 使用标准错误响应格式
```

**支持的 glob 模式**：
- `**/*.ts` - 所有 TypeScript 文件
- `src/**/*` - src/ 下所有文件
- `src/components/*.tsx` - 特定目录的组件
- `src/**/*.{ts,tsx}` - 多种扩展名

---

## 最佳实践

### 1. 保持简洁

CLAUDE.md 会加入每次对话的上下文，太长会浪费 token。

**❌ 不好的做法**：
```markdown
## React 详细教程
React 是由 Facebook 开发的 JavaScript 库...
[200 字冗长解释]
```

**✅ 好的做法**：
```markdown
## 技术栈
React 18 + TypeScript + Tailwind CSS
```

### 2. 记录真实需求

只记录你实际需要重复说明的内容，不要写理论最佳实践。

**❌ 不好的做法**：
```markdown
## 代码规范
- 遵循 SOLID 原则
- 使用设计模式
- 编写可测试的代码
```

**✅ 好的做法**：
```markdown
## 注意事项
- 用户服务调用要通过 UserService（不要直接 import）
- 所有日志使用 `logger` 模块（不要用 console.log）
- 价格计算用整数（避免浮点误差）
```

### 3. 使用模块化规则

大型项目可以用 `.claude/rules/` 拆分规则：

```
.claude/rules/
├── frontend/
│   ├── react.md
│   └── styles.md
├── backend/
│   ├── api.md
│   └── database.md
```

### 4. 团队协作

将 CLAUDE.md 提交到版本控制：

```bash
git add CLAUDE.md
git commit -m "docs: add project context"
```

定期审查和更新。

---

## 常见问题

### Q: CLAUDE.md 太长怎么办？

拆分并引用其他文档：

```markdown
详细文档：
- [架构说明](./docs/architecture.md)
- API 规范：[docs/api.md](./docs/api.md)
```

或使用 `.claude/rules/` 模块化。

### Q: 敏感信息怎么办？

不要在 CLAUDE.md 中包含 API keys、密码、数据库连接字符串。

使用 `CLAUDE.local.md` 存储个人配置（自动 gitignore）。

### Q: Monorepo 怎么处理？

```
monorepo/
├── CLAUDE.md          # 通用规范
├── backend/
│   └── CLAUDE.md      # 后端特定
└── frontend/
    └── CLAUDE.md      # 前端特定
```

子目录（更具体）的规则优先于父目录。

---

## 总结

### 核心要点

- ✅ 使用 `/init` 自动生成
- ✅ 保持简洁，只记录需要重复说明的内容
- ✅ 提供具体示例，不要泛泛而谈
- ✅ 提交到 git，团队共享
- ✅ 使用 `.claude/rules/` 模块化大型项目

### 优先级

```
CLAUDE.local.md > CLAUDE.md > ~/.claude/CLAUDE.md > Managed
```

子目录 > 父目录（更具体 > 更宽泛）

---

**下一步：[MCP 协议集成](/guide/03-advanced/mcp-protocol)**

**Sources:**
- [Manage Claude's memory - Claude Code Official Documentation](https://code.claude.com/docs/en/memory)
- [Claude Code settings - Claude Code Official Documentation](https://code.claude.com/docs/en/settings)
