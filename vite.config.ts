import { defineConfig, loadEnv } from 'vite'
import { mediumFeed } from './api/articles'
import videos from './api/videos'
import { descriptions, mediumUsername, profile } from './src/description'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const basePath = env.VITE_DEPLOY_BASE?.trim().replace(/^\/+|\/+$/g, '')
  const base = basePath ? `/${basePath}/` : '/'
  const articles = mediumFeed(env.MEDIUM_USERNAME?.trim() || mediumUsername)
  return {
    base,
    plugins: [{
      name: 'portfolio-feeds',
      transformIndexHtml() {
        return [
          { tag: 'meta', attrs: { name: 'description', content: descriptions.site }, injectTo: 'head' },
          { tag: 'title', children: `${profile.name} · Portfolio`, injectTo: 'head' },
          ...(profile.portrait ? [{ tag: 'link', attrs: { rel: 'icon', href: profile.portrait.replace(/^\/(?!\/)/, base) }, injectTo: 'head' as const }] : []),
        ]
      },
      configureServer(server) {
        server.middlewares.use('/api/articles', articles)
        server.middlewares.use('/api/videos', videos)
      },
      configurePreviewServer(server) {
        server.middlewares.use('/api/articles', articles)
        server.middlewares.use('/api/videos', videos)
      },
    }],
  }
})
