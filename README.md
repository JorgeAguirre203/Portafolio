
# Portafolio — Jorge Aguirre

Portafolio personal de, ingeniero de software. Está construido con [Astro](https://astro.build) y [Three.js](https://threejs.org), y presenta mi perfil, mis proyectos y un poco de lo que hago fuera del código.

Pagina de deployment: https://portafolio-jes-olutions.vercel.app/#sobre-mi


## ✨ Características

- **Hero 3D interactivo:** una espiral en Three.js donde el visitante elige entre 5 estilos visuales para toda la página: *Minimal*, *Neobrutalismo*, *Y2K*, *Terminal* y *Editorial*. Cada estilo cambia colores, tipografías, bordes y sombras mediante variables CSS (`data-theme`).
- **Sección "Sobre mí"** con galería de fotos, datos clave y biografía.
- **"Más allá del código":** hobbies, galería personal y una sección **"Mi música"** con carátulas en 3D que se adaptan al estilo activo y reproducen fragmentos de canciones.
- **Proyectos destacados:** tarjetas con video de vista previa; al abrirlas muestran descripción, puntos clave, galería, tecnologías y enlace al repositorio.
- **Contenido centralizado:** todo el texto, proyectos, canciones y galerías se editan desde un solo archivo (`src/data/site.js`), sin tocar los componentes.
- **Contacto directo** por WhatsApp con mensaje prellenado.
- Responsivo y con soporte para `prefers-reduced-motion`.

## 🛠️ Tecnologías

| Área | Herramientas |
| --- | --- |
| Framework | Astro 7 |
| 3D | Three.js |
| Lenguajes | TypeScript, JavaScript, HTML, CSS |
| Tipografías | Google Fonts (Bricolage Grotesque, Hanken Grotesk, Space Grotesk, Orbitron, JetBrains Mono, Fraunces) |

## 🚀 Empezar

### Requisitos

- Node.js `>= 22.23.4`
- npm

### Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/JorgeAguirre203/Portafolio.git
cd Portafolio

# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4321)
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Previsualiza localmente el build de producción |

## 📁 Estructura del proyecto

```text
.
├── public/
│   ├── audio/          # Fragmentos de canciones (sección "Mi música")
│   ├── images/         # Fotos, portadas y capturas de proyectos
│   └── videos/         # Videos de demostración de los proyectos
├── src/
│   ├── components/
│   │   ├── Hero.astro      # Espiral 3D y selector de estilos
│   │   ├── About.astro     # Sobre mí
│   │   ├── MoreAbout.astro # Hobbies, galería y música
│   │   └── Projects.astro  # Tarjetas y detalle de proyectos
│   ├── data/
│   │   └── site.js         # Todo el contenido del portafolio
│   ├── pages/
│   │   └── index.astro     # Página principal y tokens de cada estilo
│   └── scripts/
│       └── music3d.ts      # Carátulas 3D de "Mi música"
├── astro.config.mjs
└── package.json
```

## ✏️ Personalización

Para adaptar el portafolio a tu propio contenido, edita `src/data/site.js`:

- `site.name`, `site.role`, `site.description`: datos generales y SEO.
- `site.email`, `site.github`, `site.whatsapp`: enlaces de contacto.
- `site.bio` y `site.more`: textos, fotos y canciones (las rutas apuntan a `public/`).
- `site.projects`: lista de proyectos (título, descripción, puntos clave, video, galería, tags y enlace).
- `site.stack`: tecnologías agrupadas por área.

Para añadir un estilo visual nuevo, define sus variables en `src/pages/index.astro` bajo `:root[data-theme='nombre']` y agrégalo a la lista `themes` de `Hero.astro`.

## 📂 Proyectos destacados

| Proyecto | Tecnologías | Repositorio |
| --- | --- | --- |
| Sistema de Descarga Masiva SAT | C#, .NET, SQL Server | [Ver código](https://github.com/JorgeAguirre203/Sistema_De_Descarga_Masiva_SAT) |
| Sistema de Monitoreo Vial | Python, FastAPI, React, MySQL, YOLO | [Ver código](https://github.com/EdrikCamacho/TesisProject) |
| Sitio Web Corporativo — JE Solutions | Astro, TypeScript, Tailwind CSS | [Ver código](https://github.com/JorgeAguirre203/JE.Solutions) |
| Scripts de Administración de Sistemas | Bash, PowerShell, Linux, Windows | [Ver código](https://github.com/JorgeAguirre203/Scripts_Admin_Sistemas_L-W) |

## 📬 Contacto

- GitHub: [@JorgeAguirre203](https://github.com/JorgeAguirre203)
- Correo: mainkindred823@gmail.com

---

Hecho con Astro y Three.js por Jorge Aguirre.
