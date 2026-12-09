
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Academy Information */}
        <div className="footer-column footer-about">
          <h2>SkillNova</h2>

          <p>
            Empowering students with practical digital skills
            and professional learning opportunities.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Courses */}
        <div className="footer-column">
          <h3>Our Courses</h3>

          <Link to="/courses">Digital Marketing</Link>
          <Link to="/courses">Web Development</Link>
          <Link to="/courses">Graphic Designing</Link>
        </div>

        {/* Contact Information */}
        <div className="footer-column">
          <h3>Contact Information</h3>

          <p>Email: info@skillnova.com</p>
          <p>Phone: +92 300 0000000</p>
          <p>Location: Pakistan</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} SkillNova Academy.
          All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
