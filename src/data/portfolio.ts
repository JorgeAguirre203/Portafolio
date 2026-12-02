export interface Item {
  title: string;
  meta?: string;
  text?: string;
  link?: string;
  linkLabel?: string;
}

export interface Block {
  id: string;
  label: string;
  hue: number;
  heading: string;
  paragraphs?: string[];
  items?: Item[];
}

export const blocks: Block[] = [
  {
    id: 'bio',
    label: 'Biografía',
    hue: 0.58,
    heading: 'Jorge Luis Aguirre Robles',
    paragraphs: [
      'Ingeniero en software recién egresado, enfocado en desarrollo web y en la nube.',
      'Busco mi primer empleo en software y estoy abierto a posiciones de practicante para seguir aprendiendo en un entorno de producción.',
      '[Agrega aquí 1 o 2 líneas sobre qué te motiva y qué te gusta construir.]',
    ],
  },
  {
    id: 'experiencia',
    label: 'Experiencia',
    hue: 0.08,
    heading: 'Experiencia',
    items: [
      {
        title: '[Puesto o proyecto]',
        meta: '[Empresa / Escuela · Año]',
        text: '[Qué hiciste y con qué tecnologías.]',
      },
    ],
  },
  {
    id: 'proyectos',
    label: 'Proyectos',
    hue: 0.78,
    heading: 'Proyectos',
    items: [
      {
        title: '[Nombre del proyecto]',
        meta: '[Tecnologías]',
        text: '[Qué hace y qué problema resuelve.]',
        link: 'https://github.com/JorgeAguirre203',
        linkLabel: 'Ver en GitHub',
      },
    ],
  },
  {
    id: 'tecnologias',
    label: 'Tecnologías',
    hue: 0.38,
    heading: 'Tecnologías',
    items: [
      { title: 'Frontend', text: 'React, Angular, JavaScript, Astro, Tailwind' },
      { title: 'Backend', text: 'C#, .NET, Java, Python' },
      { title: 'Datos y nube', text: 'SQL Server, AWS' },
    ],
  },
  {
    id: 'contacto',
    label: 'Contacto',
    hue: 0.97,
    heading: 'Hablemos',
    paragraphs: ['Estoy disponible para entrevistas, prácticas y proyectos.'],
    items: [
      {
        title: 'Correo',
        link: 'mailto:mainkindred823@gmail.com',
        linkLabel: 'mainkindred823@gmail.com',
      },
      {
        title: 'GitHub',
        link: 'https://github.com/JorgeAguirre203',
        linkLabel: 'github.com/JorgeAguirre203',
      },
    ],
  },
];