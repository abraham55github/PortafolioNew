import { createTheme } from '@mui/material';

// Shared by the client entry (src/main.jsx) and the prerender entry
// (src/entry-server.jsx) so server and client markup match on hydration.
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#69932e',
    },
    secondary: {
      main: '#0b3c49',
    },
  },
  components: {
    MuiButtonBase: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&:focus-visible': {
            outline: `2px solid ${theme.palette.secondary.main}`,
            outlineOffset: '2px',
          },
        }),
      },
    },
  },
})

// Emotion cache key shared by client and server so the prerendered
// <style data-emotion="css ..."> tags are picked up on hydration.
export const EMOTION_CACHE_KEY = 'css'

export default theme
