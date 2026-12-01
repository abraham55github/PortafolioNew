# Actualizar contenido con el CV real + mejorar SEO + pulir el diseño original

Branch: `ci/autodeploy-aotero` · Delivery: ask-on-risk · Test runner: `npm run build` + `npm run lint`

## Specs

- **S1** (usuario, verbatim): "no me gusto nada mejor ayudame a mejorar mi diseno original mejorar el ceo y actualizar el contenido con mi cv: D:\Proyectos\PortafolioNew\AbrahamOtero1_CV.pdf" — el intento anterior de rediseño con Hallmark (tema Console, branch `redesign/hallmark-console`, commits `5a269c9`/`fced11c`/`d69d3e6`) queda abandonado por decisión del usuario; no se retoma. "Mejorar mi diseño original" = pulir el tema claro verde/teal existente, no reemplazarlo.
- **S2**: Fuente de verdad del contenido = `AbrahamOtero1_CV.pdf`. Texto clave citado del CV:
  - Perfil: "Ingeniero de Sistemas y Desarrollador de Software con sólida experiencia en desarrollo full-stack empleando Java, Spring Boot y Angular. Especializado en la creación y consumo de APIs, garantizando la calidad del código mediante pruebas unitarias. Capacidad demostrada en el diseño e implementación de infraestructura en la nube utilizando servicios de AWS (EC2, ECS, RDS, Lambda) y contenedores con Docker..."
  - Experiencia: "Ingeniero de Software | BlueCore · Noviembre 2026 – Presente" (desarrollo full-stack de BackOffice, concurrencia de datos, logs/trazabilidad, integración entre sistemas) · "Desarrollador de Software | Banco General · Febrero 2025 – Octubre 2026" (API consulta/creación, Java/Spring Boot/Angular, AWS EC2/ECS/RDS/Lambda, MySQL/SYBASE/SQL Server) · "Desarrollador BackOffice | Unibank · Octubre 2024 – Enero 2025" (Low Code, Power Platform/Power Automate).
  - Habilidades: "Java, TypeScript, Python, Angular, Spring Boot" · "AWS (EC2, ECS, RDS, Lambda), Docker, GitHub Actions" · "MySQL, SQL Server, SYBASE" · "Pruebas Unitarias, Microsoft Power Platform, Power Apps, Power Automate".
  - Proyectos destacados: "Automatización y Web Scraping: Desarrollo de servicios automatizados y monitorización de datos integrando GitHub Actions" · "Plataformas E-commerce: Creación de tiendas en línea (streetstylee.com), integrando visores 3D y código Liquid personalizado" · "Vanguard Leading Brokering: Landing page de Vanguard Leading Brokerage INC. (vanguardleadingbrokerageinc.com)".
  - Educación: "Licenciatura en Ingeniería de Sistemas y Computación | Universidad Tecnológica de Panamá (2020 – 2025)" · "Diplomado en Innovación Digital | Tecnológico de Monterrey (Febrero 2025 – Junio 2025)" — el diplomado no está en el sitio hoy.
- **S3** (decisión del usuario): sin teléfono público (solo email/LinkedIn/GitHub). Panagas se mantiene como experiencia más antigua (el CV no la incluye pero no se borra). Los 3 proyectos nuevos del CV se agregan ahora como tarjetas con el texto del CV, sin capturas (vendrán después).
- **S4**: Mejoras SEO acordadas: `lang="es"`, `meta description`, Open Graph + Twitter Card, `link rel="canonical"`, JSON-LD `Person`, favicon con el `type` correcto (es PNG, no SVG), un único `<h1>` real (el nombre), `title` más descriptivo, `alt` descriptivo en imágenes, `robots.txt`/`sitemap.xml` básicos.
- **S5**: Mejoras de diseño dentro del tema original (sin cambiar paleta verde/teal): centralizar los hex repetidos en el theme de MUI (como hex literales, no `var()` — lección aprendida: MUI corre `alpha()/lighten()/darken()` sobre `palette.*.main` en tiempo de render y no puede parsear `var()`), agregar estados `:focus-visible`, quitar la dependencia de `via.placeholder.com` por un fallback local, servir el PDF real del CV en vez del link de Google Drive.

## Tasks

| ID | Spec | Ruta | Estado |
|----|------|------|--------|
| T1 | S4 | inline | hecho — SEO en `index.html`: lang="es", meta description, OG/Twitter, canonical, JSON-LD Person, favicon type corregido a image/png |
| T2 | S2,S5 | inline | hecho — Hero (`Content.jsx`): `<h1>` real sobre el nombre, botón CV sirve `/AbrahamOtero1_CV.pdf` local (ya no el link de Drive), bio actualizada (full-stack Java/Spring Boot/Angular/Docker) |
| T3 | S2 | inline | hecho — `AboutMe.jsx`: bio y stack técnico alineados al CV (Java/Spring Boot/Angular/TypeScript/Python, AWS EC2/ECS/RDS/Lambda, Docker, MySQL/SQL Server/SYBASE, GitHub Actions, Power Platform), diplomado de Tec de Monterrey agregado, alt descriptivo en la imagen |
| T4 | S2,S3 | inline | hecho — `Experience.jsx`: BlueCore agregado como actual (Nov 2026-), Banco General actualizado (Feb 2025-Oct 2026, stack Spring Boot/Angular/ECS/SYBASE), Unibank actualizado (Oct 2024-Ene 2025, "Desarrollador BackOffice"), Panagas se mantiene como la más antigua (id corregido) |
| T5 | S2,S3 | inline | hecho — `Projects.jsx`: 3 proyectos nuevos del CV agregados (Web Scraping/GitHub Actions, Streetstylee e-commerce con link real, Vanguard Leading Brokerage con link real); `CardPr.jsx` ya no depende de `via.placeholder.com` (fallback local con ícono); `CustomModal.jsx` tolera slides sin imagen |
| T6 | S5 | inline | hecho — `main.jsx`: `palette.mode` (ya no el `type` obsoleto de MUI v4), `:focus-visible` sitewide vía `MuiButtonBase.styleOverrides`; `Footer.jsx` reescrito con MUI (ya no `#333` crudo); `Inicio.jsx` ya no repite `#f3f4f6` dos veces sueltas (constante `SECTION_BG`) |
| T7 | S4 | inline | hecho — `public/robots.txt` + `public/sitemap.xml` creados |
| T8 | — | inline | hecho — `npm run build` y `npm run lint` limpios |

Sin razón de Writer trigger → todo inline, commit único al cerrar (cambios pequeños/medianos, contenido+SEO+polish del mismo sitio).

## Log

- **L1**: Usuario rechazó el rediseño Hallmark/Console ("no me gusto nada") y pidió en su lugar mejorar el diseño original, el SEO, y actualizar contenido con su CV real (ver S1).
- **L2**: Se leyó `AbrahamOtero1_CV.pdf` y se comparó contra `Experience.jsx`/`AboutMe.jsx`/`Projects.jsx` actuales — desalineados en: trabajo actual (falta BlueCore), fechas de Banco General/Unibank, stack técnico, educación (falta diplomado), y proyectos destacados (3 proyectos del CV no están en el sitio).
- **L3**: Se preguntó al usuario 3 decisiones de contenido/privacidad (teléfono público, destino de Panagas, cómo agregar los proyectos nuevos sin capturas) — resueltas, ver S3.
