
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Demo statistics — can be connected to live API data later.
  const stats = [
    { title: 'Total Students', value: '1,250', icon: '👨‍🎓', color: 'blue' },
    { title: 'Total Courses', value: '24', icon: '📚', color: 'purple' },
    { title: 'Pending Enrollments', value: '18', icon: '⏳', color: 'orange' },
    { title: 'Contact Messages', value: '32', icon: '✉️', color: 'green' }
  ];

  // Sample records for dashboard preview.
  const recentEnrollments = [
    { id: 1, name: 'Ali Ahmed', email: 'ali@example.com', course: 'Web Development', status: 'Pending' },
    { id: 2, name: 'Sara Khan', email: 'sara@example.com', course: 'Digital Marketing', status: 'Approved' },
    { id: 3, name: 'Usman Ali', email: 'usman@example.com', course: 'Graphic Design', status: 'Pending' },
    { id: 4, name: 'Ayesha Noor', email: 'ayesha@example.com', course: 'Data Science', status: 'Approved' }
  ];

  const menuItems = [
    { label: 'Overview', icon: '📊', path: '/admin', end: true },
    { label: 'Manage Courses', icon: '📚', path: '/admin/courses' },
    { label: 'Enrollments', icon: '📝', path: '/admin/enrollments' },
    { label: 'Students', icon: '👨‍🎓', path: '/admin/students' },
    { label: 'Messages', icon: '✉️', path: '/admin/messages' }
  ];

  function handleLogout() {
    logout();
    navigate('/login');
  }

  function getInitials(name) {
    return name
      ? name.split(' ').map(part => part[0]).join('').toUpperCase()
      : 'A';
  }

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-sidebar-logo">
          SkillNova<span>.</span>
        </Link>

        <div className="admin-user-card">
          <div className="admin-user-avatar">
            {getInitials(user?.name)}
          </div>
          <div className="admin-user-info">
            <strong>{user?.name || 'Administrator'}</strong>
            <span>Administrator</span>
          </div>
        </div>

        <p className="admin-menu-heading">MAIN MENU</p>

        <nav className="admin-sidebar-menu">
          {menuItems.map(item => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.end}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              <span className="admin-menu-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/">← Back to Website</Link>
          <button onClick={handleLogout}>↪ Sign Out</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>SKILLNOVA ACADEMY</span>
            <h2>Admin Dashboard</h2>
          </div>

          <div className="admin-topbar-user">
            <div className="admin-topbar-avatar">
              {getInitials(user?.name)}
            </div>
            <div>
              <strong>{user?.name || 'Administrator'}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <div className="admin-page-content">
          <section className="admin-welcome">
            <div>
              <span>ADMINISTRATION PORTAL</span>
              <h1>Welcome back, {user?.name || 'Admin'}!</h1>
              <p>
                Manage your academy, monitor student activity,
                and keep everything running smoothly.
              </p>
            </div>
            <div className="admin-welcome-icon">🎓</div>
          </section>

          <section className="admin-stats-grid">
            {stats.map((stat, index) => (
              <div className="admin-stat-card" key={index}>
                <div className={`admin-stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="admin-stat-info">
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>
              </div>
            ))}
          </section>

          <section className="admin-quick-actions">
            <div className="admin-section-title">
              <div>
                <h2>Quick Actions</h2>
                <p>Common tasks you can perform.</p>
              </div>
            </div>

            <div className="admin-action-grid">
              <Link to="/admin/courses" className="admin-action-card">
                <span>➕</span>
                <div>
                  <h3>Add New Course</h3>
                  <p>Create and manage academy courses.</p>
                </div>
                <strong>→</strong>
              </Link>

              <Link to="/admin/enrollments" className="admin-action-card">
                <span>📝</span>
                <div>
                  <h3>Review Enrollments</h3>
                  <p>Approve or reject student applications.</p>
                </div>
                <strong>→</strong>
              </Link>

              <Link to="/admin/students" className="admin-action-card">
                <span>👨‍🎓</span>
                <div>
                  <h3>View Students</h3>
                  <p>Manage student accounts and records.</p>
                </div>
                <strong>→</strong>
              </Link>

              <Link to="/admin/messages" className="admin-action-card">
                <span>✉️</span>
                <div>
                  <h3>Check Messages</h3>
                  <p>Read and respond to contact messages.</p>
                </div>
                <strong>→</strong>
              </Link>
            </div>
          </section>

          <section className="admin-recent-section">
            <div className="admin-section-title">
              <div>
                <h2>Recent Enrollments</h2>
                <p>Latest student course applications.</p>
              </div>
              <Link to="/admin/enrollments">View All →</Link>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {recentEnrollments.map(enrollment => (
                    <tr key={enrollment.id}>
                      <td>
                        <div className="admin-student-cell">
                          <strong>{enrollment.name}</strong>
                          <span>{enrollment.email}</span>
                        </div>
                      </td>
                      <td>{enrollment.course}</td>
                      <td>
                        <span className={`admin-status ${enrollment.status.toLowerCase()}`}>
                          {enrollment.status}
                        </span>
                      </td>
                      <td>
                        <Link to="/admin/enrollments" className="admin-review-link">
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="admin-bottom-note">
            <span>💡</span>
            <div>
              <h3>Admin Reminder</h3>
              <p>
                Review pending enrollment applications regularly.
                Students should receive course access only after approval.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
