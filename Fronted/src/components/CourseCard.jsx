
import { Link } from 'react-router-dom';
import './CourseCard.css';

function CourseCard({ course }) {
  return (
    <div className="course-card">

      <div className="course-card-image">
        {course.image ? (
          <img src={course.image} alt={course.title} />
        ) : (
          <div className="course-image-placeholder">
            🎓
          </div>
        )}

        <span className="course-card-category">
          {course.category}
        </span>
      </div>

      <div className="course-card-content">

        <div className="course-card-meta">
          <span>⏱ {course.duration}</span>
          <span>📊 {course.level}</span>
        </div>

        <h3>{course.title}</h3>

        <p className="course-instructor">
          Instructor: {course.instructor}
        </p>

        <p className="course-description">
          {course.description}
        </p>

        <div className="course-card-rating">
          <span>★ {course.rating ?? 0}</span>
          <span>
            {(course.students ?? 0).toLocaleString()} Students
          </span>
        </div>

        <div className="course-card-bottom">
          <strong>
            Rs. {(course.price ?? 0).toLocaleString()}
          </strong>

          <Link
            to={`/courses/${course.id || course._id}`}
            className="view-details-link"
          >
            View Details →
          </Link>
        </div>

      </div>

    </div>
  );
}

export default CourseCard;
