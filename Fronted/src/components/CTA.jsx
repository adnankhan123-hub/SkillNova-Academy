import { Link } from 'react-router-dom';
import './CTA.css';

function CTA() {
  return (
    <section className="cta-section">

      <div className="cta-content">

        <span>START YOUR JOURNEY TODAY</span>

        <h2>
          Ready to Build Your Future?
        </h2>

        <p>
          Take the next step towards your goals.
          Explore our courses and start developing
          valuable digital skills.
        </p>

        <div className="cta-buttons">
          <Link to="/courses" className="cta-primary-btn">
            Explore Courses
          </Link>

          <Link to="/contact" className="cta-secondary-btn">
            Contact Us
          </Link>
        </div>

      </div>

    </section>
  );
}

export default CTA;