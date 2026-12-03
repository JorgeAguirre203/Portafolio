export const site = {
  name: 'Jorge Aguirre',
  short: 'JA.',
  role: 'Ingeniero de software',
  description:
    'Portafolio profesional de Jorge Aguirre. Ingeniero de software enfocado en desarrollo web, backend, automatización y bases de datos.',

  email: 'mainkindred823@gmail.com',
  github: 'https://github.com/JorgeAguirre203',

  bio: {
    eyebrow: '01 — BIOGRAFÍA',
    title: 'Sobre mí',
    subtitle: 'Fotos que tome de mi ciudad.',
    // Agrega aquí todas las fotos que quieras mostrar (guárdalas en public/images/)
    images: [
      {
        src: '/images/Banqueta.jpg',
        alt: 'Banqueta con árboles y flores rojas en un día lluvioso en Los Mochis, Sinaloa',
        caption: 'Los Mochis, Sinaloa · México'
      },
      {
        src: '/images/Arboles.jpg',
        alt: 'Desarrollo de software y proyectos personales',
        caption: 'Los Mochis, Sinaloa · México'
      },
      {
        src: '/images/Banqueta.jpg',
        alt: 'Entorno de trabajo e infraestructura',
       caption: 'Los Mochis, Sinaloa · México'
      }
    ],
    paragraphs: [
      'Soy Jorge Aguirre, ingeniero de software egresado de la Universidad Autónoma de Sinaloa. Me enfoco en construir aplicaciones web, servicios backend y herramientas de automatización funcionales, ordenadas y mantenibles.',
      'Tengo experiencia desarrollando soluciones a la medida para negocios y proyectos técnicos: desde sistemas autónomos en C# y .NET para descarga masiva de CFDI ante el SAT, hasta aplicaciones web con React, Angular, Astro, Python y FastAPI respaldadas por bases de datos relacionales e infraestructura en la nube.',
      'Me gusta resolver problemas técnicos de forma metódica, limpiar código heredado o desordenado y seguir creciendo en entornos de producción reales.'
    ],
    highlights: [
      { label: 'Formación', value: 'Ing. de Software · UAS' },
      { label: 'Especialidad', value: 'Backend, Web & Datos' },
      { label: 'Ubicación', value: 'Los Mochis, Sinaloa' },
      { label: 'Modalidad', value: 'Remoto / Presencial' }
    ]
  },

  about: [
    'Soy desarrollador de software enfocado en crear aplicaciones y soluciones tecnológicas funcionales, eficientes y bien estructuradas.',
    'Me interesa especialmente el desarrollo backend, las aplicaciones web, la automatización de procesos y la administración de bases de datos. Siempre estoy aprendiendo nuevas tecnologías y buscando mejorar mis habilidades.'
  ],

  projects: [
    {
      year: '2026',
      title: 'Sistema de Descarga Masiva SAT',
      description:
        'Sistema automatizado desarrollado en C# y .NET para gestionar solicitudes al SAT, descargar CFDI y administrar múltiples RFC mediante servicios en segundo plano.',
      tags: ['C#', '.NET', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/JorgeAguirre203/PRACTICAS'
    },
    {
      year: '2026',
      title: 'Sistema de Monitoreo Vial',
      description:
        'Aplicación web para el monitoreo y conteo de vehículos mediante visión artificial y modelos de detección YOLO.',
      tags: ['Python', 'FastAPI', 'React', 'MySQL', 'YOLO'],
      link: 'https://github.com/EdrikCamacho/TesisProject'
    },
    {
      year: '2026',
      title: 'DNS Scripts',
      description:
        'Repositorio de scripts y herramientas para automatización y administración de servicios DNS.',
      tags: ['PowerShell', 'Linux', 'DNS', 'Bash'],
      link: 'https://github.com/JorgeAguirre203/dns-scripts'
    }
  ],

  stack: [
    {
      group: 'Backend',
      items: ['C#', '.NET', 'Python', 'FastAPI']
    },
    {
      group: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'Angular', 'React']
    },
    {
      group: 'Bases de datos',
      items: ['SQL Server', 'MySQL']
    },
    {
      group: 'Herramientas e infraestructura',
      items: ['Git', 'GitHub', 'Docker', 'Linux', 'PowerShell']
    }
  ]
};