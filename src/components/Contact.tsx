import { useState } from 'react';
import { Mail, Github, Linkedin, Check, Copy, FileDown } from 'lucide-react';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'coria2k2@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="contact-actions">
      <button type="button" onClick={handleCopy} className="btn-primary-soft" title="Copiar correo">
        <Mail size={15} />
        <span>{copied ? '¡Correo copiado!' : email}</span>
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>

      <a href="../public/CV-Coria-Franco.pdf" download="CV-Coria-Franco.pdf" className="btn-solid">
        <FileDown size={15} />
        <span>CV</span>
      </a>

      <a
        href="https://github.com/coria2k2-alt"
        target="_blank"
        rel="noreferrer"
        className="btn-icon"
        title="GitHub"
        aria-label="GitHub"
      >
        <Github size={18} />
      </a>

      <a
        href="https://www.linkedin.com/in/franco-coria-49b153294/"
        target="_blank"
        rel="noreferrer"
        className="btn-icon"
        title="LinkedIn"
        aria-label="LinkedIn"
      >
        <Linkedin size={17} />
      </a>
    </div>
  );
}