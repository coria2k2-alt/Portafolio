import { skills } from '../data/technologies';

export function Skills() {
  return (
    <section id="habilidades">
      <h2 className="section-gold-title">Habilidades</h2>

      <div className="skills-pills-wrap">
        {skills.map((skill) => (
          <span key={skill.name} className="skill-pill">
            {skill.iconClass && <i className={skill.iconClass} />}
            <span>{skill.name}</span>
          </span>
        ))}
      </div>
    </section>
  );
}