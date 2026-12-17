import * as React from 'react';
import { Box, Button, Container, Link as MuiLink } from '@mui/material';
import { Link as ScrollLink } from 'react-scroll';

const NAV_ITEMS = [
    { id: 'projects', label: 'Proyectos' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'aboutMe', label: 'Sobre mí' },
];

const NAV_HEIGHT = 64;

export default function NavBar() {
    const [active, setActive] = React.useState('');
    const sectionRatios = React.useRef({});

    // Among all sections intersecting at once, pick the one with the largest
    // visible ratio instead of keeping whichever fired the callback last.
    // (Sections taller than the viewport can re-cross a threshold while
    // scrolling settles without being the most visible one.)
    React.useEffect(() => {
        const sections = document.querySelectorAll('section[id]');
        const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    sectionRatios.current[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
                });

                let bestId = '';
                let bestRatio = 0;
                Object.entries(sectionRatios.current).forEach(([id, ratio]) => {
                    if (ratio > bestRatio) {
                        bestRatio = ratio;
                        bestId = id;
                    }
                });
                setActive(bestId);
            },
            { root: null, threshold: thresholds }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <Box
            component="header"
            sx={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            }}
        >
            <Container
                maxWidth="lg"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: NAV_HEIGHT }}
            >
                <MuiLink
                    component={ScrollLink}
                    to="top"
                    href="#top"
                    smooth
                    duration={500}
                    underline="none"
                    aria-label="aoteroDev, ir al inicio"
                    sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, cursor: 'pointer' }}
                >
                    {/* Monogram: initials of Abraham Otero with a brand-green corner accent */}
                    <Box
                        component="span"
                        aria-hidden="true"
                        sx={{
                            position: 'relative',
                            display: 'grid',
                            placeItems: 'center',
                            width: 34,
                            height: 34,
                            borderRadius: '8px',
                            bgcolor: 'secondary.main',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: 14,
                            letterSpacing: '0.5px',
                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                right: -3,
                                bottom: -3,
                                width: 10,
                                height: 10,
                                borderRadius: '3px',
                                bgcolor: 'primary.main',
                                border: '2px solid #fff',
                            },
                        }}
                    >
                        AO
                    </Box>
                    <Box component="span" aria-hidden="true" sx={{ fontWeight: 700, fontSize: 19, letterSpacing: '-0.3px', color: 'secondary.main' }}>
                        aotero<Box component="span" sx={{ color: 'primary.main' }}>Dev</Box>
                    </Box>
                </MuiLink>

                <Box component="nav" aria-label="Principal">
                    <Box component="ul" sx={{ display: 'flex', alignItems: 'center', gap: 3.5, listStyle: 'none', m: 0, p: 0 }}>
                        {NAV_ITEMS.map((item) => (
                            <Box component="li" key={item.id} sx={{ display: { xs: 'none', sm: 'block' } }}>
                                <MuiLink
                                    component={ScrollLink}
                                    to={item.id}
                                    href={`#${item.id}`}
                                    smooth
                                    duration={500}
                                    offset={-NAV_HEIGHT}
                                    underline="none"
                                    aria-current={active === item.id ? 'true' : undefined}
                                    sx={{
                                        fontWeight: 500,
                                        cursor: 'pointer',
                                        color: active === item.id ? 'primary.main' : 'secondary.main',
                                        '&:hover': { color: 'primary.main' },
                                    }}
                                >
                                    {item.label}
                                </MuiLink>
                            </Box>
                        ))}
                        <li>
                            <Button
                                variant="contained"
                                color="secondary"
                                href="mailto:abraham.otero555@gmail.com"
                                sx={{ borderRadius: '30px', px: 2.75, textTransform: 'none', fontSize: 15 }}
                            >
                                Contactame
                            </Button>
                        </li>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
