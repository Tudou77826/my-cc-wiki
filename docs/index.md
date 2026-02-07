---
layout: home

hero:
  name: Claude Code 中文文档
  text: Anthropic Claude Code 完整指南
  tagline: 从入门到精通，掌握 AI 辅助编程的未来
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/01-foundation/quickstart
    - theme: alt
      text: 查看配置示例
      link: /guide/07-config-library/quick-start

  image:
    src: /hero-image.png
    alt: Claude Code

features:
  - icon: 📚
    title: 系统化知识体系
    details: 9 大模块，从基础到高级，完整覆盖 Claude Code 的方方面面
  - icon: 🛠️
    title: 丰富的配置示例
    details: 15+ Agents、20+ Skills、10+ Hooks、完整 Rules 集合，即用即取
  - icon: 🚀
    title: 生态系统工具
    details: Skill Creator、Continuous Learning、Verification Loops 等高级工具详解
  - icon: 💡
    title: 实战案例驱动
    details: 基于 everything-claude-code (41K+ stars) 的真实实战经验
  - icon: 🌏
    title: 完整中文支持
    details: 专为中文用户优化，本土化最佳实践和案例
  - icon: 🤝
    title: 社区驱动
    details: 开放贡献，配置共享，持续进化的知识库
---

## 📖 什么是 Claude Code？

Claude Code 是 Anthropic 推出的**AI 驱动的编程助手**，它不仅是一个聊天机器人，更是一个：

- **智能代码理解者**：理解整个代码库的上下文和结构
- **主动行动者**：可以直接编辑文件、运行命令、创建 commits
- **多平台工具**：在终端、IDE、浏览器、桌面应用中无处不在
- **可扩展平台**：通过 MCP 协议集成数百种外部工具

## 🎯 为什么选择这个文档？

### 与其他资源的区别

| 资源 | 定位 | 优势 |
|------|------|------|
| **官方文档** | 权威参考 | 最准确、最及时 |
| **everything-claude-code** | 配置集合 | 实战配置、即用即取 |
| **我们的文档站** | 系统化教程 | **中文解释 + 原理讲解 + 配置文档化** |

### 我们提供

- ✅ **系统化的知识体系**：从入门到精通的完整学习路径
- ✅ **丰富的配置示例**：基于实战验证的 Agent、Skill、Hook、Rule 模板
- ✅ **深入的原理讲解**：不仅告诉你"怎么做"，更解释"为什么"
- ✅ **本土化的内容**：中文语境的最佳实践和案例
- ✅ **活跃的社区**：配置分享、经验交流、共同成长

## 🗺️ 学习路径

### 入门路径（1-2周）

```mermaid
graph LR
A[产品介绍] --> B[快速开始]
B --> C[基本概念]
C --> D[配置管理]
D --> E[CLI 命令详解]
E --> F[文件操作]
```

### 进阶路径（3-4周）

```mermaid
graph LR
A[高级特性] --> B[Agent 技能系统]
B --> C[MCP 协议]
C --> D[生态系统工具]
D --> E[实战教程]
```

### 配置实践路径（随时可开始）

```mermaid
graph LR
A[Quick Start 配置] --> B[Agent 模板]
B --> C[Skill 模板]
C --> D[Hook 模式]
D --> E[定制优化]
```

## 📦 内容模块

### 基础模块
- **01-基础入门**：产品介绍、快速开始、基本概念、配置管理
- **02-核心功能**：CLI 命令、文件操作、Git 集成、代码执行、会话管理
- **03-高级特性**：Agent 系统、MCP 协议、Subagents、系统提示、权限管理
- **04-平台集成**：IDE、桌面/Web、CI/CD、第三方集成

### 实战模块
- **05-实战教程**：场景化教程、最佳实践、案例研究
- **07-配置示例库**：即用型配置模板

### 生态模块
- **08-生态系统工具**：Skill Creator、Continuous Learning、Verification 等

### 参考模块
- **06-参考资源**：API、配置、故障排除、FAQ

### 社区模块
- **09-社区贡献**：贡献指南、配置分享、精选内容

## 🚀 快速开始

### 30 秒安装

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash

# Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex

# 或使用 Homebrew
brew install --cask claude-code
```

### 第一次使用

```bash
# 启动 Claude Code
claude

# 输入你的第一个问题
> 帮我理解这个项目的结构
```

## 🤝 参与贡献

我们欢迎所有形式的贡献！

- 📝 改进文档
- 🛠️ 分享配置
- 💡 提供建议
- 🐛 报告问题
- 🌟 推广项目

查看 [贡献指南](/guide/09-community/contributing) 了解更多。

## 📄 许可证

本项目基于 MIT 许可证开源。

---

**开始你的 Claude Code 之旅 →**
