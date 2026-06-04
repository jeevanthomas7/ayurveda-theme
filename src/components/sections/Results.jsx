import React from 'react';
import { Link } from 'react-router-dom';

export default function Results() {
  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-15 w-full">
          <div className="flex-1" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Our results</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Measurable shifts in <br className="hidden sm:block" /> 
              <span className="font-light text-accent">vitality & balance</span>
            </h2>
          </div>
          <div className="hidden md:flex w-full md:w-auto" data-aos="fade-left">
            <Link to="/team" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
              <span>View Success Stories</span>
              <i className="fas fa-arrow-right arrow-right text-base"></i>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-stretch w-full">
          
          <div className="relative w-full h-full" data-aos="fade-right">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
            <div className="relative rounded-[40px] overflow-hidden h-full min-h-[400px] shadow-2xl">
              <img src="/images/result.jpeg" 
                   className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" alt="Ayurveda Impact" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent p-8 rounded-3xl shadow-xl hidden md:block border-4 border-white">
              <p className="text-white font-serif text-3xl leading-none mb-1">94%</p>
              <p className="text-primary text-[9px] font-bold uppercase tracking-widest">Recovery <br /> Rate</p>
            </div>
          </div>

          <div className="flex flex-col justify-center w-full" data-aos="fade-left">
            <h3 className="text-2xl sm:text-3xl text-primary font-serif mb-6 leading-tight">Healing verified by tradition <br /> and modern lifestyle.</h3>
            <p className="text-gray-600 font-light text-lg leading-relaxed mb-10 border-l-4 border-accent pl-8">
              Our data-backed approach shows significant recovery in chronic conditions and overall lifestyle quality through ancient Vedic wisdom.
            </p>

            <div className="grid gap-8 mb-12">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-primary font-bold text-[10px] uppercase tracking-widest">
                  <span>Stress & Anxiety Relief</span>
                  <span class="text-accent">92%</span>
                </div>
                <div className="w-full h-1.5 bg-[#f9f8f4] rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full w-[92%]" data-aos="reveal-width"></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-primary font-bold text-[10px] uppercase tracking-widest">
                  <span>Digestive Restoration</span>
                  <span class="text-accent">88%</span>
                </div>
                <div className="w-full h-1.5 bg-[#f9f8f4] rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full w-[88%]" data-aos="reveal-width" data-aos-delay="200"></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-primary font-bold text-[10px] uppercase tracking-widest">
                  <span>Deep Sleep Cycle Improvement</span>
                  <span class="text-accent">85%</span>
                </div>
                <div className="w-full h-1.5 bg-[#f9f8f4] rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full w-[85%]" data-aos="reveal-width" data-aos-delay="400"></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-10">
              <div className="flex -space-x-4">
                <img className="w-12 h-12 rounded-full border-4 border-white shadow-sm" src="/images/Team/res.webp" alt="" />
                <img className="w-12 h-12 rounded-full border-4 border-white shadow-sm" src="/images/Team/res2.webp" alt="" />
                <div className="w-12 h-12 rounded-full border-4 border-white bg-accent flex items-center justify-center text-white text-xs font-bold shadow-sm">5k+</div>
              </div>
              <div className="text-gray-400 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest">
                Trusted by thousands <br /> across the globe
              </div>
            </div>
          </div>

        </div>
        <div className="flex md:hidden mt-12 justify-center" data-aos="fade-left">
          <Link to="/team"
             className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
            <span>View Success stories</span>
            <i className="fas fa-arrow-right arrow-right text-xs"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
