import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Khan',
      course: 'Web Development Student',
      review:
        'The web development course helped me understand how to build modern websites. The practical learning experience was excellent.',
      rating: '★★★★★',
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      id: 2,
      name: 'Sara Ali',
      course: 'Digital Marketing Student',
      review:
        'I learned many useful digital marketing skills. The course structure was easy to understand and follow.',
      rating: '★★★★★',
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      id: 3,
      name: 'Usman Khan',
      course: 'Graphic Designing Student',
      review:
        'This learning experience helped me improve my creative and design skills through practical activities.',
      rating: '★★★★★',
      image: 'https://i.pravatar.cc/150?img=11'
    }
  ];

  return (
    <section className="testimonials">

      <div className="testimonials-heading">
        <span>STUDENT FEEDBACK</span>
        <h2>What Our Students Say</h2>
        <p>
          Discover how our learning programs help students
          develop their skills and confidence.
        </p>
      </div>

      <div className="testimonials-grid">

        {testimonials.map((student) => (
          <div className="testimonial-card" key={student.id}>

            <div className="testimonial-rating">
              {student.rating}
            </div>

            <p className="testimonial-review">
              "{student.review}"
            </p>

            <div className="student-info">

              <img
                src={student.image}
                alt={student.name}
              />

              <div>
                <h3>{student.name}</h3>
                <span>{student.course}</span>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;