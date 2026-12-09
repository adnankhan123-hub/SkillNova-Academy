import './WhyChooseUs.css';

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: '🎓',
      title: 'Expert Instructors',
      description:
        'Learn from experienced instructors who guide you throughout your learning journey.'
    },
    {
      id: 2,
      icon: '💻',
      title: 'Practical Learning',
      description:
        'Develop real-world skills through practical projects and hands-on activities.'
    },
    {
      id: 3,
      icon: '⏰',
      title: 'Flexible Learning',
      description:
        'Learn at your own pace and manage your studies according to your schedule.'
    },
    {
      id: 4,
      icon: '🏆',
      title: 'Career Growth',
      description:
        'Build valuable skills that can help you explore new career opportunities.'
    }
  ];

  return (
    <section className="why-choose-us">

      <div className="why-heading">
        <span>WHY CHOOSE US</span>
        <h2>Why Learn With SkillNova?</h2>
        <p>
          We provide the learning environment and practical skills
          you need to move forward.
        </p>
      </div>

      <div className="features-grid">

        {features.map((feature) => (
          <div className="feature-card" key={feature.id}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;