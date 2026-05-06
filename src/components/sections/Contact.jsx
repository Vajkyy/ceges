import { company } from '../../data/company';
import './Contact.css';

export const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Let's start your next project together</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div>
                <h4>Email</h4>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📱</div>
              <div>
                <h4>Phone</h4>
                <a href={`tel:${company.phone}`}>{company.phone}</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">🌐</div>
              <div>
                <h4>Follow Us</h4>
                <div className="social-links">
                  <a href={company.social.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href={company.social.twitter} target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your name" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your email" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  placeholder="Your message"
                  rows="5"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
