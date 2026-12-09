
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Enrollment.css';

function Enrollment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user, isLoggedIn, isStudent } = useAuth();

  const [course, setCourse] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (!isLoggedIn || !isStudent) {
      navigate('/login');
      return;
    }

    const fetchCourse = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/courses/${id}`);

        setCourse(response.data.course);
      } catch (err) {
        console.error('Failed to fetch course:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load this course.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id, isLoggedIn, isStudent, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!course) {
      setError('Course information is not available.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const response = await api.post('/enrollments', {
        course: course._id,
        message: message.trim(),
      });

      setSuccess(response.data.enrollment);

    } catch (err) {
      console.error('Enrollment failed:', err);

      setError(
        err.response?.data?.message ||
        'Failed to submit enrollment. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isLoggedIn || !isStudent) {
    return (
      <div className="enrollment-container">
        <h2>Please log in as a student.</h2>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="enrollment-container">
        <div className="enrollment-spinner"></div>
        <h2>Loading Course...</h2>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="enrollment-container">
        <h2>Course Not Found</h2>
        <p>{error || 'This course could not be found.'}</p>
        <Link to="/courses">Back to Courses</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="enrollment-container">
        <div className="enrollment-success">
          <div className="enrollment-success-icon">✓</div>

          <h2>Enrollment Submitted!</h2>

          <p>
            Your application for <strong>{course.title}</strong> has
            been successfully submitted.
          </p>

          <div className="enrollment-status">
            <span>Application Status</span>
            <strong>{success.status}</strong>
          </div>

          <p>
            Your application is waiting for admin approval.
            You will get course access after it is approved.
          </p>

          <Link to="/dashboard">
            Go to Student Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="enrollment-page">
      <div className="enrollment-card">

        <span className="enrollment-label">
          JOIN OUR PROGRAM
        </span>

        <h1>Enroll in This Course</h1>

        <p className="enrollment-description">
          Review your information and submit your course application.
        </p>

        <div className="selected-course">
          <span>Selected Course</span>
          <h3>{course.title}</h3>
          <strong>
            Rs. {(course.price ?? 0).toLocaleString()}
          </strong>
        </div>

        <div className="enrollment-student-info">
          <h3>Student Information</h3>

          <div>
            <span>Full Name</span>
            <strong>{user?.name}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{user?.email}</strong>
          </div>

          <p>
            Your registered account information will be used
            for this application.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="message">
            Message (Optional)
          </label>

          <textarea
            id="message"
            placeholder="Tell us why you are interested in this course..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows="4"
            maxLength="500"
          />

          {error && (
            <p className="enrollment-error">{error}</p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Enrollment'}
          </button>
        </form>

        <Link
          to={`/courses/${course._id}`}
          className="back-course"
        >
          ← Back to Course Details
        </Link>

      </div>
    </main>
  );
}

export default Enrollment;
