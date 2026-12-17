import { Box, Container, Typography } from "@mui/material";

import { SECTION_BG } from "./tokens";

// Shared building blocks for the landing sections. Values come from design/system.md.

export function Section({ id, alt = false, labelledBy, children, sx }) {
    return (
        <Box
            component="section"
            id={id}
            aria-labelledby={labelledBy}
            sx={{ py: { xs: 8, md: 11 }, bgcolor: alt ? SECTION_BG : 'background.paper', ...sx }}
        >
            <Container maxWidth="lg">{children}</Container>
        </Box>
    );
}

export function SectionHeading({ id, eyebrow, title }) {
    return (
        <>
            <Typography
                sx={{ fontSize: 13, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'secondary.main', mb: 0.75 }}
            >
                {eyebrow}
            </Typography>
            {title && (
                <Typography
                    id={id}
                    component="h2"
                    sx={{ fontSize: { xs: 30, md: 38 }, fontWeight: 700, letterSpacing: '-0.5px', color: 'secondary.main', mb: 5 }}
                >
                    {title}
                </Typography>
            )}
        </>
    );
}

// variant: 'light' (on white), 'onAlt' (on the grey section background), 'dark' (on secondary)
export function Chips({ items, variant = 'light' }) {
    const dark = variant === 'dark';
    const lightBg = variant === 'onAlt' ? '#fff' : SECTION_BG;
    return (
        <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, listStyle: 'none', m: 0, p: 0 }}>
            {items.map((item) => (
                <Box
                    component="li"
                    key={item}
                    sx={{
                        fontSize: 12.5,
                        fontWeight: 500,
                        px: 1.25,
                        py: 0.5,
                        borderRadius: '30px',
                        bgcolor: dark ? 'rgba(255, 255, 255, 0.12)' : lightBg,
                        color: dark ? '#fff' : 'secondary.main',
                    }}
                >
                    {item}
                </Box>
            ))}
        </Box>
    );
}
