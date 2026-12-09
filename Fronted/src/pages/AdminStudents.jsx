
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './AdminStudents.css';

function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch students from MongoDB
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/admin/students');
      setStudents(response.data.students || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load students.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Statistics
  const activeCount = students.filter(
    student => student.isActive
  ).length;

  const inactiveCount = students.filter(
    student => !student.isActive
  ).length;

  // Search and filtering
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        student.name?.toLowerCase().includes(search) ||
        student.email?.toLowerCase().includes(search);

      const status = student.isActive ? 'Active' : 'Inactive';

      const matchesFilter =
        activeFilter === 'All' || activeFilter === status;

      return matchesSearch && matchesFilter;
    });
  }, [students, searchTerm, activeFilter]);

  // Format registration date
  const formatDate = date => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Activate or deactivate student
  const toggleStudentStatus = async student => {
    const newStatus = !student.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus ? 'activate' : 'deactivate'
      } ${student.name}'s account?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(student._id);
      setError('');

      const response = await api.patch(
        `/admin/students/${student._id}/status`,
        { isActive: newStatus }
      );

      const updatedStudent = response.data.student;

      setStudents(previous =>
        previous.map(item =>
          item._id === student._id ? updatedStudent : item
        )
      );

      setSelectedStudent(previous =>
        previous?._id === student._id ? updatedStudent : previous
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update student account.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <main className="students-page">
      <header className="students-header">
        <div>
          <span className="students-eyebrow">
            SKILLNOVA ADMINISTRATION
          </span>
          <h1>Manage Students</h1>
          <p>View student records and manage student accounts.</p>
        </div>

        <Link to="/admin" className="students-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      {/* Statistics */}
      <section className="students-stats">
        <div className="students-stat-card">
          <div className="students-stat-icon purple">👨‍🎓</div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
        </div>

        <div className="students-stat-card">
          <div className="students-stat-icon green">✓</div>
          <div>
            <p>Active Students</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="students-stat-card">
          <div className="students-stat-icon orange">⏸</div>
          <div>
            <p>Inactive Students</p>
            <h2>{inactiveCount}</h2>
          </div>
        </div>
      </section>

      {/* Student List */}
      <section className="students-management">
        <div className="students-section-heading">
          <div>
            <h2>Student Records</h2>
            <p>Search and review registered students.</p>
          </div>

          <span className="students-count">
            {filteredStudents.length} Students
          </span>
        </div>

        <div className="students-toolbar">
          <div className="students-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="students-filters">
            {['All', 'Active', 'Inactive'].map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="students-error">
            {error}
            <button onClick={fetchStudents}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="students-loading">
            <div className="students-spinner"></div>
            <p>Loading students...</p>
          </div>
        ) : (
          <div className="students-table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Joined Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map(student => {
                  const status = student.isActive
                    ? 'Active'
                    : 'Inactive';

                  return (
                    <tr key={student._id}>
                      <td>
                        <div className="student-table-info">
                          <div className="student-table-avatar">
                            {student.name?.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <strong>{student.name}</strong>
                            <small>{student.email}</small>
                          </div>
                        </div>
                      </td>

                      <td className="student-course">
                        See Enrollments
                      </td>

                      <td>{formatDate(student.createdAt)}</td>

                      <td>
                        <span
                          className={`student-status ${status.toLowerCase()}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="student-row-actions">
                          <button
                            className="student-view-button"
                            onClick={() => setSelectedStudent(student)}
                          >
                            View
                          </button>

                          <button
                            className="student-toggle-button"
                            disabled={updatingId === student._id}
                            onClick={() => toggleStudentStatus(student)}
                          >
                            {updatingId === student._id
                              ? 'Saving...'
                              : student.isActive
                                ? 'Deactivate'
                                : 'Activate'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredStudents.length === 0 && (
              <div className="students-empty">
                <span>📭</span>
                <h3>No students found</h3>
                <p>Try another search term or filter.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div
          className="student-modal-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="student-modal"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="student-modal-close"
              onClick={() => setSelectedStudent(null)}
            >
              ✕
            </button>

            <div className="student-modal-avatar">
              {selectedStudent.name?.charAt(0).toUpperCase()}
            </div>

            <span className="students-eyebrow">
              STUDENT PROFILE
            </span>

            <h2>{selectedStudent.name}</h2>

            <div className="student-detail-list">
              <div>
                <span>Email</span>
                <strong>{selectedStudent.email}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{selectedStudent.phone || 'Not provided'}</strong>
              </div>

              <div>
                <span>Role</span>
                <strong>{selectedStudent.role}</strong>
              </div>

              <div>
                <span>Registration Date</span>
                <strong>{formatDate(selectedStudent.createdAt)}</strong>
              </div>

              <div>
                <span>Account Status</span>
                <strong>
                  <span
                    className={`student-status ${
                      selectedStudent.isActive ? 'active' : 'inactive'
                    }`}
                  >
                    {selectedStudent.isActive ? 'Active' : 'Inactive'}
                  </span>
                </strong>
              </div>
            </div>

            <button
              className="student-modal-action"
              disabled={updatingId === selectedStudent._id}
              onClick={() => toggleStudentStatus(selectedStudent)}
            >
              {updatingId === selectedStudent._id
                ? 'Please wait...'
                : selectedStudent.isActive
                  ? 'Deactivate Student'
                  : 'Activate Student'}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default AdminStudents;
