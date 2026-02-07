// Mermaid 渲染脚本
// 这个脚本会自动查找并渲染所有 mermaid 代码块

(function initMermaid() {
  // 等待 mermaid 库加载
  function checkMermaid() {
    if (typeof window.mermaid === 'undefined') {
      setTimeout(checkMermaid, 100)
      return
    }

    // 初始化 mermaid
    window.mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      logLevel: 'error'
    })

    // 渲染所有 mermaid 代码块
    renderAllMermaidCodeBlocks()
  }

  function renderAllMermaidCodeBlocks() {
    // 查找所有标记为 mermaid 的代码块
    const codeBlocks = document.querySelectorAll('pre > code[class*="language-mermaid"]')
    const fenceBlocks = document.querySelectorAll('pre[data-mermaid]')

    // 处理标准 markdown 代码块
    codeBlocks.forEach((codeBlock) => {
      const pre = codeBlock.parentElement
      const code = codeBlock.textContent || codeBlock.innerText

      // 创建 mermaid 容器
      const mermaidDiv = document.createElement('div')
      mermaidDiv.className = 'mermaid'
      mermaidDiv.textContent = code.trim()

      // 替换整个 pre 元素
      pre.replaceWith(mermaidDiv)
    })

    // 处理使用 data-mermaid 属性的代码块
    fenceBlocks.forEach((pre) => {
      const code = pre.textContent || pre.innerText

      const mermaidDiv = document.createElement('div')
      mermaidDiv.className = 'mermaid'
      mermaidDiv.textContent = code.trim()

      pre.replaceWith(mermaidDiv)
    })

    // 现在渲染所有的 mermaid 容器
    if (window.mermaid) {
      window.mermaid.init(undefined, '.mermaid').catch((error) => {
        console.error('Mermaid rendering error:', error)
      })
    }
  }

  // 页面加载完成后启动
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkMermaid)
  } else {
    checkMermaid()
  }

  // 监听页面变化（VitePress SPA 导航）
  window.addEventListener('vue:router:after', () => {
    setTimeout(renderAllMermaidCodeBlocks, 500)
  })
})()
