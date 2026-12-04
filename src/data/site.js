export const site = {
  name: 'Jorge Aguirre',
  short: 'JA.',
  role: 'Ingeniero de software',
  description:
    'Portafolio profesional de Jorge Aguirre. Ingeniero de software enfocado en desarrollo web, backend, automatización y bases de datos.',

  email: 'mainkindred823@gmail.com',
  github: 'https://github.com/JorgeAguirre203',
  // Número en formato internacional, sin +, espacios ni guiones (52 = México)
  whatsapp: '526682410790',
  whatsappMessage: 'Hola Jorge, vi tu portafolio y me gustaría contactarte.',

  bio: {
    eyebrow: '01 — BIOGRAFÍA',
    title: 'Sobre mí',
    subtitle: 'Fotos que tome de mi ciudad.',
    cta: { label: 'Más allá de lo profesional', href: '#mas-sobre-mi' },
    // Agrega aquí todas las fotos que quieras mostrar (guárdalas en public/images/)
    images: [
      {
        src: '/images/SobreMi/Banqueta.jpg',
        alt: 'Banqueta con árboles y flores rojas en un día lluvioso en Los Mochis, Sinaloa',
        caption: 'Los Mochis, Sinaloa · México'
      },
      {
        src: '/images/SobreMi/Arboles.jpg',
        alt: 'Desarrollo de software y proyectos personales',
        caption: 'Los Mochis, Sinaloa · México'
      },
      {
        src: '/images/SobreMi/Camion.jpg',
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


  more: {
    eyebrow: '02 — MÁS SOBRE MÍ',
    title: 'Más allá del código',
    subtitle: 'Lo que hago cuando no estoy frente a una terminal, y cómo eso se refleja en mi trabajo.',
    paragraphs: [
      'Me considero una persona muy calmada y extremadamente paciente, cuando no estoy con amigos o pareja me gusta trabajar y hacer ejercicio, suelo mantener mi mente ocupada ya que es para mi una necesidad el estar haciendo algo productivo siempre que me es posible.',

      'En cuanto a mis hobbies podria decirse que tengo dos muy marcados: El gimnasio y el arte. Me gusta mantenerme en forma y al mismo tiempo explorar mi creatividad a través del dibujo y la pintura.',
      'Como extra se podria decir que tengo un gusto especial por las motocicletas disfruto el manejar la mia y espero poder adquirir mas en un futuro.'
    ],
        musicTitle: 'Mi música',
    musicSubtitle: 'Fragmentos de canciones que me acompañan.',
    // Guarda los audios en public/audio/ y pon la ruta en src.
    // start y end son los segundos del fragmento que se reproduce.
    songs: [
      { title: 'Eye of The Tiger', artist: 'Survivor', cover: '/images/PortadasMusica/eye-tiger.jpg', src: '/audio/tiger.mp3', start: 45, end: 75 },
      { title: 'R U MINE?', artist: 'Artic Monkeys', cover: '/images/PortadasMusica/ruminee.jpg', src: '/audio/RUMINE.mp3', start: 45, end: 75 },
      { title: 'La muralla verde', artist: 'Los enanitos verdes', cover: '/images/PortadasMusica/muralla.jpg', src: '/audio/murallaverde.mp3', start: 45, end: 75 }
    ],
    gallery: [
      { src: '/images/MasSobreMi/thor.jpg', alt: '', tag: 'Familia', title: 'Mi mascota', text: 'Mi fiel acompañante ' },
      { src: '/images/MasSobreMi/Brad.jpg', alt: 'Brad y bartolo ', tag: 'Familia', title: 'Sonrisas', text: 'Siempre felices' },
     
      { src: '/images/MasSobreMi/Arte.jpg', alt: '', tag: 'Arte', title: 'Mi principal hobby', text: 'Me encanta explorar mi creatividad a través del dibujo y la pintura.' },
      { src: '/images/MasSobreMi/Yo.jpg', alt: '', tag: 'Yo', title: 'Gimnasio', text: 'Mantenerse en forma es una necesidad para mí.' }
      
      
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
  projectsMeta: {
    eyebrow: '03 — PROYECTOS',
    title: 'Proyectos destacados',
    subtitle: 'Haz clic en cualquiera de los proyectos para ver su demostración completa, galería e información técnica.'
  },

  // Guarda tus videos cortos en public/videos/ y capturas en public/images/
  projects: [
    {
      id: 'sat-cfdi',
      year: '2026',
      category: 'Backend & Automatización',
      title: 'Sistema de Descarga Masiva SAT',
      shortDescription:
        'Automatización en C# y .NET para solicitudes masivas de CFDI y administración multi-RFC en segundo plano.',
      description:
        'Sistema autónomo desarrollado en C# y .NET con panel web administrativo para gestionar certificados FIEL (.cer/.key), enviar solicitudes de descarga masiva al web service del SAT, verificar paquetes disponibles y almacenar comprobantes fiscales en SQL Server.',
      highlights: [
        'Procesamiento autónomo en segundo plano mediante Worker Services en .NET.',
        'Gestión segura de certificados X.509 y múltiples RFC simultáneos.',
        'Panel visual para monitoreo de solicitudes, descargas y logs en tiempo real.'
      ],
      video: '/videos/Inicio.mp4',
      poster: '/images/Proyectos/Inicio.jpg',
      gallery: [
        '/images/Proyectos/Inicio.jpg',
        '/images/Proyectos/tuto.jpg'
      ],
      tags: ['C#', '.NET', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/JorgeAguirre203/Sistema_De_Descarga_Masiva_SAT'
    },
    {
      id: 'monitoreo-vial',
      year: '2026',
      category: 'Visión Artificial & Web',
      title: 'Sistema de Monitoreo Vial',
      shortDescription:
        'Detección y conteo vehicular en tiempo real mediante modelos YOLO, FastAPI y tablero analítico en React.',
      description:
        'Prototipo de monitoreo inteligente de tráfico que procesa flujos de video mediante visión artificial (YOLOv9) para detectar, clasificar y contabilizar vehículos, exponiendo métricas históricas y en vivo a través de una API REST y un dashboard web.',
      highlights: [
        'Inferencia de detección de objetos con modelos YOLO optimizados para tráfico.',
        'Backend asíncrono en Python con FastAPI y persistencia en MySQL 8.',
        'Visualización de aforo vehicular y estadísticas por franja horaria en React.'
      ],
      video: '/videos/App recortada.mp4',
      poster: '',
      gallery: [
        '/images/Proyectos/vial2.jpg',
        '/images/Proyectos/vial.jpg'
      ],
      tags: ['Python', 'FastAPI', 'React', 'MySQL', 'YOLO'],
      link: 'https://github.com/EdrikCamacho/TesisProject'
    },
    {
      id: 'JE-SOLUTIONS',
      year: '2026',
      category: 'Desarrollo Web',
      title: 'Sitio Web Corporativo — JE Solutions',
     shortDescription:
    'Página web desarrollada en Astro con el objetivo de agilizar la consulta de información de la empresa y su catálogo de servicios.',
  description:
    'Este proyecto representó mi primer acercamiento a Astro, el mismo framework con el que construí mi portafolio. Gracias a su arquitectura orientada al rendimiento, logré desarrollar un sitio web rápido, ligero y totalmente responsivo, consolidando en el proceso el uso de tecnologías modernas como Tailwind CSS y TypeScript.',
  highlights: [
    'Desarrollo con Astro para tiempos de carga ultrarrápidos y óptimo SEO.',
    'Diseño responsivo y moderno estilizado con Tailwind CSS.',
    'Código tipado y estructurado con TypeScript para facilitar el mantenimiento.'
  ],
      video: '',
      poster: '/images/Proyectos/JE.jpeg',
      gallery: [
        '/images/Proyectos/JE1.jpg',
        '/images/Proyectos/JE2.jpg',
      ],
      tags: ['Astro', 'TypeScript', 'Javascript', 'WEB'],
      link: 'https://github.com/JorgeAguirre203/JE.Solutions'
    },
    {
      id: 'Sistemas',
      year: '2025',
      category: 'Administración de Sistemas (Linux / Windows)',
      title: 'Scripts de Administración de Sistemas (Linux / Windows)',
      shortDescription:
        'Colección modular de scripts en Bash y PowerShell para automatizar el despliegue, configuración y monitoreo de servicios de red.',
      description:
        'Suite de herramientas de automatización diseñada para agilizar tareas de administración de sistemas y redes. Divide el ciclo de vida de cada servicio en módulos independientes de instalación, configuración, validación y monitoreo, centralizados mediante scripts orquestadores y librerías de utilidades.',
      highlights: [
        'Automatización integral de servicios de red críticos como DHCP, DNS (BIND), HTTP y FTP.',
        'Arquitectura modular separada por fases (instalación, configuración, validación y pruebas) con orquestación centralizada.',
        'Librerías compartidas para manejo de conexiones SSH y funciones auxiliares reutilizables en entornos Linux y Windows.'
      ],
      video: '',
      poster: '/images/Proyectos/Sistemas.jpg',
      gallery: [
        '/images/Proyectos/Sistemas_2.jpg',
        '/images/Proyectos/Sistemas_3.jpg',
        '/images/Proyectos/Sistemas_4.jpg'
      ],
      tags: ['HTTPS', 'FTP', 'SSH', 'BASH', 'PowerShell', 'Linux', 'Windows','DOCKER','PostgreSQL'],
      link: 'https://github.com/JorgeAguirre203/Scripts_Admin_Sistemas_L-W'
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