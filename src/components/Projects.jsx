import { NorthEast } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import { Chips, Section, SectionHeading } from "./ui";

// size: 'featured' (2x2 with thumbnails), 'media' (image card), 'live' (text tile on secondary)
const projects = [
    {
        id: 'stf',
        size: 'featured',
        title: 'Inventario STF',
        summary: 'Inventario físico de cilindros, bulks y tanques, con cálculo automático por temperatura y gravedad específica.',
        tags: ['React', 'Django REST', 'MySQL', 'Apache · Debian'],
        image: { src: '/img/pr1stf.webp', alt: 'Pantalla principal del sistema de inventario STF' },
        thumbs: [
            { src: '/img/exp1.1.webp', alt: 'Formulario de registro de inventario' },
            { src: '/img/pr1.2.webp', alt: 'Panel de administración del backend' },
        ],
    },
    {
        id: 'datacenter',
        size: 'media',
        title: 'DataCenter',
        summary: 'Importa y cruza cientos de miles de registros de Excel y SQL Server.',
        tags: ['React', 'Django', 'Pandas'],
        image: { src: '/img/pr2.webp', alt: 'Tabla de datos importados en DataCenter' },
    },
    {
        id: 'bienes-raices',
        size: 'media',
        title: 'Bienes Raíces',
        summary: 'Sitio en PHP con MVC y Active Record propios.',
        tags: ['PHP', 'MVC', 'GitHub'],
        image: { src: '/img/pr3.webp', alt: 'Página de inicio del sitio de bienes raíces' },
        href: 'https://github.com/abraham55github/bienesraicesMVC',
        linkLabel: 'Bienes Raíces, ver código en GitHub',
    },
    {
        id: 'streetstylee',
        size: 'live',
        title: 'Streetstylee',
        summary: 'E-commerce con visores 3D de producto.',
        tags: ['Liquid', '3D'],
        caption: 'streetstylee.com ↗',
        href: 'https://streetstylee.com',
        linkLabel: 'Streetstylee, abrir sitio en vivo',
    },
    {
        id: 'vanguard',
        size: 'live',
        title: 'Vanguard Brokerage',
        summary: 'Landing corporativa de servicios financieros.',
        tags: ['Landing'],
        caption: 'vanguardleadingbrokerageinc.com ↗',
        href: 'https://vanguardleadingbrokerageinc.com',
        linkLabel: 'Vanguard Leading Brokerage, abrir sitio en vivo',
    },
    {
        id: 'scraping',
        size: 'live',
        title: 'Scrapers programados',
        summary: 'Datos actualizados sin intervención manual.',
        tags: ['Python', 'Actions'],
        caption: 'GitHub Actions',
    },
];

function ProjectTile({ project }) {
    const { size, title, summary, tags, image, thumbs, href, linkLabel, caption } = project;
    const live = size === 'live';
    const linkProps = href
        ? { component: 'a', href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': linkLabel }
        : { component: 'article' };

    return (
        <Box
            {...linkProps}
            sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px',
                overflow: 'hidden',
                textDecoration: 'none',
                bgcolor: live ? 'secondary.main' : '#fff',
                border: live ? 0 : '1px solid rgba(11, 60, 73, 0.15)',
                gridColumn: size === 'featured' ? { md: 'span 2' } : undefined,
                gridRow: size === 'featured' ? { md: 'span 2' } : undefined,
                transition: 'box-shadow 0.25s, transform 0.25s',
                ...(href && {
                    '&:hover': { boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)', transform: 'translateY(-3px)' },
                    '&:focus-visible': { outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: 2 },
                }),
            }}
        >
            {image && (
                <Box
                    component="img"
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    sx={{
                        display: 'block',
                        width: '100%',
                        height: size === 'featured' ? { xs: 220, md: 340 } : 170,
                        objectFit: 'cover',
                        objectPosition: size === 'featured' ? 'top' : 'center',
                        bgcolor: '#f3f4f6',
                    }}
                />
            )}
            {href && !live && (
                <Box
                    aria-hidden="true"
                    sx={{
                        position: 'absolute', top: 14, right: 14, width: 36, height: 36, borderRadius: '50%',
                        bgcolor: 'rgba(255, 255, 255, 0.92)', color: 'secondary.main', display: 'grid', placeItems: 'center',
                    }}
                >
                    <NorthEast fontSize="small" />
                </Box>
            )}
            <Box sx={{ p: '18px 20px 20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                {caption && (
                    <Typography sx={{ fontSize: 13, fontWeight: 500, color: 'rgba(255, 255, 255, 0.78)', mb: 'auto', pb: 2.5 }}>
                        {caption}
                    </Typography>
                )}
                <Typography component="h3" sx={{ fontSize: 20, fontWeight: 700, color: live ? '#fff' : 'secondary.main', mb: 0.5 }}>
                    {title}
                </Typography>
                <Typography sx={{ fontSize: 15, color: live ? 'rgba(255, 255, 255, 0.8)' : 'text.secondary', mb: 1.5 }}>
                    {summary}
                </Typography>
                <Chips items={tags} variant={live ? 'dark' : 'light'} />
                {thumbs && (
                    <Box sx={{ display: 'flex', gap: 1.25, mt: 1.75 }}>
                        {thumbs.map((thumb) => (
                            <Box
                                key={thumb.src}
                                component="img"
                                src={thumb.src}
                                alt={thumb.alt}
                                loading="lazy"
                                sx={{ width: 120, height: 70, objectFit: 'cover', borderRadius: '8px' }}
                            />
                        ))}
                    </Box>
                )}
            </Box>
        </Box>
    );
}

export default function Projects() {
    return (
        <Section id="projects" alt labelledBy="projects-title">
            <SectionHeading id="projects-title" eyebrow="Proyectos" title="Lo que construí" />
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gridAutoRows: 'minmax(150px, auto)',
                    gap: 2.5,
                }}
            >
                {projects.map((project) => (
                    <ProjectTile key={project.id} project={project} />
                ))}
            </Box>
        </Section>
    );
}
