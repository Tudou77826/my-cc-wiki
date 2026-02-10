---
layout: home

hero:
  name: Claude Code 中文文档
  text: Anthropic Claude Code 的中文技术文档
  tagline: 记录 Claude Code 开发使用相关知识
  actions:
    - theme: brand
      text: 开始阅读
      link: /guide/01-foundation/introduction
    - theme: alt
      text: 查看文档
      link: /guide/01-foundation/introduction

features:
  - icon: 📚
    title: 基础入门
    details: 产品介绍、基本概念、配置管理
  - icon: 🛠️
    title: 核心功能
    details: CLI 命令、文件操作、Git 集成、代码执行
  - icon: 🚀
    title: 高级特性
    details: 子代理、CLAUDE.md、MCP 协议、Agent Skills
---

## 文档内容

### 基础入门

- 产品介绍
- 基本概念
- 配置管理

### 核心功能

- CLI 命令详解
- 文件操作
- Git 集成
- 代码执行
- 会话管理

### 高级特性

- 子代理系统
- CLAUDE.md 自定义提示
- MCP 协议集成
- Agent Skills
- 权限管理

## 安装 Claude Code

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash

# Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex

# Homebrew
brew install --cask claude-code
```

## 本地运行文档

```bash
git clone https://github.com/Tudou77826/my-cc-wiki.git
cd my-cc-wiki
npm install
npm run docs:dev
```

访问 http://localhost:5173

## 许可证

MIT License
