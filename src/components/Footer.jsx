import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 3, textAlign: 'center' }}>
      {/* The year is baked in at prerender time; allow it to differ on hydration after New Year. */}
      <Typography variant="body2" sx={{ color: 'text.secondary' }} suppressHydrationWarning>
        © {new Date().getFullYear()} Abraham Otero
      </Typography>
    </Box>
  );
}
