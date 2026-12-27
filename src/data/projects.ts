export interface Project {
  title: string;
  subtitle: string;
  description: string;
  category: 'Backend / .NET' | 'Full Stack' | 'Node.js';
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  imageUrl?: string;
}

export const projects: Project[] = [
  {
    title: 'HospitalGestion',
    subtitle: 'Sistema de gestión hospitalaria y portales por rol',
    description:
      'Plataforma de gestión hospitalaria con Clean Architecture, autenticación JWT, portales para administración, médico y paciente, gestión de agenda, historia clínica y recetas, widgets flotantes accesibles (Chatbot FAQ y WhatsApp) y endpoint POST /api/chatbot/consulta con rate limiting y fallback local.',
    category: 'Backend / .NET',
    tags: ['C#','.NET 9','EF Core','SQL Server','xUnit','React','JavaScript','CSS3','Docker','Git',],
    githubUrl: 'https://github.com/coria2k2-alt',
    imageUrl: '/images/hospital.png',
  },
  {
    title: 'SubastaYa',
    subtitle: 'Plataforma de subastas en tiempo real',
    description:
      'Sistema de subastas desarrollado con .NET, Entity Framework Core y control de concurrencia para pujas simultáneas, autenticación JWT y arquitectura limpia.',
    category: 'Backend / .NET',
    tags: ['C#', '.NET', 'EF Core', 'SQL Server', 'Git', 'JavaScript', 'Boostrap', 'HTML5'],
    githubUrl: 'https://github.com/coria2k2-alt/SubastaYa',
    imageUrl: '/images/subastaYa.png',
  },
  {
    title: 'AsegurarAR',
    subtitle: 'Comparador y cotizador de seguros vehiculares',
    description:
      'Plataforma orientada a microservicios con .NET, PostgreSQL y caché en Redis para consultar y filtrar planes de cobertura por vehículo, con validación de fotos asistida por IA.',
    category: 'Backend / .NET',
    tags: ['C#', '.NET', 'EF Core', 'PostgreSQL', 'Redis', 'Docker', 'TypeScript', 'React', 'Tailwind', 'Git'],
    githubUrl: 'https://github.com/coria2k2-alt',
    imageUrl: '/images/Asegurar.jpg',
  },
  {
    title: 'GolAHora',
    subtitle: 'Gestión de complejos deportivos y canchas',
    description:
      'Aplicación para administrar reservas, turnos y disponibilidad de canchas, modelada con requisitos, UML y backend en .NET con persistencia relacional.',
    category: 'Full Stack',
    tags: ['C#', '.NET', 'EF Core', 'JavaScript', 'Boostrap', 'SQL Server'],
    githubUrl: 'https://github.com/coria2k2-alt/golAhora',
    imageUrl: '/images/golAhora.png',
  },
  {
    title: 'Juego de Truco',
    subtitle: 'Truco Argentino en Python',
    description:
      'Proyecto final en Python y Pygame que impementa el Truco Argentino con lógica de envido, truco, flor, tantos y partida contra IA.',
    category: 'Full Stack',
    tags: ['Python', 'Pygame', 'Lógica de juego', 'Git'],
    githubUrl: 'https://github.com/coria2k2-alt/Proyecto-Python-Juego-Truco',
    imageUrl: '/images/python.png',
  },
  {
    title: 'Restaurante',
    subtitle: 'Web interactiva de carta y pedidos',
    description:
      'Interfaz web para restaurante con catálogo de platos, filtros y carrito persistente en el navegador.',
    category: 'Node.js',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage', 'Vercel'],
    githubUrl: 'https://github.com/coria2k2-alt/tu-repo-restaurante',
    demoUrl: 'https://pagina-de-comida-eta.vercel.app',
    imageUrl: '/images/restaurante.png',
  },
];