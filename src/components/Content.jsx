import { GitHub, LinkedIn } from "@mui/icons-material";
import { Box, Button, Container, IconButton, Typography, styled } from "@mui/material";
import { pillButtonSx } from "./tokens";

const iconButtonSx = {
    width: 44,
    height: 44,
    color: 'secondary.main',
    border: '1.5px solid rgba(11, 60, 73, 0.25)',
    '&:hover': { borderColor: 'secondary.main', backgroundColor: 'transparent' },
};

// Plain styled <img> (not Box) so width/height reach the DOM as intrinsic-size
// attributes instead of being consumed as sx system props. Forward every prop
// except styling-only ones so `fetchpriority` (unknown to emotion's prop
// whitelist) reaches the DOM too.
const STYLE_ONLY_PROPS = ['ownerState', 'theme', 'sx', 'as'];
const HeroImg = styled('img', {
    shouldForwardProp: (prop) => !STYLE_ONLY_PROPS.includes(prop),
})(({ theme }) => ({
    position: 'relative',
    display: 'block',
    width: 220,
    height: 270,
    objectFit: 'cover',
    objectPosition: 'center top',
    borderRadius: '24px',
    [theme.breakpoints.up('md')]: {
        width: 320,
        height: 400,
    },
}));

export default function Content() {
    return (
        <Box id="top" sx={{ py: { xs: 6, md: 11 } }}>
            <Container
                maxWidth="lg"
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1.25fr 0.75fr' },
                    gap: { xs: 5, md: 8 },
                    alignItems: 'center',
                }}
            >
                <Box>
                    <Box
                        component="span"
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 1.75,
                            py: 0.75,
                            border: '1.5px solid',
                            borderColor: 'primary.main',
                            borderRadius: '30px',
                            fontSize: 14,
                            fontWeight: 500,
                            color: 'secondary.main',
                        }}
                    >
                        <Box
                            component="span"
                            aria-hidden="true"
                            sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: 'primary.main', boxShadow: '0 0 0 4px rgba(105, 147, 46, 0.2)' }}
                        />
                        Disponible para trabajar · Panamá
                    </Box>

                    <Typography
                        component="h1"
                        sx={{
                            fontSize: { xs: 44, md: 68 },
                            fontWeight: 700,
                            lineHeight: 1.02,
                            letterSpacing: { xs: '-1px', md: '-1.5px' },
                            color: 'secondary.main',
                            mt: 2.5,
                            mb: 2,
                        }}
                    >
                        Abraham Otero
                        <Box component="span" sx={{ display: 'block', color: 'primary.main' }}>
                            Desarrollador full-stack
                        </Box>
                    </Typography>

                    <Typography sx={{ fontSize: 20, maxWidth: 560, mb: 4, color: 'rgba(0, 0, 0, 0.75)' }}>
                        Construyo sistemas que integran datos, servicios y personas con Java (Quarkus, Spring Boot), Angular y AWS.
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
                        <Button variant="contained" color="secondary" href="mailto:abraham.otero555@gmail.com" sx={pillButtonSx}>
                            Escribime
                        </Button>
                        <Button
                            variant="outlined"
                            color="secondary"
                            href="/AbrahamOtero1_CV.pdf"
                            download="Abraham_Otero_CV.pdf"
                            sx={{ ...pillButtonSx, borderWidth: 1.5 }}
                        >
                            Descargar CV
                        </Button>
                        <IconButton
                            href="https://github.com/abraham55github"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            sx={iconButtonSx}
                        >
                            <GitHub fontSize="small" />
                        </IconButton>
                        <IconButton
                            href="https://www.linkedin.com/in/abraham-otero"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            sx={iconButtonSx}
                        >
                            <LinkedIn fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>

                <Box
                    sx={{
                        position: 'relative',
                        justifySelf: 'center',
                        order: { xs: -1, md: 0 },
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            inset: '18px -18px -18px 18px',
                            borderRadius: '24px',
                            bgcolor: 'primary.main',
                        },
                    }}
                >
                    <HeroImg
                        src="/img/sacofoto1r1.webp"
                        alt="Retrato de Abraham Otero"
                        width={515}
                        height={485}
                        loading="eager"
                        fetchpriority="high"
                    />
                </Box>
            </Container>
        </Box>
    );
}
