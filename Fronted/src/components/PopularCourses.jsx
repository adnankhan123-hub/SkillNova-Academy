
import { Link } from 'react-router-dom';
import './PopularCourses.css';

function PopularCourses() {
  const courses = [
    {
      id: 1,
      title: 'Digital Marketing',
      category: 'Marketing',
      duration: '3 Months',
      description: 'Learn SEO, social media marketing and online advertising.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f'
    },
    {
      id: 2,
      title: 'Web Development',
      category: 'Development',
      duration: '4 Months',
      description: 'Build modern websites using HTML, CSS and JavaScript.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'
    },
    {
      id: 3,
      title: 'Graphic Designing',
      category: 'Design',
      duration: '2 Months',
      description: 'Learn creative design and professional visual communication.',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d'
    }
  ];

  return (
    <section className="popular-courses">

      <div className="courses-heading">
        <span>OUR LEARNING PROGRAMS</span>
        <h2>Explore Popular Courses</h2>
        <p>Develop practical skills and prepare yourself for new opportunities.</p>
      </div>

      <div className="courses-grid">

        {courses.map((course) => (
          <div className="course-card" key={course.id}>

            <img src={course.image} alt={course.title} />

            <div className="course-content">

              <span className="course-category">
                {course.category}
              </span>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <div className="course-bottom">
                <span>{course.duration}</span>

                <Link to="/courses">
                  View Details →
                </Link>
              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="all-courses-btn">
        <Link to="/courses">Explore All Courses</Link>
      </div>

    </section>
  );
}

export default PopularCourses;
