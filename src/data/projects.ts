export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: 'Backend / .NET' | 'Full Stack' | 'Frontend & Juegos';
  githubUrl: string;
  demoUrl?: string;
  imageUrl?: string;
}

export const projects: Project[] = [
  {
    title: 'AsegurarAR',
    subtitle: 'Plataforma de seguros · Microservicios & APIs',
    description:
      'Sistema multi-servicio orientado a cotización y gestión de seguros, con integración de APIs externas, caché, resiliencia y pruebas automatizadas.',
    tags: ['C#', '.NET', 'PostgreSQL', 'Redis', 'Docker'],
    category: 'Backend / .NET',
    githubUrl: 'https://github.com/TU-USUARIO/AsegurarAR',
  },
  {
    title: 'SubastaYa',
    subtitle: 'Plataforma de subastas en tiempo real',
    description:
      'Aplicación full-stack con Clean Architecture, autenticación JWT, control de concurrencia optimista y gestión de pujas.',
    tags: ['C#', 'ASP.NET Core', 'Entity Framework', 'JWT', 'JavaScript'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/TU-USUARIO/SubastaYa',
  },
  {
    title: 'GolAHora',
    subtitle: 'Sistema de gestión y reserva de canchas',
    description:
      'Solución integral para administración de complejos deportivos, turnos y canchas, respaldada por modelado de arquitectura y lógica de negocio.',
    tags: ['C#', 'Entity Framework', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/TU-USUARIO/GolAHora',
  },
  {
    title: 'Restaurante',
    subtitle: 'Sitio web gastronómico y carta interactiva',
    description:
      'Aplicación web enfocada en la experiencia de usuario, presentación de platos, navegación fluida y diseño responsive.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Frontend & Juegos',
    githubUrl: 'https://github.com/TU-USUARIO/Restaurante',
  },
  {
    title: 'Juego de Truco',
    subtitle: 'Truco Argentino interactivo',
    description:
      'Implementación del clásico juego de cartas Truco Argentino con reglas del juego, estados de partida y lógica de enfrentamiento.',
    tags: ['Python', 'Pygame', 'Lógica de Juego'],
    category: 'Frontend & Juegos',
    githubUrl: 'https://github.com/TU-USUARIO/juego-de-truco',
  },
];