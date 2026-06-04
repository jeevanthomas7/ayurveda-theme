import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#3d493a] text-white/70 py-8 sm:py-12 md:py-16 text-left">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 border-b border-white/10 pb-10 sm:pb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <i className="fas fa-leaf text-[#c5a367]"></i>
            </div>
            <span className="text-xl sm:text-2xl font-serif text-white tracking-widest">
              Ayurveda<span className="text-[#c5a367]">.</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-white font-light tracking-wide max-w-sm text-center lg:text-left leading-relaxed">
            Holistic practices for inner peace, focus, and overall well-being rooted in ancient Vedic tradition.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#c5a367] text-primary border border-white/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-500"
            >
              <i className="fab fa-twitter text-xs"></i>
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#c5a367] text-primary border border-white/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-500"
            >
              <i className="fab fa-facebook-f text-xs"></i>
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#c5a367] text-primary border border-white/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-500"
            >
              <i className="fab fa-instagram text-xs"></i>
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#c5a367] text-primary border border-white/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-500"
            >
              <i className="fab fa-youtube text-xs"></i>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 py-6 sm:py-10">
          <div>
            <h4 className="text-white font-serif text-lg sm:text-xl mb-6 sm:mb-8">Quick Links</h4>
            <ul className="flex flex-col gap-3 sm:gap-4 text-xs sm:text-sm font-light text-white tracking-widest uppercase">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-accent transition-colors">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg sm:text-xl mb-6 sm:mb-8">Our Services</h4>
            <ul className="flex flex-col gap-3 sm:gap-4 text-xs sm:text-sm font-light text-white">
              <li>
                <Link to="/treatments/panchakarma" className="hover:text-accent transition-colors">
                  Panchakarma Therapy
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-accent transition-colors">
                  Stress Relief Sessions
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-accent transition-colors">
                  Mindful Meditation
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-accent transition-colors">
                  Herbal Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg sm:text-xl mb-6 sm:mb-8">Get In Touch</h4>
            <ul className="flex flex-col gap-4 sm:gap-5 text-xs sm:text-sm font-light text-white leading-relaxed">
              <li className="flex items-start gap-3">
                <i className="fas fa-phone-alt text-[#c5a367] mt-1"></i>
                <span>+(123) 465-789</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-envelope text-[#c5a367] mt-1"></i>
                <span>info@ayurveda.com</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-[#c5a367] mt-1"></i>
                <span>123 High Street LN1 1AB, UK</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-white font-serif text-2xl sm:text-3xl mb-6 leading-snug">
              Join Our Wellness Newsletter
            </h4>
            <form onSubmit={(e) => e.preventDefault()} className="relative group mt-auto">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs sm:text-sm outline-none focus:border-accent text-white transition-all placeholder:text-white/20"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 aspect-square bg-[#c5a367] rounded-2xl text-primary flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-500"
              >
                <i className="fas fa-paper-plane text-[10px]"></i>
              </button>
            </form>
          </div>
        </div>

        <div className="relative w-full h-px bg-white/10 my-8 flex justify-center items-center">
          <a
            href="#"
            onClick={scrollToTop}
            className="absolute w-10 h-10 sm:w-12 sm:h-12 bg-[#3d493a] border border-white/10 rounded-full flex items-center justify-center hover:bg-[#c5a367] hover:border-accent transition-all duration-500 group"
          >
            <i className="fas fa-arrow-up text-white text-xs sm:text-sm group-hover:-translate-y-1 transition-transform"></i>
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 text-[10px] text-white/50 sm:text-[12px] tracking-[0.2em] font-medium text-center">
          <p>Copyright © {currentYear} Ayurveda. All Rights Reserved.</p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Use
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
