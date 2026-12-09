
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password,
      });

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error('Invalid login response from server.');
      }

      login(user, token);

      navigate(
        user.role === 'admin' ? '/admin' : '/dashboard'
      );

    } catch (err) {
      console.error('Login failed:', err);

      setError(
        err.response?.data?.message ||
        err.message ||
        'Login failed. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-page">
      <div className="login-container">

        <div className="login-info">
          <span className="login-tag">WELCOME TO SKILLNOVA</span>

          <h1>
            Learn today.<br />
            Lead tomorrow.
          </h1>

          <p>
            Sign in to access your courses, track your progress
            and continue building your future.
          </p>
        </div>

        <div className="login-card">
          <h2>Welcome Back</h2>

          <p className="login-subtitle">
            Enter your account credentials to sign in.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email Address</label>

            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="login-password">Password</label>

            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <p className="login-register">
            Don't have an account?{' '}
            <Link to="/register">Create Account</Link>
          </p>

          <div className="login-demo-info">
            <p>
              Sign in using your registered student account
              or academy administrator credentials.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Login;
