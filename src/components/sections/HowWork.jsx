import React from 'react';
import { Link } from 'react-router-dom';

export default function HowWork() {
  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-7 sm:mb-15">
          <div data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">How it works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-8">
              Discover our systematic <br className="hidden sm:block" /> 
              <span className="font-light text-accent">path to rejuvenation</span>
            </h2>
            <p className="text-gray-500 font-light text-lg leading-relaxed max-w-xl">
              Every body has a unique rhythm. Our four-stage process ensures that your treatment is precisely calibrated to your biological needs.
            </p>
          </div>
          
          <div className="relative" data-aos="fade-left">
            <div className="absolute -top-6 -right-6 w-32 h-30 bg-accent/10 rounded-full blur-2xl"></div>
            <div className="relative rounded-[40px] overflow-hidden aspect-[16/9] shadow-2xl">
              <img src="/images/howworks.jpeg" className="w-full h-full object-cover" alt="Treatment Header" />
              <div className="absolute inset-0 bg-primary/10"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-3 border border-black/5 hidden md:flex">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white"><i className="fas fa-check text-xs"></i></div>
              <span className="text-primary font-bold text-[10px] uppercase tracking-widest">Certified Vedic Process</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 w-full mb-5 sm:mb-10">
          <div className="group relative p-5 sm:p-8 rounded-[24px] sm:rounded-[40px] bg-[#f9f8f4] border border-black/5 transition-all duration-500 hover:bg-primary hover:shadow-2xl hover:-translate-y-2" data-aos="fade-up">
            <span className="text-3xl sm:text-5xl font-serif text-accent opacity-80 group-hover:opacity-40 transition-opacity mb-4 sm:mb-8 block">01</span>
            <h3 className="text-sm sm:text-xl text-primary font-serif mb-2 sm:mb-4 group-hover:text-white transition-colors">Vedic Diagnosis</h3>
            <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed group-hover:text-white/70 transition-colors">Detailed pulse analysis to identify your specific Prakriti and imbalances.</p>
            <i className="fas fa-arrow-right text-accent absolute bottom-4 sm:bottom-8 right-4 sm:right-8 text-sm sm:text-base opacity-0 group-hover:opacity-100 transition-all"></i>
          </div>

          <div className="group relative p-5 sm:p-8 rounded-[24px] sm:rounded-[40px] bg-[#f9f8f4] border border-black/5 transition-all duration-500 hover:bg-primary hover:shadow-2xl hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
            <span className="text-3xl sm:text-5xl font-serif text-accent opacity-80 group-hover:opacity-40 transition-opacity mb-4 sm:mb-8 block">02</span>
            <h3 className="text-sm sm:text-xl text-primary font-serif mb-2 sm:mb-4 group-hover:text-white transition-colors">Custom Plan</h3>
            <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed group-hover:text-white/70 transition-colors">Personalized roadmap of therapies and diet tailored to your needs.</p>
            <i className="fas fa-arrow-right text-accent absolute bottom-4 sm:bottom-8 right-4 sm:right-8 text-sm sm:text-base opacity-0 group-hover:opacity-100 transition-all"></i>
          </div>

          <div className="group relative p-5 sm:p-8 rounded-[24px] sm:rounded-[40px] bg-[#f9f8f4] border border-black/5 transition-all duration-500 hover:bg-primary hover:shadow-2xl hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
            <span className="text-3xl sm:text-5xl font-serif text-accent opacity-80 group-hover:opacity-40 transition-opacity mb-4 sm:mb-8 block">03</span>
            <h3 className="text-sm sm:text-xl text-primary font-serif mb-2 sm:mb-4 group-hover:text-white transition-colors">Purification</h3>
            <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed group-hover:text-white/70 transition-colors">Deep tissue detoxification using traditional oils and rituals.</p>
            <i className="fas fa-arrow-right text-accent absolute bottom-4 sm:bottom-8 right-4 sm:right-8 text-sm sm:text-base opacity-0 group-hover:opacity-100 transition-all"></i>
          </div>

          <div className="group relative p-5 sm:p-8 rounded-[24px] sm:rounded-[40px] bg-[#f9f8f4] border border-black/5 transition-all duration-500 hover:bg-primary hover:shadow-2xl hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
            <span className="text-3xl sm:text-5xl font-serif text-accent opacity-80 group-hover:opacity-40 transition-opacity mb-4 sm:mb-8 block">04</span>
            <h3 className="text-sm sm:text-xl text-primary font-serif mb-2 sm:mb-4 group-hover:text-white transition-colors">Vitality Boost</h3>
            <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed group-hover:text-white/70 transition-colors">Daily rituals to maintain long-term balance and natural energy.</p>
            <i className="fas fa-check text-accent absolute bottom-4 sm:bottom-8 right-4 sm:right-8 text-sm sm:text-base opacity-0 group-hover:opacity-100 transition-all"></i>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-[30px] sm:rounded-[40px] bg-primary relative overflow-hidden" data-aos="zoom-in">
          <div className="absolute top-0 right-0 p-5 opacity-10">
            <i className="fas fa-spa text-[180px] text-white"></i>
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-10">
            <div className="text-center lg:text-left max-w-xl">
              <h3 className="text-xl sm:text-3xl lg:text-4xl font-serif text-white mb-3 sm:mb-4 leading-tight">
                Ready to restore your <br /> body's natural harmony?
              </h3>
              <p className="text-white/60 font-light text-xs sm:text-lg">
                Schedule a session with our master practitioners today.
              </p>
            </div>

            <Link to="/contact" 
               className="group btn-arrow inline-flex items-center gap-3 sm:gap-5 
               bg-accent text-white 
               px-6 sm:px-10 lg:px-12 
               py-3 sm:py-4 lg:py-5 
               rounded-xl sm:rounded-2xl 
               hover:bg-white hover:text-primary 
               transition-all duration-500 
               font-bold uppercase tracking-wider sm:tracking-widest 
               text-[10px] sm:text-xs shadow-xl sm:shadow-2xl">
              <span>Book Appointment</span>
              <i className="fas fa-arrow-right arrow-right text-sm sm:text-base"></i>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
