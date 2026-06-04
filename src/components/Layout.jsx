import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Banner from './Banner';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const isHome = pathname === '/' || pathname === '/slider/video';

  // Determine banner title
  let bannerTitle = 'Wellness Center';
  if (pathname === '/about') bannerTitle = 'About Us';
  else if (pathname === '/treatments') bannerTitle = 'Our Treatments';
  else if (pathname === '/treatments/panchakarma') bannerTitle = 'Panchakarma Detox';
  else if (pathname === '/treatments/pizhical') bannerTitle = 'Pizhichil Therapy';
  else if (pathname === '/treatments/massage') bannerTitle = 'Abhyanga Massage';
  else if (pathname === '/blog') bannerTitle = 'Our Blog';
  else if (pathname === '/team') bannerTitle = 'Our Team';
  else if (pathname === '/image') bannerTitle = 'Image Gallery';
  else if (pathname === '/video') bannerTitle = 'Video Gallery';
  else if (pathname === '/appointment' || pathname === '/appointment1') bannerTitle = 'Book Appointment';
  else if (pathname === '/faq') bannerTitle = "FAQ's";
  else if (pathname === '/contact') bannerTitle = 'Contact Us';
  else if (pathname === '/404') bannerTitle = 'Page Not Found';

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#1a1f19] text-white overflow-x-hidden">
      <Header />
      {!isHome && <Banner title={bannerTitle} />}
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
