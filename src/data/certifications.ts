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
    title: 'Desarrollo Back-End Node.js',
    issuer: 'Programa de Especialización Web',
    date: '2026',
    credentialUrl: '/certificados/Back-End-Node_JS-Certificacin.pdf',
  },
  {
    title: 'Desarrollo Web Front-End (HTML5, CSS3 & JavaScript)',
    issuer: 'Formación Web',
    date: '2025',
    credentialUrl: '/certificados/frontend-html-css-js.pdf',
  },
  {
    title: 'Programación en Python',
    issuer: 'Formación en Programación',
    date: '2025',
    credentialUrl: '/certificados/Python-certificacion.pdf',
  },
];