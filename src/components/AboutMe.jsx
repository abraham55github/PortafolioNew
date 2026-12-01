import { PersonSearchOutlined } from "@mui/icons-material"
import { Box, Typography, styled } from "@mui/material"
import Grid from '@mui/material/Grid2';

export default function Projects() {

    const Img = styled("img")(
        {
            width: 200,
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",

        }
    )


    return (
        <>
            <Box paddingBottom={10}>
                <Typography
                    textAlign={'center'}
                    variant="h4"
                    pt={5}
                    component="div"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    paddingBottom={3}
                >
                    <PersonSearchOutlined fontSize="inherit" sx={{ fontSize: 'inherit', marginRight: 1 }} />
                    Sobre Mi
                </Typography>

                <Box>
                    <Grid container spacing={2}>
                        {/* Texto */}
                        <Grid display="flex" justifyContent="center" alignItems="center" size={{
                            xs: 12,
                            md: 6.5
                        }}
                        >
                            <Typography pl={5} variant="body1">
                                ¡Hola! Soy Abraham Julio Otero González,{' '}
                                <Box component="span" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                                    Ingeniero en Sistemas y Computación por la Universidad Tecnológica de Panamá (2020-2025), con un Diplomado en Innovación Digital del Tecnológico de Monterrey.
                                </Box>{' '}
                                Apasionado por la tecnología, me enfoco en desarrollar software eficiente aplicando{' '}
                                <Box component="span" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                                    buenas prácticas y arquitecturas modernas
                                </Box>{' '}
                                que ofrezcan soluciones óptimas.{' '}
                                Tengo experiencia en desarrollo full-stack con{' '}
                                <Box component="span" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>
                                    Java, Spring Boot, Angular, TypeScript y Python,
                                </Box>{' '}
                                y en el ecosistema de{' '}
                                <Box component="span" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>
                                    AWS (EC2, ECS, RDS, Lambda) y Docker,
                                </Box>{' '}
                                además de bases de datos relacionales como{' '}
                                <Box component="span" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>
                                    MySQL, SQL Server y SYBASE,
                                </Box>{' '}
                                GitHub Actions y herramientas de{' '}
                                <Box component="span" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>
                                    Microsoft Power Platform (Power Apps y Power Automate),
                                </Box>{' '}
                                creando soluciones completas y escalables que optimizan procesos y mejoran la experiencia del usuario.
                            </Typography>


                        </Grid>

                        {/* Imagen */}
                        <Grid display="flex" justifyContent="center" alignItems="center" size={{

                            xs: 12,
                            md: 5.5

                        }}
                        >
                            <Img src="/img/sacofoto1r1.webp" alt="Abraham Otero trabajando" />
                        </Grid>
                    </Grid>

                </Box>

            </Box>
        </>
    )
}
