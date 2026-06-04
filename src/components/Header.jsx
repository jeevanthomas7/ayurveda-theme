import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHomeSubOpen, setIsHomeSubOpen] = useState(false);
  const [isTreatmentsSubOpen, setIsTreatmentsSubOpen] = useState(false);
  const [isPagesSubOpen, setIsPagesSubOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const activeClass = (path) => {
    return location.pathname === path ? 'text-[#c5a367]' : 'hover:text-[#c5a367]';
  };

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div>
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 sm:gap-6 text-white/80 text-xs font-medium tracking-widest">
              <a href="tel:+123456789" className="flex items-center gap-2 hover:text-accent transition-colors">
                <i className="fas fa-phone-alt text-[#c5a367]"></i>
                <span>+(123) 465-789</span>
              </a>
              <a href="mailto:info@ayurveda.com" className="hidden md:flex items-center gap-2 hover:text-accent transition-colors">
                <i className="fas fa-envelope text-[#c5a367]"></i>
                <span>info@ayurveda.com</span>
              </a>
            </div>
            <div className="flex items-center gap-3 sm:gap-4 text-white/60">
              <a href="#" className="hover:text-accent transition-colors text-sm"><i className="fab fa-instagram"></i></a>
              <a href="#" className="hover:text-accent transition-colors text-sm"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="hover:text-accent transition-colors text-sm"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-b border-white/10 pb-2">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <nav className="flex justify-between items-center py-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-[#c5a367] border border-white/20 rounded-full flex items-center justify-center text-white">
                <i className="fas fa-leaf text-lg"></i>
              </div>
              <span className="text-xl md:text-2xl font-serif text-white tracking-tight">
                Ayurveda<span className="text-[#c5a367]">.</span>
              </span>
            </Link>

            <ul className="hidden xl:flex items-center gap-10 text-white text-[15px] font-bold tracking-[0.1em]">
              <li className="relative group cursor-pointer">
                <div className={`flex items-center gap-1 ${location.pathname === '/' || location.pathname === '/slider/video' ? 'text-[#c5a367]' : 'text-white'} hover:text-[#c5a367] transition-colors`}>
                  Home <i className="fas fa-chevron-down text-[8px]"></i>
                </div>
                <ul className="absolute top-full left-0 w-43 bg-[#3d493a] border border-white/10 rounded-xl py-4 mt-4 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <li><Link to="/" className="block px-6 py-2 hover:text-accent">Home Slider</Link></li>
                  <li><Link to="/slider/video" className="block px-6 py-2 hover:text-accent">Slider Video</Link></li>
                </ul>
              </li>

              <li>
                <Link to="/about" className={`${activeClass('/about')} transition-colors`}>About Us</Link>
              </li>

              <li className="relative group cursor-pointer">
                <div className={`flex items-center gap-1 ${location.pathname.startsWith('/treatments') ? 'text-[#c5a367]' : 'text-white'} hover:text-accent transition-colors`}>
                  Treatments <i className="fas fa-chevron-down text-[8px]"></i>
                </div>
                <ul className="absolute top-full left-0 w-57 bg-[#3d493a] border border-white/10 rounded-xl py-4 mt-4 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <li><Link to="/treatments" className="block px-6 py-2 hover:text-accent">All Treatments</Link></li>
                  <li><Link to="/treatments/panchakarma" className="block px-6 py-2 hover:text-accent">Panchakarma Detox</Link></li>
                  <li><Link to="/treatments/pizhical" className="block px-6 py-2 hover:text-accent">Pizhichil Therapy</Link></li>
                  <li><Link to="/treatments/massage" className="block px-6 py-2 hover:text-accent">Abhyanga Massage</Link></li>
                </ul>
              </li>

              <li>
                <Link to="/blog" className={`${activeClass('/blog')} transition-colors`}>Blog</Link>
              </li>

              <li className="relative group cursor-pointer">
                <div className={`flex items-center gap-1 ${['/team', '/image', '/video', '/faq', '/appointment1'].some(p => location.pathname === p) ? 'text-[#c5a367]' : 'text-white'} hover:text-accent transition-colors`}>
                  Pages <i className="fas fa-chevron-down text-[8px]"></i>
                </div>
                <ul className="absolute top-full left-0 w-52 bg-[#3d493a] border border-white/10 rounded-xl py-4 mt-4 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <li><Link to="/treatments" className="block px-6 py-2 hover:text-accent">All Treatments</Link></li>
                  <li><Link to="/team" className="block px-6 py-2 hover:text-accent">Our Team</Link></li>
                  <li><Link to="/blog" className="block px-6 py-2 hover:text-accent">Blog Details</Link></li>
                  <li><Link to="/image" className="block px-6 py-2 hover:text-accent">Image Gallery</Link></li>
                  <li><Link to="/video" className="block px-6 py-2 hover:text-accent">Video gallery</Link></li>
                  <li><Link to="/appointment1" className="block px-6 py-2 hover:text-accent">Appointment</Link></li>
                  <li><Link to="/faq" className="block px-6 py-2 hover:text-accent">FAQ's</Link></li>
                  <li><Link to="/404" className="block px-6 py-2 hover:text-accent">404</Link></li>
                </ul>
              </li>

              <li>
                <Link to="/contact" className={`${activeClass('/contact')} transition-colors`}>Contact Us</Link>
              </li>
            </ul>

            <div className="flex items-center gap-4">
              <Link
                to="/appointment"
                className="group hidden md:inline-flex items-center justify-center gap-3 border bg-[#3d493a] border-[#3d493a] text-white px-6 py-3 rounded-xl hover:bg-accent hover:border-accent transition-all duration-500 text-[10px] font-bold tracking-widest uppercase"
              >
                <span>Book An Appointment</span>
                <i className="fas fa-arrow-right text-[15px] flex items-center transform rotate-[-45deg] group-hover:rotate-0 group-hover:translate-x-1.5 transition-all duration-300"></i>
              </Link>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="xl:hidden text-white focus:outline-none">
                <i className="fas fa-bars text-2xl"></i>
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          <div
            className={`${
              isMenuOpen ? 'block' : 'hidden'
            } absolute top-full left-4 right-4 mt-2 bg-[#1a1f19]/95 backdrop-blur-lg rounded-2xl p-6 xl:hidden border border-white/10 shadow-3xl`}
          >
            <div className="flex flex-col gap-5 text-white text-[10px] font-bold tracking-widest text-left">
              <div className="pb-3 border-b border-white/5">
                <button
                  onClick={() => setIsHomeSubOpen(!isHomeSubOpen)}
                  className="w-full flex justify-between uppercase"
                >
                  Home <i className={`fas ${isHomeSubOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                </button>
                <div className={`${isHomeSubOpen ? 'flex' : 'hidden'} flex-col gap-4 mt-4 pl-4 text-white/50`}>
                  <Link to="/">Home Slider</Link>
                  <Link to="/slider/video">Slider Video</Link>
                </div>
              </div>

              <Link to="/about" className="pb-3 border-b border-white/5 uppercase">About</Link>

              <div className="pb-3 border-b border-white/5">
                <button
                  onClick={() => setIsTreatmentsSubOpen(!isTreatmentsSubOpen)}
                  className="w-full flex justify-between uppercase"
                >
                  Treatments <i className={`fas ${isTreatmentsSubOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                </button>
                <div className={`${isTreatmentsSubOpen ? 'flex' : 'hidden'} flex-col gap-4 mt-4 pl-4 text-white/50`}>
                  <Link to="/treatments">All Treatments</Link>
                  <Link to="/treatments/panchakarma">Panchakarma Detox</Link>
                  <Link to="/treatments/pizhical">Pizhichil Therapy</Link>
                  <Link to="/treatments/massage">Abhyanga Massage</Link>
                </div>
              </div>

              <Link to="/blog" className="pb-3 border-b border-white/5 uppercase">Blog</Link>

              <div className="pb-3 border-b border-white/5">
                <button
                  onClick={() => setIsPagesSubOpen(!isPagesSubOpen)}
                  className="w-full flex justify-between uppercase"
                >
                  Pages <i className={`fas ${isPagesSubOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                </button>
                <div className={`${isPagesSubOpen ? 'flex' : 'hidden'} flex-col gap-4 mt-4 pl-4 text-white/50`}>
                  <Link to="/treatments">All Treatments</Link>
                  <Link to="/blog">Blog Details</Link>
                  <Link to="/team">Our Team</Link>
                  <Link to="/image">Image Gallery</Link>
                  <Link to="/video">Video Gallery</Link>
                  <Link to="/appointment1">Appointment</Link>
                  <Link to="/faq">FAQ's</Link>
                  <Link to="/404">404</Link>
                </div>
              </div>

              <Link to="/contact" className="pb-3 border-b border-white/5 uppercase">Contact Us</Link>

              <Link
                to="/appointment"
                className="mt-2 bg-[#3d493a] text-[10px] py-4 rounded-xl text-center uppercase flex justify-center items-center gap-3"
              >
                <span>Book An Appointment</span>
                <i className="fas fa-arrow-right text-[15px]"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
