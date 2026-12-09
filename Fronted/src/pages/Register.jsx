
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      const response = await api.post('/auth/register', {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password
      });

      if (response.data.success) {
        setSuccess(
          'Your student account has been created successfully. You can now log in.'
        );

        setFormData({
          name: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: ''
        });
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="register-page">
      <div className="register-container">

        <div className="register-info">
          <span className="register-tag">
            START YOUR JOURNEY
          </span>

          <h1>
            Build your skills.
            <br />
            Create your future.
          </h1>

          <p>
            Join SkillNova Academy and take the next step
            towards your professional goals.
          </p>

          <div className="register-benefits">
            <div>
              <span>✓</span>
              Access professional courses
            </div>

            <div>
              <span>✓</span>
              Track your learning progress
            </div>

            <div>
              <span>✓</span>
              Manage your enrollment applications
            </div>
          </div>
        </div>

        <div className="register-card">
          <h2>Create Your Account</h2>

          <p className="register-subtitle">
            Complete the form to register as a student.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="8"
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength="8"
              required
            />

            {error && (
              <p className="register-error">{error}</p>
            )}

            {success && (
              <div className="register-success">
                <p>{success}</p>

                <button
                  type="button"
                  onClick={() => navigate('/login')}
                >
                  Go to Login
                </button>
              </div>
            )}

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Student Account'}
            </button>
          </form>

          <p className="register-login">
            Already have an account?{' '}
            <Link to="/login">Sign In</Link>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Register;
