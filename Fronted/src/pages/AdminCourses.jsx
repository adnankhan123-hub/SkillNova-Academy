
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './AdminCourses.css';

const emptyCourse = {
  title: '',
  category: 'Development',
  instructor: '',
  duration: '',
  level: 'Beginner',
  price: '',
  image: '',
  description: ''
};

const categories = [
  'Development',
  'Marketing',
  'Data Science',
  'Design',
  'Technology'
];

function AdminCourses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyCourse);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');

  async function fetchCourses() {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/courses');
      const courseList = response.data.courses;

      setCourses(Array.isArray(courseList) ? courseList : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load courses. Please check your backend connection.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const title = course.title || '';
      const instructor = course.instructor || '';
      const category = course.category || '';

      const matchesSearch =
        title.toLowerCase().includes(search.toLowerCase()) ||
        instructor.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === 'All' || category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [courses, search, categoryFilter]);

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function openAddForm() {
    setEditingId(null);
    setFormData({ ...emptyCourse });
    setFormError('');
    setShowForm(true);
  }

  function openEditForm(course) {
    setEditingId(course._id);

    setFormData({
      title: course.title || '',
      category: course.category || 'Development',
      instructor: course.instructor || '',
      duration: course.duration || '',
      level: course.level || 'Beginner',
      price: course.price ?? '',
      image: course.image || '',
      description: course.description || ''
    });

    setFormError('');
    setShowForm(true);
  }

  function closeForm() {
    if (saving) return;

    setShowForm(false);
    setEditingId(null);
    setFormData({ ...emptyCourse });
    setFormError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError('');

      const courseToSave = {
        ...formData,
        title: formData.title.trim(),
        instructor: formData.instructor.trim(),
        duration: formData.duration.trim(),
        price: Number(formData.price),
        image: formData.image.trim(),
        description: formData.description.trim()
      };

      if (editingId) {
        await api.put(`/courses/${editingId}`, courseToSave);
      } else {
        await api.post('/courses', courseToSave);
      }

      closeForm();
      await fetchCourses();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
        'Unable to save the course. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(courseId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this course? This action cannot be undone.'
    );

    if (!confirmed) return;

    try {
      setDeletingId(courseId);
      setError('');

      await api.delete(`/courses/${courseId}`);

      setCourses(previous =>
        previous.filter(course => course._id !== courseId)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete this course. Please try again.'
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="admin-courses-page">

      <button
        type="button"
        className="back-to-dashboard-btn"
        onClick={() => navigate('/admin')}
      >
        <span>←</span> Back to Dashboard
      </button>

      <section className="admin-courses-heading">
        <div className="admin-courses-title">
          <span className="admin-courses-eyebrow">
            ACADEMY MANAGEMENT
          </span>

          <h1>Manage Courses</h1>

          <p>Add, update, search and manage your academy courses.</p>
        </div>

        <button
          type="button"
          className="add-course-btn"
          onClick={openAddForm}
          disabled={loading}
        >
          <span>+</span> Add New Course
        </button>
      </section>

      <section className="course-management-stats">
        <div>
          <span>📚</span>
          <div>
            <p>Total Courses</p>
            <h3>{courses.length}</h3>
          </div>
        </div>

        <div>
          <span>🔍</span>
          <div>
            <p>Search Results</p>
            <h3>{filteredCourses.length}</h3>
          </div>
        </div>
      </section>

      <section className="course-management-panel">
        <div className="course-management-toolbar">
          <div>
            <h2>All Courses</h2>
            <p>Manage the courses offered by SkillNova Academy.</p>
          </div>

          <div className="course-management-filters">
            <input
              type="search"
              placeholder="Search title or instructor..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            <select
              value={categoryFilter}
              onChange={event => setCategoryFilter(event.target.value)}
            >
              <option value="All">All Categories</option>

              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="admin-courses-error">
            <p>{error}</p>
            <button onClick={fetchCourses}>Try Again</button>
          </div>
        )}

        {loading ? (
          <div className="admin-courses-loading">
            <div className="admin-courses-spinner"></div>
            <p>Loading courses from database...</p>
          </div>
        ) : (
          <div className="admin-courses-table-wrapper">
            <table className="admin-courses-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Instructor</th>
                  <th>Category</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCourses.map(course => (
                  <tr key={course._id}>
                    <td>
                      <div className="managed-course-info">
                        {course.image ? (
                          <img
                            src={course.image}
                            alt={course.title}
                          />
                        ) : (
                          <div className="managed-course-placeholder">
                            📚
                          </div>
                        )}

                        <div>
                          <strong>{course.title}</strong>
                          <small>{course.level}</small>
                        </div>
                      </div>
                    </td>

                    <td>{course.instructor}</td>

                    <td>
                      <span className="managed-course-category">
                        {course.category}
                      </span>
                    </td>

                    <td>{course.duration}</td>

                    <td>
                      Rs. {Number(course.price || 0).toLocaleString()}
                    </td>

                    <td>
                      <div className="managed-course-actions">
                        <button
                          className="edit-course-btn"
                          onClick={() => openEditForm(course)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-course-btn"
                          onClick={() => handleDelete(course._id)}
                          disabled={deletingId === course._id}
                        >
                          {deletingId === course._id
                            ? 'Deleting...'
                            : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCourses.length === 0 && (
              <div className="no-courses-found">
                <span>🔎</span>
                <h3>No courses found</h3>

                <p>
                  {courses.length === 0
                    ? 'No courses have been added yet.'
                    : 'Try changing your search or category filter.'}
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {showForm && (
        <div className="course-form-overlay">
          <section className="course-form-modal">
            <div className="course-form-heading">
              <div>
                <span>COURSE INFORMATION</span>

                <h2>
                  {editingId ? 'Edit Course' : 'Add New Course'}
                </h2>
              </div>

              <button
                type="button"
                className="close-course-form"
                onClick={closeForm}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            {formError && (
              <div className="admin-courses-error">
                <p>{formError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="course-form-grid">
                <label>
                  Course Title
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter course title"
                    required
                  />
                </label>

                <label>
                  Instructor
                  <input
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleInputChange}
                    placeholder="Enter instructor name"
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    {categories.map(item => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Duration
                  <input
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g. 3 Months"
                    required
                  />
                </label>

                <label>
                  Level
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleInputChange}
                    required
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>

                <label>
                  Price (PKR)
                  <input
                    type="number"
                    name="price"
                    min="0"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="Enter course price"
                    required
                  />
                </label>

                <label className="course-form-full">
                  Course Image URL
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/course-image.jpg"
                  />
                </label>

                <label className="course-form-full">
                  Course Description
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe what students will learn..."
                    rows="4"
                    required
                  />
                </label>
              </div>

              <div className="course-form-actions">
                <button
                  type="button"
                  className="cancel-course-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-course-btn"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : 'Add Course'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default AdminCourses;
