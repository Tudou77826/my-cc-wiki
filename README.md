# Claude Code 中文文档

> Anthropic Claude Code 完整中文指南 - 从入门到精通

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![VitePress](https://img.shields.io/badge/VitePress-1.5-646CFF?logo=vitepress)](https://vitepress.dev/)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-2.1.0+-3c8772?logo=anthropic)](https://code.claude.com/)

## 项目简介

这是 **Claude Code** 的完整中文文档项目，旨在为中文开发者提供系统化、高质量的学习资源和配置示例。

### 什么是 Claude Code？

Claude Code 是 Anthropic 推出的 AI 驱动的编程助手，它：

- 🧠 **理解整个代码库**：不只是单文件，而是项目级的上下文理解
- 🛠️ **直接采取行动**：编辑文件、运行命令、创建 commits
- 🤖 **Agent 系统**：专门的子代理处理不同任务
- 🔌 **MCP 协议**：集成 300+ 外部服务

### 为什么选择这个文档？

- ✅ **系统化知识体系**：从入门到精通的完整学习路径
- ✅ **丰富配置示例**：15+ Agents、20+ Skills、10+ Hooks
- ✅ **深入原理讲解**：不仅怎么做，更解释为什么
- ✅ **本土化内容**：中文语境的最佳实践

## 快速开始

### 安装 Claude Code

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash

# Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex

# Homebrew
brew install --cask claude-code
```

### 本地运行文档

```bash
# 克隆仓库
git clone https://github.com/Tudou77826/claude-code-docs.git
cd claude-code-docs

# 安装依赖
npm install

# 启动开发服务器
npm run docs:dev
```

访问 http://localhost:5173 查看文档

## 内容模块

| 模块 | 描述 | 状态 |
|------|------|------|
| **01-基础入门** | 产品介绍、快速开始、基本概念、配置管理 | ✅ 已完成 |
| **02-核心功能** | CLI 命令、文件操作、Git 集成、代码执行 | ✅ 已完成 |
| **03-高级特性** | Agent 系统、MCP 协议、Subagents、权限管理 | 🚧 进行中 |
| **04-平台集成** | IDE、桌面/Web、CI/CD 集成 | ⏳ 计划中 |
| **05-实战教程** | 场景化教程、最佳实践、案例研究 | ⏳ 计划中 |
| **06-参考资源** | API 参考、配置参考、故障排除、FAQ | ⏳ 计划中 |
| **07-配置示例库** | Agent/Skill/Hook/Rule 模板 | ⏳ 计划中 |
| **08-生态系统工具** | Skill Creator、Continuous Learning、Verification | ⏳ 计划中 |

## 技术栈

- **文档框架**: [VitePress](https://vitepress.dev/) 1.5
- **语言**: TypeScript
- **包管理器**: npm
- **图表**: Mermaid

## 项目结构

```
claude-code-docs/
├── docs/                      # 文档内容
│   ├── .vitepress/           # VitePress 配置
│   │   ├── config.js         # 站点配置
│   │   └── theme/            # 自定义主题
│   ├── guide/                # 指南文档
│   │   ├── 01-foundation/    # 基础入门
│   │   ├── 02-core/          # 核心功能
│   │   ├── 03-advanced/      # 高级特性
│   │   ├── 04-platforms/     # 平台集成
│   │   ├── 05-tutorials/     # 实战教程
│   │   ├── 06-reference/     # 参考资源
│   │   ├── 07-config-library/# 配置示例库
│   │   └── 08-ecosystem/     # 生态系统工具
│   └── index.md              # 首页
├── LICENSE                   # MIT 许可证
├── package.json              # 项目配置
├── tsconfig.json             # TypeScript 配置
└── README.md                 # 项目说明
```

## 许可证

本项目基于 [MIT License](LICENSE) 开源。

## 致谢

- [Anthropic](https://www.anthropic.com/) - Claude Code
- [VitePress](https://vitepress.dev/) - 文档框架
