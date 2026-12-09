
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import './CourseDetails.css';

function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
        'Unable to load this course. Please try again.'
      );

      setCourse(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="course-details-status">
        <div className="course-details-spinner"></div>
        <h2>Loading Course...</h2>
        <p>Please wait while we fetch course information.</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>
        <p>{error || 'Sorry, we could not find this course.'}</p>
        <Link to="/courses">Back to Courses</Link>

        {error && (
          <button onClick={fetchCourse} className="course-retry-button">
            Try Again
          </button>
        )}
      </div>
    );
  }

  return (
    <main className="course-details-page">

      <section className="course-details-hero">
        <div className="course-details-content">

          <Link to="/courses" className="back-to-courses">
            ← Back to Courses
          </Link>

          <span className="details-category">
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <p>{course.description}</p>

          <div className="details-meta">
            <span>⏱ {course.duration}</span>
            <span>📊 {course.level}</span>
            <span>★ {course.rating ?? 0} Rating</span>
          </div>

          <h2 className="details-price">
            Rs. {(course.price ?? 0).toLocaleString()}
          </h2>

          <Link
            to={`/courses/${course._id}/enroll`}
            className="enroll-button"
          >
            Enroll Now
          </Link>

        </div>

        <div className="course-details-image">
          {course.image ? (
            <img src={course.image} alt={course.title} />
          ) : (
            <div className="course-details-image-placeholder">
              🎓
            </div>
          )}
        </div>
      </section>

      <section className="course-details-information">

        <div className="course-about">
          <span>COURSE OVERVIEW</span>
          <h2>About This Course</h2>
          <p>{course.description}</p>
        </div>

        <div className="course-instructor-card">
          <span>YOUR INSTRUCTOR</span>
          <h3>{course.instructor}</h3>
          <p>
            Learn from an instructor and develop practical skills
            through this learning program.
          </p>
        </div>

        <div className="course-facts">

          <div>
            <span>Duration</span>
            <strong>{course.duration}</strong>
          </div>

          <div>
            <span>Skill Level</span>
            <strong>{course.level}</strong>
          </div>

          <div>
            <span>Enrolled Students</span>
            <strong>
              {(course.students ?? 0).toLocaleString()}
            </strong>
          </div>

          <div>
            <span>Course Rating</span>
            <strong>★ {course.rating ?? 0}</strong>
          </div>

        </div>
      </section>

    </main>
  );
}

export default CourseDetails;
