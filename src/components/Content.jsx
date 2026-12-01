import { GitHub, LinkedIn, Mail } from "@mui/icons-material";
import { Box, Typography, Button, Avatar } from "@mui/material";
import Grid from '@mui/material/Grid2';

export default function Content() {
    return (
        <>
            <Box sx={{ paddingTop: { xs: 5, md: 12 }, paddingBottom: 10 }}>
                <Box display="flex" alignItems="center" sx={{
                    paddingLeft: { xs: 2, sm: 4, md: 6, lg: 10 },  // Cambia el padding según el tamaño de la pantalla     // En pantallas pequeñas, el layout será vertical
                }}>
                    <Avatar alt="Abraham Otero" src="/img/perfil1.webp" sx={{ width: 64, height: 64 }} />
                    <Box paddingLeft={2}>
                        <Button
                            variant="outlined"
                            size="small"
                            sx={{
                                borderRadius: '30px',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                '&:hover': {
                                    transform: 'scale(1.04)',
                                },
                            }}
                            component="a"
                            href="https://www.linkedin.com/in/abraham-otero"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Disponible para trabajar
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ paddingX: { sm: 5, xs: 2, lg: 5 }, paddingY: 2, paddingTop: 5 }}>
                    <Typography component="h1" variant="h3" color="initial" fontWeight="bold" textAlign={'center'} sx={{ color: "secondary.main", margin: 0 }}>
                        ABRAHAM OTERO
                    </Typography>

                    <Typography
                        textAlign="center"
                        variant="body1"
                        color="initial"
                        sx={{ fontSize: '1.1rem' }}
                    >
                        <span style={{ color: '#69932e', fontWeight: 'bold' }}>
                            Desarrollador de Software
                        </span>{' '}
                        | Enfoque en Mejora Continua {' '}
                        <span style={{ color: '#69932e', fontWeight: 'semibold', fontSize: 15}}>
                            Panamá, PA 
                        </span>{' '}
                        Ingeniero de Sistemas con experiencia en desarrollo full-stack (Java, Spring Boot, Angular), automatización de procesos y arquitectura en la nube (AWS, Docker). Apasionado por crear soluciones tecnológicas eficientes y escalables.
                    </Typography>


                    <Grid container spacing={2} justifyContent="center" mt={2}>
                        <Grid >
                            <Button
                                color="secondary"
                                variant="outlined"
                                startIcon={<GitHub />}
                                component="a"
                                href="https://github.com/abraham55github"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub
                            </Button>
                        </Grid>
                        <Grid >
                            <Button
                                color="secondary"
                                variant="outlined"
                                startIcon={<LinkedIn />}
                                component="a"
                                href="https://www.linkedin.com/in/abraham-otero"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </Button>
                        </Grid>
                        <Grid >
                            <Button
                                color="secondary"
                                variant="outlined"
                                startIcon={<Mail />}
                                component="a"
                                href="mailto:abraham.otero555@gmail.com"
                            >
                                Mail
                            </Button>
                        </Grid>
                        <Grid >
                            <Button
                                color="secondary"
                                variant="outlined"
                                component="a"
                                href="/AbrahamOtero1_CV.pdf"
                                download="Abraham_Otero_CV.pdf"
                            >
                                CV
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </>
    );
}
