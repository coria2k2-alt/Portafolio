import { MapPin, FolderCode, Sparkles } from 'lucide-react';
import { Contact } from './Contact';

export function Hero() {
  return (
    <header id="inicio" className="hero-bento">
      <div className="hero-glow" />

      <div className="hero-top">
        <div className="avatar">FC</div>

        <div className="hero-meta">
          <div className="hero-badges">
            <span className="status-pill">
              <span className="status-dot" />
              Open to work · Full Stack / Backend
            </span>
            <span className="role-pill">
              <Sparkles size={12} />
              UNAJ · Analista Programador
            </span>
          </div>

          <h1>Franco Coria</h1>
          <p className="header-role">
            Desarrollador Full Stack &amp; Backend <strong>(.NET 8 · C# · Node.js · PostgreSQL · Redis)</strong>
          </p>
          <p className="header-location">
            <MapPin size={15} color="#a78bfa" />
            Buenos Aires, Argentina
          </p>
        </div>
      </div>

      <p className="hero-summary">
        Diseño y construyo APIs REST, microservicios y aplicaciones web con arquitectura limpia,
        contenedores Docker, caché con Redis y pruebas automatizadas.
      </p>

      <div className="hero-actions-row">
        <Contact />

        <a href="#proyectos" className="btn-ghost">
          <FolderCode size={16} />
          <span>Explorar proyectos</span>
        </a>
      </div>

      <div className="hero-stats">
        <div className="stat-box">
          <strong>+4</strong>
          <span>Sistemas &amp; APIs</span>
        </div>
        <div className="stat-box">
          <strong>.NET &amp; Node</strong>
          <span>Backend principal</span>
        </div>
        <div className="stat-box">
          <strong>Docker &amp; Redis</strong>
          <span>Infra y caché</span>
        </div>
      </div>
    </header>
  );
}