import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Render the same component tree as the browser. No HTTP server or separate
// hand-maintained copy of member and poster data is needed in production.
const vite = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }
})
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const html = await readFile('dist/index.html', 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error('Missing React root in dist/index.html')
  // Move React's automatic image preloads into the document head.
  const preloads = []
  const markup = renderToString(createElement(App)).replace(/<link rel="preload" as="image"[^>]*>/g, link => {
    preloads.push('  ' + link)
    return ''
  })
  const page = html.replace('</head>', () => preloads.join('\n') + '\n</head>')
    .replace(marker, () => '<div id="root">' + markup + '</div>')
  await writeFile('dist/index.html', page)
} finally {
  await vite.close()
}
