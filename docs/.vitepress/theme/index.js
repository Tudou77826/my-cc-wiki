// 主题自定义入口
import DefaultTheme from 'vitepress/theme'
import './styles/main.css'
import DocCardGrid from './components/DocCardGrid.vue'
import DocCard from './components/DocCard.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DocCardGrid', DocCardGrid)
    app.component('DocCard', DocCard)

    // 在应用挂载后注入 mermaid 脚本
    if (typeof window !== 'undefined') {
      // 动态加载 mermaid 渲染脚本
      const script = document.createElement('script')
      script.textContent = `
        (function initMermaid() {
          function checkMermaid() {
            if (typeof window.mermaid === 'undefined') {
              setTimeout(checkMermaid, 100)
              return
            }

            window.mermaid.initialize({
              startOnLoad: false,
              theme: 'default',
              securityLevel: 'loose',
              logLevel: 'error'
            })

            renderAllMermaidCodeBlocks()

            // 监听 DOM 变化
            const observer = new MutationObserver(() => {
              renderAllMermaidCodeBlocks()
            })

            observer.observe(document.body, {
              childList: true,
              subtree: true
            })
          }

          function renderAllMermaidCodeBlocks() {
            const codeBlocks = document.querySelectorAll('pre > code[class*="language-mermaid"]')

            codeBlocks.forEach((codeBlock) => {
              const pre = codeBlock.parentElement
              if (!pre || pre.dataset.mermaidRendered) return

              const code = codeBlock.textContent || codeBlock.innerText

              const mermaidDiv = document.createElement('div')
              mermaidDiv.className = 'mermaid'
              mermaidDiv.textContent = code.trim()

              pre.replaceWith(mermaidDiv)
              pre.dataset.mermaidRendered = 'true'
            })

            const mermaidDivs = document.querySelectorAll('.mermaid:not(.mermaid-rendered)')
            mermaidDivs.forEach((div) => {
              window.mermaid.init(undefined, div).catch((error) => {
                console.error('Mermaid rendering error:', error)
                div.textContent = '图表渲染失败: ' + error.message
                div.style.color = 'red'
              })
              div.classList.add('mermaid-rendered')
            })
          }

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', checkMermaid)
          } else {
            checkMermaid()
          }
        })()
      `
      document.head.appendChild(script)
    }
  }
}
