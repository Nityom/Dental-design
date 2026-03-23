import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Process from '../components/Process';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import TopicalSeo from '../components/TopicalSeo';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Process />
      <Team />
      <TopicalSeo />
      <Testimonials />
      <Footer />
    </>
  );
};

export default HomePage;
