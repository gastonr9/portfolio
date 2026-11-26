# Gastón Rodríguez — Portfolio

Portfolio personal de **Gastón Rodríguez**, desarrollador full stack. Presenta mi perfil, experiencia, habilidades y proyectos en una web adaptable a dispositivos móviles, con tema claro y oscuro.

🌐 **Ver portfolio:** [gastonr9.github.io/portfolio](https://gastonr9.github.io/portfolio/)

## Contenido

- **Inicio:** perfil, tecnologías principales y enlaces de contacto.
- **Proyectos:**
  - [Sublimo App](https://sublimo-app.vercel.app/): plataforma web para personalizar productos y previsualizar diseños.
  - [Promarket Logística](https://promarket-logistica.vercel.app/): catálogo mayorista con búsqueda, filtros y pedidos por WhatsApp.
- **Sobre mí:** habilidades, formación y experiencia profesional.
- Selector de tema claro, oscuro o según la preferencia del sistema.

## Tecnologías

- React 19
- Vite
- Tailwind CSS 4
- JavaScript

## Requisitos

- Node.js y npm.
- Git para clonar el repositorio y publicar cambios.

## Desarrollo local

```bash
git clone https://github.com/gastonrodriguezz/Gaston-Portfolio.git
cd Gaston-Portfolio
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir el sitio.

## Validación y compilación

```bash
npm run lint
npm run build
npm run preview
```

La compilación de producción se genera en `dist/`.

## Publicación

El proyecto está configurado para GitHub Pages en `/portfolio/`. Para publicar en la rama `gh-pages`:

```bash
npm run deploy
```

El script ejecuta primero `npm run build` y después publica el contenido de `dist/`.

## Estructura

```text
public/
  fonts/                 Fuente Onest y su licencia
  CV_Gaston_Rodriguez_dev.pdf
  favicon.svg
  robots.txt
  sitemap.xml
src/
  assets/                Retrato y vistas previas optimizadas de proyectos
  components/
    sections/            Inicio, proyectos y sobre mí
    Navbar.jsx
    ThemeToggle.jsx
  App.jsx
  index.css
  main.jsx
```

## Accesibilidad y SEO

Incluye navegación por teclado, enlace para saltar al contenido, soporte para movimiento reducido, texto alternativo en imágenes, metadatos para buscadores y redes sociales, datos estructurados de perfil y archivos `robots.txt` y sitemap.
