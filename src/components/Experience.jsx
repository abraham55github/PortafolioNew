import { Box, Typography } from "@mui/material";
import { Chips, Section, SectionHeading } from "./ui";

const jobs = [
    {
        id: 'bluecore',
        role: 'Ingeniero de Software',
        company: 'BlueCore',
        dates: 'Nov 2026 – Actualidad',
        current: true,
        summary: 'Backoffices full-stack con Angular y Quarkus: concurrencia de datos, logs y trazabilidad.',
        tags: ['Java', 'Quarkus', 'Angular', 'Integración de sistemas'],
    },
    {
        id: 'banco-general',
        role: 'Desarrollador de Software',
        company: 'Banco General',
        dates: 'Feb 2025 – Oct 2026',
        summary: 'BackOffice de Trámites de Consumo: préstamos personales, de auto e hipotecas.',
        tags: ['Java', 'Spring Boot', 'Angular', 'AWS'],
    },
    {
        id: 'unibank',
        role: 'Desarrollador BackOffice',
        company: 'Unibank',
        dates: 'Oct 2024 – Ene 2025',
        summary: 'Apps y flujos low-code para digitalizar procesos operativos.',
        tags: ['Power Apps', 'Power Automate'],
    },
    {
        id: 'panagas',
        role: 'Desarrollo y Soporte TI',
        company: 'Panagas',
        dates: 'Mar 2024 – Sep 2024',
        summary: 'Sistema de inventario (proyecto de graduación) y automatizaciones.',
        tags: ['React', 'SharePoint'],
    },
];

export default function Experience() {
    return (
        <Section id="experience" labelledBy="experience-title">
            <SectionHeading id="experience-title" eyebrow="Experiencia" title="Dónde trabajé" />
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, borderLeft: '2px solid rgba(11, 60, 73, 0.15)' }}>
                {jobs.map((job) => (
                    <Box
                        component="li"
                        key={job.id}
                        sx={{
                            position: 'relative',
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '200px 1fr' },
                            gap: { xs: 0.25, sm: 3 },
                            pl: 3.5,
                            pb: 4,
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                left: -7,
                                top: 6,
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                border: '2px solid',
                                borderColor: 'primary.main',
                                bgcolor: job.current ? 'primary.main' : '#fff',
                            },
                        }}
                    >
                        <Typography component="span" sx={{ fontSize: 14, color: 'text.secondary', pt: '3px' }}>
                            {job.dates}
                        </Typography>
                        <Box>
                            <Typography component="h3" sx={{ fontSize: 19, fontWeight: 700, color: 'secondary.main' }}>
                                {job.role}{' '}
                                <Box component="span" sx={{ fontWeight: 500 }}>· {job.company}</Box>
                            </Typography>
                            <Typography sx={{ mt: 0.5, mb: 1.25, color: 'rgba(0, 0, 0, 0.75)' }}>{job.summary}</Typography>
                            <Chips items={job.tags} />
                        </Box>
                    </Box>
                ))}
            </Box>
        </Section>
    );
}
