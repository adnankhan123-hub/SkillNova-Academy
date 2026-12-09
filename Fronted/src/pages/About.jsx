
import './About.css';

function About() {
  const features = [
    {
      icon: '🎯',
      title: 'Practical Learning',
      description:
        'Build real-world skills through practical lessons and hands-on projects.'
    },
    {
      icon: '👨‍🏫',
      title: 'Expert Guidance',
      description:
        'Learn with structured guidance from experienced instructors.'
    },
    {
      icon: '💻',
      title: 'Modern Skills',
      description:
        'Explore skills that are relevant to today’s digital world.'
    },
    {
      icon: '🚀',
      title: 'Career Growth',
      description:
        'Develop your confidence and prepare for new career opportunities.'
    }
  ];

  const instructors = [
    {
      name: 'John Smith',
      role: 'Web Development Instructor',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e'
    },
    {
      name: 'Sarah Ahmed',
      role: 'Digital Marketing Expert',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb'
    },
    {
      name: 'David Khan',
      role: 'Graphic Design Instructor',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d'
    }
  ];

  return (
    <main className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">
            ABOUT SKILLNOVA ACADEMY
          </span>

          <h1>
            Empowering People Through
            <span> Digital Education.</span>
          </h1>

          <p>
            We believe everyone deserves access to quality education
            and practical skills. Our mission is to help learners build
            their knowledge, develop confidence, and prepare for a
            better future.
          </p>

          <div className="about-hero-buttons">
            <a href="/courses" className="about-primary-btn">
              Explore Courses →
            </a>

            <a href="#our-story" className="about-secondary-btn">
              Discover Our Story
            </a>
          </div>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Students learning together"
          />

          <div className="about-image-card">
            <strong>Learn. Grow. Succeed.</strong>
            <span>Your journey starts with knowledge.</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story" id="our-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655"
            alt="Students attending a learning session"
          />
        </div>

        <div className="story-content">
          <span className="section-label">OUR STORY</span>

          <h2>Learning Today, Leading Tomorrow.</h2>

          <p>
            SkillNova Academy is built around a simple idea:
            education should help people develop skills they can
            actually use.
          </p>

          <p>
            We aim to make digital learning accessible, engaging,
            and practical. Our programs are designed to help learners
            explore new subjects and work towards their goals.
          </p>

          <a href="/courses" className="about-primary-btn">
            Discover Our Programs →
          </a>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-vision">
        <div className="mission-card">
          <span>🎯</span>
          <h2>Our Mission</h2>
          <p>
            To provide accessible and practical education that helps
            learners develop valuable skills and confidence.
          </p>
        </div>

        <div className="vision-card">
          <span>🌍</span>
          <h2>Our Vision</h2>
          <p>
            To become a trusted learning platform where people can
            grow, innovate, and prepare for opportunities in the
            digital world.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-features">
        <div className="about-section-heading">
          <span className="section-label">WHY SKILLNOVA</span>

          <h2>Why Choose Our Academy?</h2>

          <p>
            We focus on meaningful learning that supports your
            personal and professional development.
          </p>
        </div>

        <div className="about-feature-grid">
          {features.map((feature) => (
            <div className="about-feature-card" key={feature.title}>
              <span className="feature-icon">
                {feature.icon}
              </span>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR INSTRUCTORS */}
      <section className="instructors-section">
        <div className="about-section-heading">
          <span className="section-label">MEET OUR TEAM</span>

          <h2>Learn From Experienced Instructors</h2>

          <p>
            Meet the people who guide our learners and help them
            develop practical skills for their future.
          </p>
        </div>

        <div className="instructors-grid">
          {instructors.map((instructor) => (
            <div className="instructor-card" key={instructor.name}>
              <div className="instructor-image">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                />
              </div>

              <div className="instructor-info">
                <h3>{instructor.name}</h3>
                <p>{instructor.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <span>START YOUR JOURNEY</span>

        <h2>Ready to Build Your Future?</h2>

        <p>
          Explore our learning programs and take your next step
          towards developing new skills.
        </p>

        <a href="/courses">
          Explore Our Courses →
        </a>
      </section>

    </main>
  );
}

export default About;
