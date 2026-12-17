import { Box, Button, Typography } from "@mui/material";
import { Section } from "./ui";
import { pillButtonSx } from "./tokens";

export default function ContactCta() {
    return (
        <Section id="contact" labelledBy="contact-title" sx={{ bgcolor: 'secondary.main', textAlign: 'center' }}>
            <Typography
                id="contact-title"
                component="h2"
                sx={{ fontSize: { xs: 30, md: 38 }, fontWeight: 700, letterSpacing: '-0.5px', color: '#fff', mb: 1.5 }}
            >
                ¿Tenés una vacante o un proyecto?
            </Typography>
            <Typography sx={{ fontSize: 18, color: 'rgba(255, 255, 255, 0.8)', mb: 3.5 }}>
                Escribime y conversamos.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
                <Button
                    variant="contained"
                    href="mailto:abraham.otero555@gmail.com"
                    sx={{
                        ...pillButtonSx,
                        bgcolor: '#fff',
                        color: 'secondary.main',
                        '&:hover': { ...pillButtonSx['&:hover'], bgcolor: '#fff' },
                        '&:focus-visible': { outline: '2px solid #fff', outlineOffset: 2 },
                    }}
                >
                    abraham.otero555@gmail.com
                </Button>
                <Button
                    variant="outlined"
                    href="https://www.linkedin.com/in/abraham-otero"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                        ...pillButtonSx,
                        color: '#fff',
                        borderWidth: 1.5,
                        borderColor: 'rgba(255, 255, 255, 0.6)',
                        '&:hover': { ...pillButtonSx['&:hover'], borderColor: '#fff' },
                        '&:focus-visible': { outline: '2px solid #fff', outlineOffset: 2 },
                    }}
                >
                    LinkedIn
                </Button>
            </Box>
        </Section>
    );
}
