
import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Contact.css';

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(false);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const messageData = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim().toLowerCase(),
      subject: formData.get('subject').trim(),
      message: formData.get('message').trim()
    };

    try {
      setLoading(true);

      const response = await api.post('/messages', messageData);

      if (response.data.success) {
        setSubmitted(true);
        form.reset();
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to send your message. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-label">GET IN TOUCH</span>

          <h1>
            Let's Start a
            <span> Conversation.</span>
          </h1>

          <p>
            Have a question about our courses or learning programs?
            We would love to hear from you. Send us a message and
            let's take the next step together.
          </p>

          <a href="#contact-details" className="contact-hero-btn">
            Contact Our Team →
          </a>
        </div>

        <div className="contact-hero-image">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902"
            alt="Team members working together"
          />

          <div className="contact-image-card">
            <span>💬</span>
            <div>
              <strong>We're Here to Help</strong>
              <p>Let's discuss your learning goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS AND FORM */}
      <section className="contact-container" id="contact-details">

        {/* LEFT SIDE */}
        <div className="contact-info">
          <span className="section-label">
            CONTACT INFORMATION
          </span>

          <h2>We'd Love to Hear From You</h2>

          <p className="contact-description">
            Whether you need course information, enrollment guidance,
            or general assistance, our team is ready to help.
          </p>

          <div className="contact-info-list">

            <div className="contact-info-card">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Our Location</h3>
                <p>Pakistan</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email Address</h3>
                <p>info@skillnova.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Phone Number</h3>
                <p>+92 300 0000000</p>
              </div>
            </div>

          </div>

          <div className="contact-social">
            <h3>Follow Our Journey</h3>

            <p>
              Stay connected with SkillNova Academy.
            </p>

            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                Facebook
              </a>

              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: CONTACT FORM */}
        <div className="contact-form-wrapper">
          <span className="section-label">
            SEND US A MESSAGE
          </span>

          <h2>How Can We Help You?</h2>

          <p className="form-intro">
            Fill out the form below. We look forward to hearing from you.
          </p>

          {submitted && (
            <div className="contact-success" role="status">
              <span>✓</span>
              <div>
                <strong>Thank you for contacting us!</strong>
                <p>
                  Your message has been sent successfully.
                  Our team will review your enquiry.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="contact-error" role="alert">
              {error}
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  minLength="2"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What is your message about?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                minLength="10"
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? 'Sending Message...' : 'Send Message'}
              {!loading && <span> →</span>}
            </button>

            <p className="form-note">
              We respect your privacy. Your information will only
              be used to respond to your enquiry.
            </p>

          </form>
        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="contact-cta">
        <h2>Ready to Start Learning?</h2>

        <p>
          Explore our courses and discover the skills that can
          help you move forward.
        </p>

        <Link to="/courses">
          Explore Our Courses →
        </Link>
      </section>

    </main>
  );
}

export default Contact;
