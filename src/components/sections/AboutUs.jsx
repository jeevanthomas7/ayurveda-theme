import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutUs() {
  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden text-left">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="relative flex justify-center lg:justify-start items-center" data-aos="fade-right">
            <div className="relative w-full max-w-[520px] md:max-w-[85%] xl:max-w-[520px] z-10">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/images/slider1.jpg"
                  alt="Ayurveda"
                  className="w-full h-[320px] sm:h-[420px] lg:h-[620px] object-cover object-center"
                />
              </div>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-8 xl:-right-10 z-20 hidden sm:block select-none">
              <h2
                className="vertical-text rotate-180 whitespace-nowrap leading-none
                text-gray-200 hover:text-[#3d493a]
                transition-all duration-300
                uppercase tracking-[0.1em]
                font-bold
                text-[52px] md:text-[65px] xl:text-[100px]"
                style={{ writingMode: 'vertical-lr' }}
              >
                ABOUT US
              </h2>
            </div>
          </div>

          <div className="relative z-30" data-aos="fade-left">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-[#c5a367] text-lg"></i>
              <span className="text-[#3d493a] uppercase tracking-[0.4em] text-[11px] font-bold">About Us</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#3d493a] font-serif leading-[1.2] mb-7">
              Transforming lives through <br className="hidden sm:block" />
              <span className="font-light text-[#c5a367]">Ayurveda & Meditation</span>
            </h2>

            <p className="text-gray-600 font-light text-lg leading-relaxed mb-10">
              Discover inner peace and well-being through ancient Vedic practices. Our practice combines physical movement,
              mindfulness, and breathing techniques to help you achieve balance.
            </p>

            <div className="space-y-10 mb-12">
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-full bg-[#f9f8f4] flex items-center justify-center border border-[#3d493a]/20 shrink-0 group-hover:bg-[#c5a367] transition-all duration-500">
                  <i className="fas fa-users text-[#c5a367] text-xl group-hover:text-white transition-colors"></i>
                </div>
                <div>
                  <h4 className="text-xl text-[#3d493a] font-serif mb-2">Community Support and Encouragement</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    Foster a sense of belonging with our supportive community. Share your journey and exchange experiences.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-full bg-[#f9f8f4] flex items-center justify-center border border-[#3d493a]/20 shrink-0 group-hover:bg-[#c5a367] transition-all duration-500">
                  <i className="fas fa-spa text-[#c5a367] text-xl group-hover:text-white transition-colors"></i>
                </div>
                <div>
                  <h4 className="text-xl text-[#3d493a] font-serif mb-2">Enhanced Physical Flexibility and Strength</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    Deep detoxification to cleanse cellular memory and revitalize the metabolic system for longevity.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-start mt-10">
              <Link
                to="/about"
                className="group relative inline-flex items-center justify-center gap-4 px-10 py-4 bg-[#3d493a] text-white rounded-xl overflow-hidden transition-all duration-500 hover:bg-[#c5a367] shadow-xl"
              >
                <span className="relative z-10 text-[11px] font-bold uppercase tracking-widest">More About Us</span>
                <i className="fas fa-arrow-right text-xs -rotate-45 group-hover:rotate-0 transition-transform duration-500"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
