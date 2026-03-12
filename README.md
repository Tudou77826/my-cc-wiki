# Claude Code 中文文档

> Anthropic Claude Code 的中文技术文档

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![VitePress](https://img.shields.io/badge/VitePress-1.5-646CFF?logo=vitepress)](https://vitepress.dev/)


## 在线部署
https://my-cc-wiki.vercel.app/


## 简介

这是 Claude Code 的中文技术文档项目，记录使用 Claude Code 进行开发的相关知识。

### 什么是 Claude Code？

Claude Code 是 Anthropic 推出的 CLI 工具，可以在终端中与 Claude 对话来操作代码库。

## 本地运行

```bash
# 克隆仓库
git clone https://github.com/Tudou77826/my-cc-wiki.git
cd my-cc-wiki

# 安装依赖
npm install

# 启动开发服务器
npm run docs:dev
```

访问 http://localhost:5173

## 文档内容

| 模块 | 内容 |
|------|------|
| **基础入门** | 产品介绍、基本概念、配置管理 |
| **核心功能** | CLI 命令、文件操作、Git 集成、代码执行、会话管理 |
| **高级特性** | 子代理、CLAUDE.md、MCP 协议、Agent Skills、权限管理 |

## 技术栈

- **文档框架**: [VitePress](https://vitepress.dev/) 1.5
- **语言**: TypeScript

## 项目结构

```
my-cc-wiki/
├── docs/                      # 文档内容
│   ├── .vitepress/           # VitePress 配置
│   └── guide/                # 指南文档
│       ├── 01-foundation/    # 基础入门
│       ├── 02-core/          # 核心功能
│       └── 03-advanced/      # 高级特性
├── LICENSE
├── package.json
└── README.md
```

## 许可证

[MIT License](LICENSE)
