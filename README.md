# Claude Code 中文文档

> Anthropic Claude Code 完整中文指南 - 从入门到精通

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![VitePress](https://img.shields.io/badge/VitePress-1.5-646CFF?logo=vitepress)](https://vitepress.dev/)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-2.1.0+-3c8772?logo=anthropic)](https://code.claude.com/)

## 📖 项目简介

这是 **Claude Code** 的完整中文文档项目，旨在为中文开发者提供系统化、高质量的学习资源和配置示例。

### 什么是 Claude Code？

Claude Code 是 Anthropic 推出的 AI 驱动的编程助手，它：
- 🧠 **理解整个代码库**：不只是单文件，而是项目级的上下文理解
- 🛠️ **直接采取行动**：编辑文件、运行命令、创建 commits
- 🤖 **Agent 系统**：专门的子代理处理不同任务
- 🔌 **MCP 协议**：集成 300+ 外部服务

### 为什么选择这个文档？

- ✅ **系统化知识体系**：9 大模块，从入门到精通
- ✅ **丰富配置示例**：15+ Agents、20+ Skills、10+ Hooks
- ✅ **深入原理讲解**：不仅怎么做，更解释为什么
- ✅ **本土化内容**：中文语境的最佳实践
- ✅ **社区驱动**：开放贡献，持续进化

## 🚀 快速开始

### 安装 Claude Code

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash

# Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex

# Homebrew
brew install --cask claude-code
```

### 查看文档

访问在线文档：[https://claude-code-docs.example.com](https://claude-code-docs.example.com)

或本地运行：

```bash
# 克隆仓库
git clone https://github.com/your-username/claude-code-docs.git
cd claude-code-docs

# 安装依赖
npm install

# 启动开发服务器
npm run docs:dev
```

访问 http://localhost:5173

## 📚 内容模块

| 模块 | 描述 | 状态 |
|------|------|------|
| **01-基础入门** | 产品介绍、快速开始、基本概念、配置管理 | 🚧 进行中 |
| **02-核心功能** | CLI 命令、文件操作、Git 集成、代码执行 | ⏳ 计划中 |
| **03-高级特性** | Agent 系统、MCP 协议、Subagents、权限管理 | ⏳ 计划中 |
| **04-平台集成** | IDE、桌面/Web、CI/CD 集成 | ⏳ 计划中 |
| **05-实战教程** | 场景化教程、最佳实践、案例研究 | ⏳ 计划中 |
| **06-参考资源** | API 参考、配置参考、故障排除、FAQ | ⏳ 计划中 |
| **07-配置示例库** | Agent/Skill/Hook/Rule 模板 | ⏳ 计划中 |
| **08-生态系统工具** | Skill Creator、Continuous Learning、Verification | ⏳ 计划中 |
| **09-社区贡献** | 贡献指南、配置分享、精选内容 | ⏳ 计划中 |

## 🛠️ 技术栈

- **文档框架**: [VitePress](https://vitepress.dev/) 1.5
- **语言**: TypeScript
- **包管理器**: pnpm
- **部署**: Vercel / Netlify / Cloudflare Pages

## 📦 项目结构

```
claude-code-docs/
├── docs/                          # 文档内容
│   ├── .vitepress/               # VitePress 配置
│   │   ├── config.ts             # 站点配置
│   │   └── theme/                # 自定义主题
│   ├── guide/                    # 指南文档
│   │   ├── 01-foundation/        # 基础入门
│   │   ├── 02-core/              # 核心功能
│   │   ├── 03-advanced/          # 高级特性
│   │   ├── 04-platforms/         # 平台集成
│   │   ├── 05-tutorials/         # 实战教程
│   │   ├── 06-reference/         # 参考资源
│   │   ├── 07-config-library/    # 配置示例库
│   │   ├── 08-ecosystem/         # 生态系统工具
│   │   └── 09-community/         # 社区贡献
│   ├── public/                   # 静态资源
│   └── index.md                  # 首页
├── templates/                     # 文档模板
├── scripts/                       # 工具脚本
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 🤝 参与贡献

我们欢迎所有形式的贡献！

### 贡献方式

- 📝 **改进文档**：修正错误、补充内容、优化表达
- 🛠️ **分享配置**：贡献你的 Agent、Skill、Hook、Rule 配置
- 💡 **提出建议**：功能请求、改进建议
- 🐛 **报告问题**：Bug 报告、文档错误
- 🌟 **推广项目**：分享给更多开发者

### 贡献指南

请阅读 [贡献指南](./guide/09-community/contributing) 了解详情。

### 开发流程

```bash
# 1. Fork 并克隆仓库
git clone https://github.com/your-username/claude-code-docs.git

# 2. 安装依赖
pnpm install

# 3. 创建分支
git checkout -b feature/your-feature

# 4. 启动开发服务器
pnpm run docs:dev

# 5. 提交变更
git commit -m "docs: 添加新功能说明"

# 6. 推送分支
git push origin feature/your-feature

# 7. 创建 Pull Request
```

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。

## 🙏 致谢

- [Anthropic](https://www.anthropic.com/) - Claude Code
- [everything-claude-code](https://github.com/affaan-m/everything-claude-code) - 配置灵感来源
- [VitePress](https://vitepress.dev/) - 文档框架
- 所有贡献者

## 📞 联系我们

- 📧 Email: [your-email@example.com](mailto:your-email@example.com)
- 💬 Discord: [加入社区](https://discord.gg/your-server)
- 🐦 Twitter: [@your-twitter](https://twitter.com/your-twitter)
- 💻 GitHub: [Issues](https://github.com/your-username/claude-code-docs/issues)

## 🌟 Star History

如果这个项目对你有帮助，请给我们一个 ⭐ Star！

[![Star History Chart](https://api.star-history.com/svg?repos=your-username/claude-code-docs&type=Date)](https://star-history.com/#your-username/claude-code-docs&Date)

---

**开始探索 Claude Code 中文文档 →** [在线文档](https://claude-code-docs.example.com)

Made with ❤️ by Claude Code 中文文档社区
