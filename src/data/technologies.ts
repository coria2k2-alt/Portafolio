export interface SkillItem {
  name: string;
  iconClass?: string;
}

export const skills: SkillItem[] = [
  // Lenguajes y Frameworks
  { name: 'C#', iconClass: 'devicon-csharp-plain' },
  { name: '.NET 8', iconClass: 'devicon-dotnetcore-plain' },
  { name: 'TypeScript', iconClass: 'devicon-typescript-plain' },
  { name: 'JavaScript', iconClass: 'devicon-javascript-plain' },
  { name: 'React', iconClass: 'devicon-react-original' },
  { name: 'Node.js', iconClass: 'devicon-nodejs-plain' },
  { name: 'Express', iconClass: 'devicon-express-original' },
  { name: 'Python', iconClass: 'devicon-python-plain' },
  { name: 'HTML5', iconClass: 'devicon-html5-plain' },
  { name: 'CSS3', iconClass: 'devicon-css3-plain' },
  { name: 'Bootstrap', iconClass: 'devicon-bootstrap-plain' },
  { name: 'Tailwind CSS', iconClass: 'devicon-tailwindcss-original' },

  // Bases de datos, Cloud y Herramientas
  { name: 'SQL Server', iconClass: 'devicon-microsoftsqlserver-plain' },
  { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain' },
  { name: 'MySQL', iconClass: 'devicon-mysql-original' },
  { name: 'Redis', iconClass: 'devicon-redis-plain' },
  { name: 'Docker', iconClass: 'devicon-docker-plain' },
  { name: 'AWS', iconClass: 'devicon-amazonwebservices-plain-wordmark' },
  { name: 'Firebase', iconClass: 'devicon-firebase-plain' },
  { name: 'Git', iconClass: 'devicon-git-plain' },
  { name: 'GitHub', iconClass: 'devicon-github-original' },

  // Arquitectura, Testing y Buenas Prácticas
  { name: 'Clean Architecture' },
  { name: 'Estructuras de Datos y Algoritmos' },
  { name: 'Pruebas Unitarias (xUnit / Moq)' },
  { name: 'Conocimiento de Depuración' },
  { name: 'Resolución de Problemas' },
  { name: 'Trabajo en Equipo' },
  { name: 'Aprendizaje Continuo' },
  { name: 'Patrones de diseños' },
  { name: 'Arquitecturas de Sofwtare' },
];