
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate('/');
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          Skill<span>Nova</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/courses" onClick={closeMenu}>Courses</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          {!isLoggedIn && (
            <div className="navbar-auth-mobile">
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/register" onClick={closeMenu}>Register</Link>
            </div>
          )}
        </nav>

        <div className="navbar-actions">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="navbar-login">
                Login
              </Link>
              <Link to="/register" className="navbar-register">
                Get Started
              </Link>
            </>
          ) : (
            <>
              <span className="navbar-user">
                Hi, {user?.name?.split(' ')[0]}
              </span>

              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="navbar-dashboard"
              >
                {isAdmin ? 'Admin Panel' : 'My Dashboard'}
              </Link>

              <button
                className="navbar-logout"
                onClick={handleLogout}
              >
                Sign Out
              </button>
            </>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;
