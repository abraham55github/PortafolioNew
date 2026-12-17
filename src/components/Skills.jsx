import { Box, Typography } from "@mui/material";
import { Chips, Section, SectionHeading } from "./ui";

const groups = [
    { title: 'Backend', items: ['Java', 'Quarkus', 'Spring Boot', 'Python', 'Django'] },
    { title: 'Frontend', items: ['Angular', 'React', 'TypeScript'] },
    { title: 'Cloud', items: ['AWS', 'Docker', 'GitHub Actions'] },
    { title: 'Datos', items: ['MySQL', 'SQL Server', 'Sybase'] },
];

export default function Skills() {
    return (
        <Section id="stack" alt labelledBy="stack-title">
            <SectionHeading id="stack-title" eyebrow="Stack" title="Con qué trabajo" />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2.5 }}>
                {groups.map((group) => (
                    <Box key={group.title}>
                        <Typography
                            component="h3"
                            sx={{ fontSize: 14, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'secondary.main', mb: 1.5 }}
                        >
                            {group.title}
                        </Typography>
                        <Chips items={group.items} variant="onAlt" />
                    </Box>
                ))}
            </Box>
        </Section>
    );
}
