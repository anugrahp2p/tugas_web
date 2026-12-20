import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

function inlineEntryAssetsPlugin() {
  return {
    name: 'inline-entry-assets',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html']
      if (!htmlAsset || htmlAsset.type !== 'asset') return

      let html = String(htmlAsset.source)

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'asset' && fileName.endsWith('.css')) {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          const linkPattern = new RegExp(`<link[^>]+href="[^"]*${escaped}"[^>]*>`)
          if (linkPattern.test(html)) {
            html = html.replace(
              linkPattern,
              () => `<style>${String(chunk.source)}</style>`,
            )
            delete bundle[fileName]
          }
        }
      }

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'chunk' && chunk.isEntry) {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          const scriptPattern = new RegExp(
            `<script[^>]+src="[^"]*${escaped}"[^>]*></script>`,
          )
          if (scriptPattern.test(html)) {
            const safeCode = chunk.code
              .replace(/import\((['"`])\.\/([^'"`]+)\1\)/g, 'import($1/assets/$2$1)')
              .replace(/<\/script>/gi, '<\\/script>')
            html = html.replace(
              scriptPattern,
              () => `<script type="module">${safeCode}</script>`,
            )
            delete bundle[fileName]
          }
        }
      }

      htmlAsset.source = html
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineEntryAssetsPlugin()],
})
