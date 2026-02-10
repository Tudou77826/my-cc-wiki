---
layout: home

hero:
  name: Claude Code
  text: 中文技术文档
  tagline: 掌握 AI 辅助编程开发
  actions:
    - theme: brand
      text: 开始学习
      link: /guide/01-foundation/introduction
    - theme: alt
      text: 快速参考
      link: /guide/02-core/cli-commands

  image:
    src: /logo.svg
    alt: Claude Code

features:
  - title: 基础入门
    details: 了解 Claude Code 的核心概念，掌握配置管理和基本使用方法
    link: /guide/01-foundation/introduction
    linkText: 查看详情
  - title: 核心功能
    details: 深入学习 CLI 命令、文件操作、Git 集成和代码执行
    link: /guide/02-core/cli-commands
    linkText: 深入了解
  - title: 高级特性
    details: 探索子代理系统、MCP 协议、Agent Skills 等高级功能
    link: /guide/03-advanced/subagents
    linkText: 开始探索
---

## 文档导航

<doc-card-grid>
  <doc-card
    title="产品介绍"
    description="了解 Claude Code 是什么，它能做什么，以及如何开始使用"
    icon="book-open"
    link="/guide/01-foundation/introduction"
  />
  <doc-card
    title="基本概念"
    description="理解 Claude Code 的核心概念和工作原理"
    icon="lightbulb"
    link="/guide/01-foundation/concepts"
  />
  <doc-card
    title="配置管理"
    description="学习如何配置和优化你的 Claude Code 环境"
    icon="adjustments"
    link="/guide/01-foundation/configuration"
  />
  <doc-card
    title="CLI 命令"
    description="掌握命令行界面的所有可用命令和选项"
    icon="terminal"
    link="/guide/02-core/cli-commands"
  />
  <doc-card
    title="文件操作"
    description="学习如何高效地读取、编辑和管理文件"
    icon="document"
    link="/guide/02-core/file-operations"
  />
  <doc-card
    title="Git 集成"
    description="利用 Claude Code 的 Git 功能提升版本控制效率"
    icon="git-branch"
    link="/guide/02-core/git-integration"
  />
  <doc-card
    title="代码执行"
    description="了解如何在 Claude Code 中运行和调试代码"
    icon="code"
    link="/guide/02-core/code-execution"
  />
  <doc-card
    title="会话管理"
    description="管理你的对话历史和项目上下文"
    icon="chat-alt"
    link="/guide/02-core/session-management"
  />
  <doc-card
    title="子代理系统"
    description="探索专门处理不同任务的子代理"
    icon="users"
    link="/guide/03-advanced/subagents"
  />
  <doc-card
    title="MCP 协议"
    description="通过 MCP 协议扩展 Claude Code 的能力"
    icon="plug"
    link="/guide/03-advanced/mcp-protocol"
  />
  <doc-card
    title="Agent Skills"
    description="使用和创建可复用的 AI 技能"
    icon="sparkles"
    link="/guide/03-advanced/agent-skills"
  />
  <doc-card
    title="权限管理"
    description="了解如何控制 Claude Code 的操作权限"
    icon="shield"
    link="/guide/03-advanced/permissions"
  />
</doc-card-grid>

## 快速开始

### 安装

选择你的操作系统运行安装命令：

::: code-group

```bash [macOS / Linux]
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell [Windows PowerShell]
irm https://claude.ai/install.ps1 | iex
```

```bash [Homebrew]
brew install --cask claude-code
```

:::

### 首次使用

安装完成后，在终端中运行：

```bash
claude
```

开始你的第一次对话。

## 本地运行文档

```bash
git clone https://github.com/Tudou77826/my-cc-wiki.git
cd my-cc-wiki
npm install
npm run docs:dev
```

访问 http://localhost:5173 查看文档

::: tip 提示
本文档使用 VitePress 构建，支持全文搜索和深色模式。
:::
