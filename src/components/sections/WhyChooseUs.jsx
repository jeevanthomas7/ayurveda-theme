import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function StatCount({ targetValue, isPercentage }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 2000;
          const startTime = performance.now();

          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(progress * targetValue);
            setCount(currentValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(elementRef.current);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [targetValue]);

  return (
    <span ref={elementRef} className="count-up">
      {count}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden w-full text-left">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-15 w-full">
          <div className="flex-1" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              The Ayurvedic advantage for <br className="hidden sm:block" />
              <span className="font-light text-accent">a vibrant lifestyle</span>
            </h2>
          </div>
          <div className="hidden md:flex w-full md:w-auto" data-aos="fade-left">
            <Link
              to="/contact"
              className="group btn-arrow inline-flex items-center gap-4 bg-[#3d493a] text-white px-8 py-4 rounded-xl hover:bg-[#c5a367] transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg"
            >
              <span>Contact Now</span>
              <i className="fas fa-arrow-right arrow-right text-base transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-16 w-full">
          <div
            className="group bg-[#3d493a] p-5 sm:p-8 rounded-[24px] sm:rounded-[32px] h-full transition-all duration-500 shadow-sm hover:shadow-2xl border border-black/5 hover:-translate-y-1"
            data-aos="fade-up"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-8 group-hover:bg-[#c5a367] transition-colors duration-500">
              <i className="fas fa-user-md text-white text-sm sm:text-xl"></i>
            </div>
            <h3 className="text-sm sm:text-xl text-white font-serif mb-2 sm:mb-4">Expert Practitioners</h3>
            <p className="text-white/70 text-xs sm:text-sm font-light leading-relaxed">
              Our doctors create customised healing plans based on detailed Ayurvedic diagnosis.
            </p>
          </div>

          <div
            className="group bg-[#3d493a] p-5 sm:p-8 rounded-[24px] sm:rounded-[32px] h-full transition-all duration-500 shadow-sm hover:shadow-2xl border border-black/5 hover:-translate-y-1"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-8 group-hover:bg-[#c5a367] transition-colors duration-500">
              <i className="fas fa-sync text-white text-sm sm:text-xl"></i>
            </div>
            <h3 className="text-sm sm:text-xl text-white font-serif mb-2 sm:mb-4">Holistic Philosophy</h3>
            <p className="text-white/70 text-xs sm:text-sm font-light leading-relaxed">
              We treat the root cause not just symptoms through a complete body mind approach.
            </p>
          </div>

          <div
            className="group bg-[#3d493a] p-5 sm:p-8 rounded-[24px] sm:rounded-[32px] h-full transition-all duration-500 shadow-sm hover:shadow-2xl border border-black/5 hover:-translate-y-1"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-8 group-hover:bg-[#c5a367] transition-colors duration-500">
              <i className="fas fa-shield-alt text-white text-sm sm:text-xl"></i>
            </div>
            <h3 className="text-sm sm:text-xl text-white font-serif mb-2 sm:mb-4">Natural & Safe</h3>
            <p className="text-white/70 text-xs sm:text-sm font-light leading-relaxed">
              Medicines prepared according to classical Ayurveda using pure botanical extracts.
            </p>
          </div>

          <div
            className="group bg-[#3d493a] p-5 sm:p-8 rounded-[24px] sm:rounded-[32px] h-full transition-all duration-500 shadow-sm hover:shadow-2xl border border-black/5 hover:-translate-y-1"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-8 group-hover:bg-[#c5a367] transition-colors duration-500">
              <i className="fas fa-heart text-white text-sm sm:text-xl"></i>
            </div>
            <h3 className="text-sm sm:text-xl text-white font-serif mb-2 sm:mb-4">Compassionate Care</h3>
            <p className="text-white/70 text-xs sm:text-sm font-light leading-relaxed">
              Dedicated team ensuring a peaceful, supportive experience.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-black/10 border-y border-black/5 w-full">
          <div className="py-12 px-2 text-center lg:text-center" data-aos="fade-up">
            <h4 className="text-4xl sm:text-5xl font-serif text-accent mb-2">
              <StatCount targetValue={15} isPercentage={false} />+
            </h4>
            <p className="text-primary text-[10px] sm:text-[11px] uppercase tracking-widest font-bold leading-tight">
              Years of <br /> Experience
            </p>
          </div>

          <div className="py-12 px-2 text-center lg:text-center" data-aos="fade-up" data-aos-delay="100">
            <h4 className="text-4xl sm:text-5xl font-serif text-accent mb-2">
              <StatCount targetValue={500} isPercentage={false} />+
            </h4>
            <p className="text-primary text-[10px] sm:text-[11px] uppercase tracking-widest font-bold leading-tight">
              Happy <br /> Patients
            </p>
          </div>

          <div className="py-12 px-2 text-center lg:text-center" data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-4xl sm:text-5xl font-serif text-accent mb-2">
              <StatCount targetValue={25} isPercentage={false} />+
            </h4>
            <p className="text-primary text-[10px] sm:text-[11px] uppercase tracking-widest font-bold leading-tight">
              Specialized <br /> Doctors
            </p>
          </div>

          <div className="py-12 px-2 text-center lg:text-center" data-aos="fade-up" data-aos-delay="300">
            <h4 className="text-4xl sm:text-5xl font-serif text-accent mb-2">
              <StatCount targetValue={100} isPercentage={true} />%
            </h4>
            <p className="text-primary text-[10px] sm:text-[11px] uppercase tracking-widest font-bold leading-tight">
              Natural <br /> Ingredients
            </p>
          </div>
        </div>

        <div className="flex md:hidden mt-12 justify-center pb-12" data-aos="fade-left">
          <Link
            to="/contact"
            className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg"
          >
            <span>contact us Now</span>
            <i className="fas fa-arrow-right arrow-right text-xs transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
