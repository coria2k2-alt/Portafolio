import { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { projects } from '../data/projects';

const CATEGORIES = ['Todos', 'Backend / .NET', 'Full Stack', 'Node.js'] as const;

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="proyectos">
      <div className="section-header-row">
        <h2>Proyectos</h2>

        <div className="filter-bar">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid-2col">
        {filteredProjects.map((project) => {
          const mainUrl = project.demoUrl || project.githubUrl;

          return (
            <article key={project.title} className="project-card">
              <a
                href={mainUrl}
                target="_blank"
                rel="noreferrer"
                className="project-overlay-link"
                aria-label={`Abrir ${project.title}`}
              />

              <div className="project-banner">
                {project.imageUrl ? (
                  <img src={project.imageUrl} alt={project.title} />
                ) : (
                  <div className="project-banner-placeholder">
                    <FolderGit2 size={26} />
                    <span>{project.category}</span>
                  </div>
                )}

                <span className="project-open-badge">
                  {project.demoUrl ? 'Abrir página' : 'Abrir repo'}
                  <ArrowUpRight size={13} />
                </span>
              </div>

              <div className="project-body">
                <div className="project-top">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="tags-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-card-secondary"
                  >
                    <Github size={14} />
                    <span>Código</span>
                  </a>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-card-primary"
                    >
                      <ExternalLink size={14} />
                      <span>Ver página</span>
                    </a>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-card-primary"
                    >
                      <ArrowUpRight size={14} />
                      <span>Ir al proyecto</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}