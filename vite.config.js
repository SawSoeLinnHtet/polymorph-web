import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteMetadata } from './scripts/metadata.js'

const { tags, robots, sitemap } = siteMetadata(process.env.SITE_URL)

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'polymorph-metadata',
      transformIndexHtml() {
        return tags.map(tag => ({ ...tag, injectTo: 'head' }))
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
    }
  ],
  base: './'
})
