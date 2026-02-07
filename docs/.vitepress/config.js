import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/runtime-api
export default defineConfig({
  title: 'Claude Code 中文文档',
  description: 'Anthropic Claude Code 完整中文指南 - 从入门到精通',
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:title', content: 'Claude Code 中文文档' }],
    ['meta', { property: 'og:description', content: 'Anthropic Claude Code 完整中文指南' }],
    ['meta', { property: 'og:image', content: '/og-image.png' }],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js' }]
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: nav(),

    sidebar: {
      '/guide/': sidebarGuide()
    },

    editLink: {
      pattern: 'https://github.com/your-username/claude-code-docs/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'full',
        timeStyle: 'short'
      }
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-username/claude-code-docs' }
    ],

    footer: {
      message: '基于 MIT 许可发布',
      copyright: '© 2025 Claude Code 中文文档社区'
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    }
  },

  markdown: {
    lineNumbers: true
  }
})

function nav() {
  return [
    { text: '指南', link: '/guide/01-foundation/introduction' },
    { text: '配置示例', link: '/guide/07-config-library/quick-start' },
    { text: '生态工具', link: '/guide/08-ecosystem/skill-creator' },
    {
      text: '资源',
      items: [
        { text: 'FAQ', link: '/guide/06-reference/faq' },
        { text: '更新日志', link: '/guide/06-reference/changelog' },
        { text: '贡献指南', link: '/guide/09-community/contributing' }
      ]
    }
  ]
}

function sidebarGuide() {
  return [
    {
      text: '基础入门',
      collapsed: false,
      items: [
        { text: '产品介绍', link: '/guide/01-foundation/introduction' },
        { text: '快速开始', link: '/guide/01-foundation/quickstart' },
        { text: '基本概念', link: '/guide/01-foundation/concepts' },
        { text: '配置管理', link: '/guide/01-foundation/configuration' }
      ]
    },
    {
      text: '核心功能',
      collapsed: true,
      items: [
        { text: 'CLI 命令详解', link: '/guide/02-core/cli-commands' },
        { text: '文件操作', link: '/guide/02-core/file-operations' },
        { text: 'Git 集成', link: '/guide/02-core/git-integration' },
        { text: '代码执行', link: '/guide/02-core/code-execution' },
        { text: '会话管理', link: '/guide/02-core/session-management' }
      ]
    },
    {
      text: '高级特性',
      collapsed: true,
      items: [
        { text: 'Agent 技能系统', link: '/guide/03-advanced/agent-skills' },
        { text: 'MCP 协议集成', link: '/guide/03-advanced/mcp-protocol' },
        { text: 'Subagents 子代理', link: '/guide/03-advanced/subagents' },
        { text: '自定义系统提示', link: '/guide/03-advanced/custom-prompts' },
        { text: '权限管理', link: '/guide/03-advanced/permissions' }
      ]
    },
    {
      text: '平台集成',
      collapsed: true,
      items: [
        { text: 'IDE 集成', link: '/guide/04-platforms/ide-integration' },
        { text: '桌面与 Web 应用', link: '/guide/04-platforms/desktop-web' },
        { text: 'CI/CD 集成', link: '/guide/04-platforms/ci-cd' },
        { text: '第三方集成', link: '/guide/04-platforms/third-party' }
      ]
    },
    {
      text: '实战教程',
      collapsed: true,
      items: [
        { text: '场景化教程', link: '/guide/05-tutorials/scenario-tutorials' },
        { text: '最佳实践', link: '/guide/05-tutorials/best-practices' },
        { text: '案例研究', link: '/guide/05-tutorials/case-studies' }
      ]
    },
    {
      text: '配置示例库',
      collapsed: true,
      items: [
        { text: 'Quick Start 配置', link: '/guide/07-config-library/quick-start' },
        { text: 'Agent 模板', link: '/guide/07-config-library/agent-templates' },
        { text: 'Skill 模板', link: '/guide/07-config-library/skill-templates' },
        { text: 'Hook 模式', link: '/guide/07-config-library/hook-patterns' },
        { text: 'Rule 集合', link: '/guide/07-config-library/rule-collections' },
        { text: 'MCP 集成', link: '/guide/07-config-library/mcp-integrations' }
      ]
    },
    {
      text: '生态系统工具',
      collapsed: true,
      items: [
        { text: 'Skill Creator', link: '/guide/08-ecosystem/skill-creator' },
        { text: 'Continuous Learning v2', link: '/guide/08-ecosystem/continuous-learning' },
        { text: 'Verification Loops', link: '/guide/08-ecosystem/verification-loops' },
        { text: 'Multi-Agent 编排', link: '/guide/08-ecosystem/multi-agent' },
        { text: 'Package Manager', link: '/guide/08-ecosystem/package-manager' }
      ]
    },
    {
      text: '参考资源',
      collapsed: true,
      items: [
        { text: 'API 参考', link: '/guide/06-reference/api' },
        { text: '配置参考', link: '/guide/06-reference/configuration' },
        { text: '故障排除', link: '/guide/06-reference/troubleshooting' },
        { text: 'FAQ', link: '/guide/06-reference/faq' },
        { text: '术语表', link: '/guide/06-reference/glossary' }
      ]
    },
    {
      text: '社区贡献',
      collapsed: true,
      items: [
        { text: '贡献指南', link: '/guide/09-community/contributing' },
        { text: '配置分享', link: '/guide/09-community/sharing' },
        { text: '精选配置', link: '/guide/09-community/featured' }
      ]
    }
  ]
}
