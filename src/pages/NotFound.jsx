import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="min-h-[80svh] w-full flex items-center justify-center pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-2 md:pb-5 lg:pb-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 relative">
        
        <div className="relative flex flex-col items-center justify-center text-center">
          
          <div className="absolute inset-0 flex items-center justify-center -z-0 opacity-20 pointer-events-none">
            <div className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-accent/20 rounded-full blur-[100px]"></div>
          </div>

          <div className="relative mb-12" data-aos="zoom-out">
            <div className="absolute -top-10 -left-10 sm:-top-10 sm:-left-20 opacity-10">
              <i className="fas fa-leaf text-[80px] sm:text-[150px] -rotate-45 text-primary"></i>
            </div>
            <div className="absolute -bottom-10 -right-10 sm:-bottom-20 sm:-right-20 opacity-10">
              <i className="fas fa-leaf text-[80px] sm:text-[150px] rotate-[135px] text-primary"></i>
            </div>

            <div className="relative flex items-center justify-center">
              <span className="absolute -top-4 right-0 text-accent font-bold uppercase tracking-[0.5em] text-[10px] sm:text-xs">Error</span>
              <h1 className="text-[120px] sm:text-[200px] lg:text-[280px] font-black text-primary leading-none tracking-tighter">
                404
              </h1>
            </div>
          </div>

          <div className="relative z-10 max-w-xl" data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-3xl sm:text-5xl text-primary font-serif mb-6 leading-tight tracking-tight">
              Oops! page <span className="font-light text-accent lowercase">not found</span>
            </h2>
            <p className="text-gray-500 font-light text-base sm:text-lg mb-10 leading-relaxed">
              The path you are looking for has shifted. Let us help you find your way back to internal harmony and wellness.
            </p>

            <div className="flex justify-center">
              <Link to="/" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-10 py-4 rounded-2xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-xl">
                <span>Back To Home</span>
                <i className="fas fa-arrow-right arrow-right"></i>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
