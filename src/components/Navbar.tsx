import { ArrowUpRight } from 'lucide-react';

function smoothScrollTo(targetId: string, duration = 950) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const navbarOffset = 80;
  const startPosition = window.scrollY;
  const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarOffset;
  const distance = targetPosition - startPosition;
  let startTime: number | null = null;

  // Curva suave (easeInOutCubic) para que arranque y frene lento
  function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animation(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, startPosition + distance * ease);

    if (elapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

export function Navbar() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    smoothScrollTo(id, 950); // 950ms = bajada lenta y fluida
  };

  return (
    <nav className="navbar">
      <a href="#inicio" onClick={(e) => handleNavClick(e, 'inicio')} className="nav-brand">
        francocoria<span>.dev</span>
      </a>

      <div className="nav-links">
        <a href="#sobre-mi" onClick={(e) => handleNavClick(e, 'sobre-mi')}>
          Sobre mí
        </a>
        <a href="#habilidades" onClick={(e) => handleNavClick(e, 'habilidades')}>
          Habilidades
        </a>
        <a href="#certificaciones" onClick={(e) => handleNavClick(e, 'certificaciones')}>
          Certificaciones
        </a>
        <a href="#proyectos" onClick={(e) => handleNavClick(e, 'proyectos')}>
          Proyectos
        </a>
      </div>

      <a href="#proyectos" onClick={(e) => handleNavClick(e, 'proyectos')} className="nav-cta">
        <span>Proyectos</span>
        <ArrowUpRight size={15} />
      </a>
    </nav>
  );
}