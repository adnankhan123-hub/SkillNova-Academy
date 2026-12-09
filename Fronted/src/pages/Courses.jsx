
import { useEffect, useState } from 'react';
import './Courses.css';

import api from '../services/api';
import CourseCard from '../components/CourseCard';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch courses from the backend
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/courses');

      const fetchedCourses = response.data.courses || [];

      // Convert MongoDB _id into the id expected by the frontend
      const formattedCourses = fetchedCourses.map((course) => ({
        ...course,
        id: course._id,
      }));

      setCourses(formattedCourses);
    } catch (err) {
      console.error('Failed to fetch courses:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load courses. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Build categories using the courses received from MongoDB
  const categories = [
    'All',
    ...new Set(courses.map((course) => course.category).filter(Boolean)),
  ];

  // Search and filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      (course.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (course.instructor || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (course.category || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (course.description || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      course.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="courses-page">

      <section className="courses-hero">
        <div className="courses-hero-content">
          <span className="courses-label">EXPLORE YOUR POTENTIAL</span>

          <h1>
            Discover Courses That
            <span> Shape Your Future.</span>
          </h1>

          <p>
            Learn in-demand skills, gain practical knowledge,
            and take the next step towards your professional goals.
          </p>

          <div className="courses-hero-info">
            <div>
              <strong>Expert</strong>
              <span>Instructors</span>
            </div>

            <div>
              <strong>Practical</strong>
              <span>Learning</span>
            </div>

            <div>
              <strong>Flexible</strong>
              <span>Programs</span>
            </div>
          </div>
        </div>

        <div className="courses-hero-decoration">
          <div className="decoration-card">
            <span>🎓</span>
            <h3>Learn Something New</h3>
            <p>Your journey starts here.</p>
          </div>
        </div>
      </section>

      <section className="courses-listing">

        <div className="listing-heading">
          <div>
            <span>OUR PROGRAMS</span>
            <h2>Explore Our Courses</h2>
            <p>Find the right learning program for your future.</p>
          </div>

          <div className="course-count">
            <strong>
              {String(filteredCourses.length).padStart(2, '0')}
            </strong>
            <span>Courses Found</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="courses-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search courses, instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filters */}
        <div className="course-categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                selectedCategory === category ? 'active' : ''
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="courses-status">
            <div className="courses-spinner"></div>
            <h3>Loading courses...</h3>
            <p>Please wait while we fetch our courses.</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="courses-status courses-error">
            <h3>Something went wrong!</h3>
            <p>{error}</p>
            <button type="button" onClick={fetchCourses}>
              Try Again
            </button>
          </div>
        )}

        {/* Course Cards */}
        {!loading && !error && (
          filteredCourses.length > 0 ? (
            <div className="courses-grid">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="no-courses">
              <h3>No courses found!</h3>
              <p>
                {courses.length === 0
                  ? 'No courses have been added yet.'
                  : 'Try another search term or select a different category.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
              >
                Clear Filters
              </button>
            </div>
          )
        )}

      </section>
    </main>
  );
}

export default Courses;
