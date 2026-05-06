import { references } from '../../data/references';
import './References.css';

export const References = () => {
  return (
    <section id="references" className="references">
      <div className="references-container">
        <div className="section-header">
          <h2>Our Projects</h2>
          <p>Successful projects and satisfied clients worldwide</p>
        </div>

        <div className="references-grid">
          {references.map((project) => (
            <div key={project.id} className="reference-card">
              <div className="reference-image">{project.image}</div>
              <div className="reference-content">
                <h3>{project.title}</h3>
                <p className="client-name">Client: {project.client}</p>
                <p className="description">{project.description}</p>
                <div className="technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="result">
                  <strong>Result:</strong> {project.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
