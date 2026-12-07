export function About() {
  return (
    <section id="sobre-mi" className="compact-card">
      <div className="section-head">
        <h2>Sobre mí</h2>
        <span className="section-tag">Perfil técnico</span>
      </div>

      <p className="about-text">
        Analista Programador y estudiante de Ingeniería en Informática en la UNAJ. Enfocado en
        construir soluciones backend escalables y aplicaciones full-stack prolijas, aplicando Clean
        Architecture, persistencia relacional en PostgreSQL, caché con Redis, Docker y JavaScript/TypeScript.
      </p>

      <div className="focus-chips">
        <span>Clean Architecture</span>
        <span>REST APIs &amp; Microservicios</span>
        <span>Optimistic Concurrency</span>
        <span>xUnit &amp; Moq</span>
      </div>
    </section>
  );
}