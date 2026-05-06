import { company } from '../../data/company';
import './Hero.css';

export const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Transform Your Vision Into <span className="gradient-text">Reality</span>
          </h1>
          <p className="hero-subtitle">
            {company.tagline}
          </p>
          <p className="hero-description">
            {company.description}
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('services')}
            >
              Explore Services
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('references')}
            >
              View Projects
            </button>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>
    </section>
  );
};
