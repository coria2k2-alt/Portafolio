import { ArrowUp, Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Franco Coria · React &amp; TypeScript</span>

      <div className="footer-right">
        <a href="https://github.com/coria2k2-alt" target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={16} />
        </a>
        <a href="https://www.linkedin.com/in/franco-coria-49b153294/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={16} />
        </a>
        <a href="#inicio" className="back-to-top" aria-label="Volver arriba">
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}