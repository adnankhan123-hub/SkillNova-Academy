
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './StudentDashboard.css';

function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Overview');
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch this student's enrollments from MongoDB
  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/enrollments/my');

      setEnrollments(response.data.enrollments || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to load your enrollments.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const approvedCourses = enrollments.filter(
    item => item.status === 'Approved'
  );

  const pendingCourses = enrollments.filter(
    item => item.status === 'Pending'
  );

  const rejectedCourses = enrollments.filter(
    item => item.status === 'Rejected'
  );

  function handleLogout() {
    logout();
    navigate('/login');
  }

  function getInitials(name) {
    return name
      ? name.split(' ').map(part => part[0]).join('').toUpperCase()
      : 'S';
  }

  function formatDate(date) {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function getCourseTitle(item) {
    return item.course?.title || 'Course no longer available';
  }

  function getInstructor(item) {
    return item.course?.instructor || 'Not specified';
  }

  function renderOverview() {
    return (
      <>
        <div className="student-welcome">
          <div>
            <span>STUDENT PORTAL</span>
            <h1>Welcome back, {user?.name || 'Student'}!</h1>
            <p>Continue learning and keep moving towards your goals.</p>
          </div>
          <div className="student-welcome-icon">🎓</div>
        </div>

        <div className="student-stats">
          <div className="student-stat-card">
            <span>📚</span>
            <h2>{enrollments.length}</h2>
            <p>Total Enrollments</p>
          </div>

          <div className="student-stat-card">
            <span>✅</span>
            <h2>{approvedCourses.length}</h2>
            <p>Approved Courses</p>
          </div>

          <div className="student-stat-card">
            <span>⏳</span>
            <h2>{pendingCourses.length}</h2>
            <p>Pending Requests</p>
          </div>

          <div className="student-stat-card">
            <span>❌</span>
            <h2>{rejectedCourses.length}</h2>
            <p>Rejected Requests</p>
          </div>
        </div>

        <div className="student-content-card">
          <div className="student-section-heading">
            <div>
              <h2>Recently Enrolled Courses</h2>
              <p>Check the status of your course applications.</p>
            </div>

            <button onClick={() => setActiveTab('Enrollments')}>
              View All
            </button>
          </div>

          {loading ? (
            <p className="student-empty">Loading enrollments...</p>
          ) : enrollments.length > 0 ? (
            <div className="student-table-wrapper">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Instructor</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {enrollments.slice(0, 5).map(item => (
                    <tr key={item._id}>
                      <td>{getCourseTitle(item)}</td>
                      <td>{getInstructor(item)}</td>
                      <td>{formatDate(item.createdAt)}</td>
                      <td>
                        <span className={`student-status ${(item.status || 'Pending').toLowerCase()}`}>
                          {item.status || 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="student-empty">
              You have not enrolled in any courses yet.
            </p>
          )}
        </div>
      </>
    );
  }

  function renderCourses() {
    return (
      <div className="student-content-card">
        <div className="student-section-heading">
          <div>
            <h2>My Courses</h2>
            <p>Only approved courses are available for learning.</p>
          </div>

          <Link to="/courses">Explore Courses</Link>
        </div>

        {loading ? (
          <p className="student-empty">Loading your courses...</p>
        ) : approvedCourses.length > 0 ? (
          <div className="student-course-grid">
            {approvedCourses.map(item => (
              <div className="student-course-card" key={item._id}>
                <div className="student-course-icon">📘</div>

                <span className="student-status approved">
                  Approved
                </span>

                <h3>{getCourseTitle(item)}</h3>
                <p>Instructor: {getInstructor(item)}</p>
                <p>Category: {item.course?.category || 'Not specified'}</p>

                <button
                  className="student-primary-button"
                  onClick={() =>
                    alert('The course learning area will be connected later.')
                  }
                >
                  Start Learning
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="student-empty">
            You do not have any approved courses yet.
          </p>
        )}
      </div>
    );
  }

  function renderEnrollments() {
    return (
      <div className="student-content-card">
        <div className="student-section-heading">
          <div>
            <h2>My Enrollments</h2>
            <p>Track the approval status of your applications.</p>
          </div>
        </div>

        {loading ? (
          <p className="student-empty">Loading enrollments...</p>
        ) : enrollments.length > 0 ? (
          <div className="student-enrollment-list">
            {enrollments.map(item => (
              <div className="student-enrollment-item" key={item._id}>
                <div>
                  <h3>{getCourseTitle(item)}</h3>
                  <p>Instructor: {getInstructor(item)}</p>
                  <small>
                    Applied: {formatDate(item.createdAt)}
                  </small>

                  <small>
                    {item.status === 'Approved' &&
                      'Your enrollment is approved. You can access this course.'}

                    {item.status === 'Pending' &&
                      'Your application is waiting for admin approval.'}

                    {item.status === 'Rejected' &&
                      'Your application was not approved.'}
                  </small>
                </div>

                <span className={`student-status ${(item.status || 'Pending').toLowerCase()}`}>
                  {item.status || 'Pending'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="student-empty">
            You have not submitted any enrollment applications yet.
          </p>
        )}
      </div>
    );
  }

  function renderProfile() {
    return (
      <div className="student-content-card">
        <div className="student-section-heading">
          <div>
            <h2>My Profile</h2>
            <p>Your account information.</p>
          </div>
        </div>

        <div className="student-profile">
          <div className="student-profile-avatar">
            {getInitials(user?.name)}
          </div>

          <div className="student-profile-details">
            <div>
              <span>Full Name</span>
              <strong>{user?.name || 'Student'}</strong>
            </div>

            <div>
              <span>Email Address</span>
              <strong>{user?.email || 'Not available'}</strong>
            </div>

            <div>
              <span>Phone Number</span>
              <strong>{user?.phone || 'Not provided'}</strong>
            </div>

            <div>
              <span>Account Role</span>
              <strong>Student</strong>
            </div>

            <div>
              <span>Account Status</span>
              <strong className="student-active-label">Active</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { label: 'Overview', icon: '🏠' },
    { label: 'My Courses', icon: '📚' },
    { label: 'Enrollments', icon: '📝' },
    { label: 'My Profile', icon: '👤' }
  ];

  return (
    <div className="student-dashboard">
      <aside className="student-sidebar">
        <Link to="/" className="student-sidebar-logo">
          SkillNova<span>.</span>
        </Link>

        <div className="student-sidebar-user">
          <div className="student-user-avatar">
            {getInitials(user?.name)}
          </div>

          <div>
            <strong>{user?.name || 'Student'}</strong>
            <span>Student Account</span>
          </div>
        </div>

        <p className="student-menu-label">MAIN MENU</p>

        <nav className="student-sidebar-menu">
          {menuItems.map(item => (
            <button
              key={item.label}
              className={activeTab === item.label ? 'active' : ''}
              onClick={() => setActiveTab(item.label)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="student-sidebar-bottom">
          <Link to="/">← Back to Website</Link>
          <button onClick={handleLogout}>↪ Sign Out</button>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <span>SKILLNOVA ACADEMY</span>
            <h2>{activeTab}</h2>
          </div>

          <div className="student-topbar-user">
            <div className="student-topbar-avatar">
              {getInitials(user?.name)}
            </div>

            <div>
              <strong>{user?.name || 'Student'}</strong>
              <span>Student</span>
            </div>
          </div>
        </header>

        <div className="student-page-content">
          {error && (
            <div className="student-error">
              <span>{error}</span>
              <button onClick={fetchEnrollments}>Retry</button>
            </div>
          )}

          {activeTab === 'Overview' && renderOverview()}
          {activeTab === 'My Courses' && renderCourses()}
          {activeTab === 'Enrollments' && renderEnrollments()}
          {activeTab === 'My Profile' && renderProfile()}
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
