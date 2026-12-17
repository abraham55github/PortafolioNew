import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router-dom/server'
import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import createEmotionServer from '@emotion/server/create-instance'
import { CssBaseline, ThemeProvider } from '@mui/material'

import Layout from './layouts/Layout'
import Inicio from './views/Inicio'
import theme, { EMOTION_CACHE_KEY } from './theme.js'

// Mirrors src/router.jsx (single route) for build-time prerendering.
const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [{ index: true, element: <Inicio /> }],
  },
]

export async function render(url = '/') {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(url, 'https://aotero.dev')))
  if (context instanceof Response) {
    throw new Error(`Unexpected redirect/response while prerendering ${url}`)
  }
  const router = createStaticRouter(handler.dataRoutes, context)

  const cache = createCache({ key: EMOTION_CACHE_KEY })
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache)

  const html = renderToString(
    <StrictMode>
      <CacheProvider value={cache}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <StaticRouterProvider router={router} context={context} hydrate={false} />
        </ThemeProvider>
      </CacheProvider>
    </StrictMode>,
  )

  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html))
  return { html, styles }
}
