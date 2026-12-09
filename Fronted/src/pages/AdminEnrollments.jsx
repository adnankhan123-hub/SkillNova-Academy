
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './AdminEnrollments.css';

function AdminEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchEnrollments = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/enrollments');

      setEnrollments(response.data.enrollments || []);
    } catch (err) {
      console.error('Failed to fetch enrollments:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load enrollment applications. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  const totalEnrollments = enrollments.length;

  const pendingCount = enrollments.filter(
    item => item.status === 'Pending'
  ).length;

  const approvedCount = enrollments.filter(
    item => item.status === 'Approved'
  ).length;

  const rejectedCount = enrollments.filter(
    item => item.status === 'Rejected'
  ).length;

  const filteredEnrollments = enrollments.filter(enrollment => {
    const search = searchTerm.toLowerCase();

    const studentName = enrollment.studentName || '';
    const email = enrollment.email || '';
    const courseName =
      enrollment.course?.title ||
      enrollment.course ||
      '';

    const matchesSearch =
      studentName.toLowerCase().includes(search) ||
      email.toLowerCase().includes(search) ||
      String(courseName).toLowerCase().includes(search);

    const matchesFilter =
      activeFilter === 'All' ||
      enrollment.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const updateStatus = async (id, newStatus) => {
    const enrollment = enrollments.find(
      item => item._id === id
    );

    if (!enrollment || enrollment.status !== 'Pending') {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus.toLowerCase()} this application?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(id);
      setActionError('');

      const response = await api.patch(
        `/enrollments/${id}`,
        { status: newStatus }
      );

      const updatedEnrollment =
        response.data.enrollment ||
        response.data.data;

      if (updatedEnrollment) {
        setEnrollments(previous =>
          previous.map(item =>
            item._id === id ? updatedEnrollment : item
          )
        );

        setSelectedEnrollment(previous =>
          previous?._id === id
            ? updatedEnrollment
            : previous
        );
      } else {
        await fetchEnrollments();

        setSelectedEnrollment(previous => {
          if (previous?._id !== id) return previous;

          return { ...previous, status: newStatus };
        });
      }
    } catch (err) {
      console.error('Failed to update enrollment:', err);

      setActionError(
        err.response?.data?.message ||
        'Unable to update this application. Please try again.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getCourseName = (enrollment) => {
    if (enrollment.course && typeof enrollment.course === 'object') {
      return enrollment.course.title || 'Course unavailable';
    }

    return 'Course unavailable';
  };

  return (
    <main className="enrollments-page">
      <header className="enrollments-header">
        <div>
          <span className="enrollments-eyebrow">
            SKILLNOVA ADMINISTRATION
          </span>

          <h1>Manage Enrollments</h1>

          <p>
            Review student applications and manage course admissions.
          </p>
        </div>

        <Link to="/admin" className="enrollments-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      <section className="enrollment-stats">
        <div className="enrollment-stat-card">
          <div className="enrollment-stat-icon purple">📋</div>
          <div>
            <p>Total Applications</p>
            <h2>{totalEnrollments}</h2>
          </div>
        </div>

        <div className="enrollment-stat-card">
          <div className="enrollment-stat-icon orange">⏳</div>
          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="enrollment-stat-card">
          <div className="enrollment-stat-icon green">✓</div>
          <div>
            <p>Approved</p>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="enrollment-stat-card">
          <div className="enrollment-stat-icon red">✕</div>
          <div>
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
          </div>
        </div>
      </section>

      <section className="enrollment-management">
        <div className="enrollment-management-heading">
          <div>
            <h2>Student Applications</h2>
            <p>
              Review and manage submitted enrollment requests.
            </p>
          </div>

          <span className="enrollment-record-count">
            {filteredEnrollments.length} Applications
          </span>
        </div>

        <div className="enrollment-toolbar">
          <div className="enrollment-search">
            <span>🔍</span>

            <input
              type="text"
              placeholder="Search student or course..."
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="enrollment-filters">
            {['All', 'Pending', 'Approved', 'Rejected'].map(filter => (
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

        {loading ? (
          <div className="enrollment-feedback">
            <div className="enrollment-spinner"></div>
            <p>Loading enrollment applications...</p>
          </div>
        ) : error ? (
          <div className="enrollment-feedback">
            <p className="enrollment-error">{error}</p>
            <button
              className="enrollment-retry-button"
              onClick={fetchEnrollments}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {actionError && (
              <p className="enrollment-error enrollment-action-error">
                {actionError}
              </p>
            )}

            <div className="enrollment-table-wrapper">
              <table className="enrollment-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEnrollments.map(enrollment => (
                    <tr key={enrollment._id}>
                      <td>
                        <div className="enrollment-student-cell">
                          <div className="enrollment-avatar">
                            {(enrollment.studentName || 'S')
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <strong>{enrollment.studentName}</strong>
                            <small>{enrollment.email}</small>
                          </div>
                        </div>
                      </td>

                      <td className="enrollment-course-cell">
                        {getCourseName(enrollment)}
                      </td>

                      <td>{formatDate(enrollment.createdAt)}</td>

                      <td>
                        <span
                          className={`enrollment-status ${
                            (enrollment.status || '').toLowerCase()
                          }`}
                        >
                          {enrollment.status}
                        </span>
                      </td>

                      <td>
                        <div className="enrollment-actions">
                          <button
                            className="view-enrollment-button"
                            onClick={() => setSelectedEnrollment(enrollment)}
                          >
                            View
                          </button>

                          {enrollment.status === 'Pending' && (
                            <>
                              <button
                                className="approve-enrollment-button"
                                title="Approve application"
                                disabled={updatingId === enrollment._id}
                                onClick={() =>
                                  updateStatus(enrollment._id, 'Approved')
                                }
                              >
                                ✓
                              </button>

                              <button
                                className="reject-enrollment-button"
                                title="Reject application"
                                disabled={updatingId === enrollment._id}
                                onClick={() =>
                                  updateStatus(enrollment._id, 'Rejected')
                                }
                              >
                                ✕
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredEnrollments.length === 0 && (
                <div className="enrollment-empty">
                  <span>📭</span>
                  <h3>No applications found</h3>
                  <p>Try changing your search or filter.</p>
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {selectedEnrollment && (
        <div
          className="enrollment-modal-overlay"
          onClick={() => setSelectedEnrollment(null)}
        >
          <div
            className="enrollment-modal"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="enrollment-modal-close"
              onClick={() => setSelectedEnrollment(null)}
            >
              ✕
            </button>

            <span className="enrollments-eyebrow">
              APPLICATION DETAILS
            </span>

            <h2>{selectedEnrollment.studentName}</h2>

            <div className="enrollment-detail-list">
              <div>
                <span>Email Address</span>
                <strong>{selectedEnrollment.email}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{selectedEnrollment.phone || 'Not provided'}</strong>
              </div>

              <div>
                <span>Selected Course</span>
                <strong>{getCourseName(selectedEnrollment)}</strong>
              </div>

              <div>
                <span>Application Date</span>
                <strong>{formatDate(selectedEnrollment.createdAt)}</strong>
              </div>

              <div>
                <span>Application Status</span>
                <strong>
                  <span
                    className={`enrollment-status ${
                      (selectedEnrollment.status || '').toLowerCase()
                    }`}
                  >
                    {selectedEnrollment.status}
                  </span>
                </strong>
              </div>

              <div className="enrollment-message-detail">
                <span>Student Message</span>
                <p>
                  {selectedEnrollment.message || 'No message provided.'}
                </p>
              </div>
            </div>

            {selectedEnrollment.status === 'Pending' ? (
              <div className="enrollment-modal-actions">
                <button
                  className="modal-approve-button"
                  disabled={updatingId === selectedEnrollment._id}
                  onClick={() =>
                    updateStatus(selectedEnrollment._id, 'Approved')
                  }
                >
                  ✓ Approve Application
                </button>

                <button
                  className="modal-reject-button"
                  disabled={updatingId === selectedEnrollment._id}
                  onClick={() =>
                    updateStatus(selectedEnrollment._id, 'Rejected')
                  }
                >
                  ✕ Reject Application
                </button>
              </div>
            ) : (
              <p className="enrollment-final-message">
                This application has already been reviewed.
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default AdminEnrollments;
