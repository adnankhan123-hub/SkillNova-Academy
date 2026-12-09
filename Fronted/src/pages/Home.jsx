import Hero from '../components/Hero';
import Statistics from '../components/Statistics';
import PopularCourses from '../components/PopularCourses';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

function Home() {
  return (
    <main>
      <Hero />
      <Statistics />
      <PopularCourses />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </main>
  );
}

export default Home;