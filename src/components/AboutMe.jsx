import { Box, Typography } from "@mui/material";
import { Section } from "./ui";

const education = [
    { title: 'Ing. en Sistemas y Computación', detail: 'Universidad Tecnológica de Panamá · 2020–2025' },
    { title: 'Diplomado en Innovación Digital', detail: 'Tecnológico de Monterrey' },
];

export default function AboutMe() {
    return (
        <Section id="aboutMe" labelledBy="about-title">
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '280px 1fr' },
                    gap: { xs: 5, md: 7 },
                    alignItems: 'center',
                }}
            >
                <Box
                    component="img"
                    src="/img/perfil1.webp"
                    alt="Retrato de Abraham Otero"
                    loading="lazy"
                    sx={{ width: { xs: 180, md: 280 }, height: { xs: 180, md: 280 }, objectFit: 'cover', objectPosition: 'center top', borderRadius: '50%' }}
                />
                <Box>
                    <Typography
                        id="about-title"
                        component="h2"
                        sx={{ fontSize: 13, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'secondary.main', mb: 0.75 }}
                    >
                        Sobre mí
                    </Typography>
                    <Typography sx={{ fontSize: 19, maxWidth: 620, mb: 2 }}>
                        Soy ingeniero en sistemas en Panamá. Me gusta el software que ordena procesos: menos planillas
                        manuales, más datos confiables.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3.5, fontSize: 15, color: 'text.secondary' }}>
                        {education.map((item) => (
                            <Box component="span" key={item.title}>
                                <Box component="b" sx={{ display: 'block', color: 'secondary.main' }}>{item.title}</Box>
                                {item.detail}
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Box>
        </Section>
    );
}
