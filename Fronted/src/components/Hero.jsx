
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          YOUR FUTURE STARTS HERE
        </span>

        <h1>
          Learn Digital Skills.
          <span> Build Your Future.</span>
        </h1>

        <p>
          Unlock your potential with professional courses,
          expert instructors and practical learning
          designed to help you succeed in the digital world.
        </p>

        <div className="hero-buttons">
          <Link to="/courses" className="hero-primary-btn">
            Explore Courses
          </Link>

          <Link to="/about" className="hero-secondary-btn">
            Discover More
          </Link>
        </div>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Students learning together"
        />
      </div>

    </section>
  );
}

export default Hero;
