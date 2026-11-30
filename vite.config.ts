import { defineConfig, type Connect } from 'vite'

const redirectLegacyHygiene = (base: string): Connect.NextHandleFunction => (request, response, next) => {
  const pathname = 'url' in request && typeof request.url === 'string' ? request.url.split('?')[0] : undefined
  const legacy = base + 'gigiena'
  if (pathname !== legacy && pathname !== legacy + '/' && pathname !== legacy + '/index.html') {
    next()
    return
  }
  response.writeHead(308, { Location: base + '#services' })
  response.end()
}

export default defineConfig(({ mode }) => {
  const base = mode === 'pages' ? '/liniya-dental/' : '/'
  return {
    base,
    plugins: [{
      name: 'legacy-hygiene-redirect',
      configureServer(server) { server.middlewares.use(redirectLegacyHygiene(base)) },
      configurePreviewServer(server) { server.middlewares.use(redirectLegacyHygiene(base)) },
    }],
  }
})
