// Mermaid 图表初始化脚本
export default {
  mounted() {
    // 初始化 Mermaid
    if (typeof mermaid !== 'undefined') {
      mermaid.initialize({
        startOnLoad: true,
        theme: 'default',
        securityLevel: 'loose'
      })
    }

    // 查找所有 mermaid 代码块并渲染
    this.renderMermaidCharts()
  },

  methods: {
    renderMermaidCharts() {
      // 等待 DOM 完全加载
      setTimeout(() => {
        const codeBlocks = document.querySelectorAll('pre[data-mermaid]')

        codeBlocks.forEach((block) => {
          const code = block.textContent || block.innerText
          const element = block.parentElement

          // 创建容器
          const container = document.createElement('div')
          container.className = 'mermaid'
          container.textContent = code

          // 替换原代码块
          element.replaceChild(container, block)
        })

        // 重新初始化 mermaid
        if (typeof mermaid !== 'undefined') {
          mermaid.init(undefined, '.mermaid')
        }
      }, 100)
    }
  }
}
