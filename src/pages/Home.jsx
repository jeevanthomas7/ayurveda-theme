import React from 'react';
import Hero from '../components/sections/Hero';
import SliderVideo from '../components/sections/SliderVideo';
import AboutUs from '../components/sections/AboutUs';
import Treatments from '../components/sections/Treatments';
import WhatWeDo from '../components/sections/WhatWeDo';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Results from '../components/sections/Results';
import Video from '../components/sections/Video';
import HowWork from '../components/sections/HowWork';
import Features from '../components/sections/Features';
import Testimonial from '../components/sections/Testimonial';
import Faq from '../components/sections/Faq';
import BlogSection from '../components/sections/Blog';

export default function Home({ heroType }) {
  return (
    <>
      {heroType === 'video' ? <SliderVideo /> : <Hero />}
      <AboutUs />
      <Treatments />
      <WhatWeDo />
      <WhyChooseUs />
      <Results />
      <Video />
      <HowWork />
      <Features />
      <Testimonial />
      <Faq />
      <BlogSection />
    </>
  );
}
