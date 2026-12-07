export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: 'Analista Programador (Título Intermedio · Ingeniería en Informática)',
    issuer: 'Universidad Nacional Arturo Jauretche (UNAJ)',
    date: 'En curso · 2026',
  },
  {
    title: 'Desarrollo Full Stack con React & Node.js',
    issuer: 'Programa de Especialización Web',
    date: '2026',
    credentialUrl: 'https://github.com/',
  },
  {
    title: 'Desarrollo Web Front-End (HTML5, CSS3 & JavaScript)',
    issuer: 'Formación Web',
    date: '2026',
    credentialUrl: 'https://github.com/',
  },
];