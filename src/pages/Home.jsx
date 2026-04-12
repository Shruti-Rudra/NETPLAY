import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Blog from '../components/Blog';

const Home = () => {
  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Blog />
    </div>
  );
};

export default Home;
