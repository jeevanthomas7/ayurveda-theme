import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import AllTreatments from './pages/AllTreatments';
import Panchakarma from './pages/Panchakarma';
import Pizhichal from './pages/Pizhichal';
import Massage from './pages/Massage';
import Appointment from './pages/Appointment';
import Appointment1 from './pages/Appointment1';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Team from './pages/Team';
import ImageGallery from './pages/ImageGallery';
import VideoGallery from './pages/VideoGallery';
import Faq from './pages/Faq';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home heroType="image" />} />
          <Route path="slider/video" element={<Home heroType="video" />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="treatments" element={<AllTreatments />} />
          <Route path="treatments/panchakarma" element={<Panchakarma />} />
          <Route path="treatments/pizhical" element={<Pizhichal />} />
          <Route path="treatments/massage" element={<Massage />} />
          <Route path="appointment" element={<Appointment />} />
          <Route path="appointment1" element={<Appointment1 />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog-details" element={<BlogDetails />} />
          <Route path="team" element={<Team />} />
          <Route path="image" element={<ImageGallery />} />
          <Route path="video" element={<VideoGallery />} />
          <Route path="faq" element={<Faq />} />
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

