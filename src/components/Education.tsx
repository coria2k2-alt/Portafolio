import { ExternalLink } from 'lucide-react';
import { certifications } from '../data/certifications';

export function Education() {
  return (
    <section id="certificaciones">
      <h2 className="section-gold-title">Certificaciones y Formación</h2>

      <div className="cert-list">
        {certifications.map((cert) => (
          <article key={cert.title} className="cert-item">
            <div className="cert-main">
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-link"
                >
                  <span>Ver el certificado</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            <span className="cert-date">{cert.date}</span>
          </article>
        ))}
      </div>
    </section>
  );
}