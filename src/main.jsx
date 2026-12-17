import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import './index.css'
import router from './router.jsx';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme, { EMOTION_CACHE_KEY } from './theme.js';

const cache = createCache({ key: EMOTION_CACHE_KEY })

const app = (
  <StrictMode>
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </CacheProvider>
  </StrictMode>
)

const container = document.getElementById('root')

// The production build prerenders the page into #root (scripts/prerender.mjs),
// so hydrate it; the dev server serves an empty #root, so render from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
