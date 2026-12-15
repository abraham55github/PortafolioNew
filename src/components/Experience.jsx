import {  WorkHistoryOutlined } from "@mui/icons-material"
import { Box, Typography } from "@mui/material"
import CardExp from '../components/CardExp'

const experienceData = [
    {
        id: 1,
        jobTitle: "Ingeniero de Software",
        company: "BlueCore",
        dates: "Nov 2026 - Actualidad",
        description: "Desarrollo full-stack (backend y frontend) de sistemas complejos de BackOffice. Manejo de concurrencia de datos para garantizar la consistencia e integridad de la información en operaciones simultáneas. Implementación y gestión de sistemas de logs para el monitoreo, la trazabilidad y el diagnóstico de incidencias. Integración y conexión entre múltiples sistemas.",
        slides: [
            {
                title: "Desarrollo Full-Stack de BackOffice",
                content: "En BlueCore trabajo en el desarrollo full-stack, tanto backend como frontend, de sistemas complejos de BackOffice. Esto implica diseñar e implementar funcionalidades que cubren todo el ciclo, desde la lógica de negocio hasta la interfaz que usan los equipos operativos.",
                imageUrl: "/img/sacofoto1r1.webp",
            },
            {
                title: "Concurrencia e Integridad de Datos",
                content: "Gestiono la concurrencia de datos en operaciones simultáneas, aplicando estrategias que garantizan la consistencia e integridad de la información incluso bajo alta carga de solicitudes paralelas.",
                imageUrl: "/img/sacofoto1r1.webp",
            },
            {
                title: "Logs, Trazabilidad e Integración de Sistemas",
                content: "Implemento y gestiono sistemas de logs para el monitoreo, la trazabilidad y el diagnóstico de incidencias, además de integrar y conectar múltiples sistemas entre sí para mantener la información sincronizada.",
                imageUrl: "/img/sacofoto1r1.webp",
            },
        ],
    },
    {
        id: 2,
        jobTitle: "Desarrollador de Software",
        company: "Banco General",
        dates: "Feb 2025 - Oct 2026",
        description: "Desarrollo y mantenimiento de la plataforma interna, implementando mejoras arquitectónicas y añadiendo nuevos campos en el API de consulta y de creación. Desarrollo full-stack activo utilizando Java, Spring Boot y Angular, asegurando la fiabilidad del software mediante la ejecución de pruebas unitarias. Implementación y gestión de infraestructura en la nube empleando servicios de AWS (EC2, ECS, RDS, Lambda). Gestión y mantenimiento de bases de datos relacionales (MySQL, SYBASE, SQL Server) para asegurar la alta disponibilidad de los datos operativos.",
        slides: [
            {
                title: "Desarrollo Full-Stack con Java, Spring Boot y Angular",
                content: "Durante mi experiencia en Banco General, desarrollé y mantuve la plataforma interna del banco, implementando mejoras arquitectónicas y añadiendo nuevos campos en el API de consulta y de creación. Trabajé de forma activa en el stack completo con Java, Spring Boot y Angular, asegurando la fiabilidad del software mediante la ejecución de pruebas unitarias.",
                imageUrl: "/img/sacofoto1r1.webp",
            },
            {
                title: "Infraestructura en la Nube AWS",
                content: "Implementé y gestioné infraestructura en la nube empleando servicios de AWS como EC2, ECS, RDS y Lambda, apoyando el despliegue y la escalabilidad de los servicios bancarios internos.",
                imageUrl: "/img/sacofoto1r1.webp",
            },
            {
                title: "Bases de Datos Relacionales",
                content: "Gestioné y mantuve bases de datos relacionales (MySQL, SYBASE, SQL Server) para asegurar la alta disponibilidad de los datos operativos del banco, un punto crítico dado el volumen y la sensibilidad de la información manejada.",
                imageUrl: "/img/sacofoto1r1.webp",
            },
        ],
    },
    {
        id: 3,
        jobTitle: "Desarrollador BackOffice",
        company: "Unibank",
        dates: "Oct 2024 - Ene 2025",
        description: "Diseño y despliegue de herramientas automatizadas para el departamento BackOffice empleando plataformas Low Code. Configuración y desarrollo avanzado sobre Microsoft Power Platform y Power Automate para digitalizar procesos operativos.",
        slides: [
            {
                title: "Power Apps en Microsoft 365",
                content: "Me especialicé en la creación de aplicaciones corporativas utilizando Power Apps dentro del ecosistema de Microsoft 365. Desarrollé soluciones personalizadas que permitieron a los equipos internos optimizar sus procesos diarios, reduciendo la dependencia de hojas de cálculo manuales y mejorando la precisión en la captura y gestión de datos. Las aplicaciones fueron diseñadas con interfaces intuitivas y conectadas a fuentes de datos en tiempo real.",
                imageUrl: "/img/perfil1.webp",
            },
            {
                title: "Integración con SharePoint y Power Automate",
                content: "Integré sistemas con SharePoint para centralizar la información y diseñé flujos de automatización utilizando Power Automate. Estos flujos conectaban aplicaciones personalizadas con diferentes orígenes de datos, permitiendo la sincronización automática de información, el envío de notificaciones y la ejecución de procesos de aprobación sin intervención manual, mejorando significativamente la eficiencia operativa.",
                imageUrl: "/img/exp1.2.webp",
            },
            {
                title: "Gestión y Modelado de Datos",
                content: "Realicé gestión y modelado de datos, así como el manejo de bases de datos relacionales para la optimización de procesos. Diseñé esquemas de bases de datos eficientes que soportaban las aplicaciones desarrolladas, asegurando la integridad y consistencia de los datos. Implementé prácticas de optimización de consultas y estructuración de datos para garantizar un rendimiento óptimo.",
                imageUrl: "/img/perfil1.webp",
            },
        ],
    },
    {
        id: 4,
        jobTitle: "Desarrollo y Soporte TI",
        company: "Panagas",
        dates: "Mar 2024 - Sep 2024",
        description: "Desempeño en el área de innovación y desarrollo TI como práctica profesional. Desarrollo de interfaces de usuario utilizando React.js. Resolución de incidencias y soporte técnico general para asegurar la continuidad de las operaciones. Desarrollo e implementación del proyecto de graduación: 'Sistema de Inventario para Toma Física de Granel para Tanques Estacionarios, Bulks y Cilindros'.",
        slides: [
            {
                title: "Desarrollo del Sistema de Inventario",
                content: "Durante mi experiencia laboral, diseñé e implementé una plataforma integral para el registro del inventario físico de cilindros, camiones bulks y tanques estacionarios. El objetivo del proyecto fue crear un sistema eficiente y escalable que facilitara el monitoreo diario del inventario en múltiples plantas. La plataforma ha tenido un gran impacto, ya que facilita la recopilación de datos en tiempo real, mejorando la eficiencia operativa y reduciendo los errores manuales. Además, la aplicación realiza cálculos precisos para convertir volúmenes en galones y litros, teniendo en cuenta factores como la temperatura y la gravedad específica de los líquidos, lo que garantiza mediciones exactas y confiables.",
                imageUrl: "/img/exp1.1.webp",
            },
            {
                title: "Automatización con herramientas Microsoft",
                content: "Logré implementar con la ayuda de herramientas de Microsoft como Power Automate, SharePoint, Forms y Lists un formulario que automatizaba la petición de implementos de seguridad en las diferentes plantas. Consistía en realizar un flujo desde el formulario donde se llenaba y se hacía la petición de implementos de seguridad de personal para la planta. Esta petición llegaba como notificación a la persona encargada, quien aprobaba o rechazaba la solicitud, regresando un resumen del pedido a ambas partes.",
                imageUrl: "/img/exp1.2.webp",
            },
            {
                title: "Soporte TI",
                content: "Colaboré con los usuarios para resolver problemas técnicos, desde la instalación y configuración de hardware hasta la solución de problemas de software. Esto no solo mejoró la productividad de los empleados, sino que también fortaleció la comunicación entre los diferentes departamentos.",
                imageUrl: "/img/exp1.3.webp",
            },
        ],
    },
];

export default function Experience() {
    return (
        <>
            <Box sx={{ paddingBottom: 10}} >
                <Typography
                    textAlign={'center'}
                    variant="h4"
                    pt={5}
                    component="div"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    pb={2}
                >
                    <WorkHistoryOutlined fontSize="inherit" sx={{ fontSize: 'inherit', marginRight: 1}} />
                    Experiencia laboral
                </Typography>
                {experienceData.map((job) => (
                    <CardExp
                        key={job.id}
                        jobTitle={job.jobTitle}
                        company={job.company}
                        dates={job.dates}
                        description={job.description}
                        slides={job.slides}
                    />
                ))}
            </Box>
        </>
    )
}
