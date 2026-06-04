import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';

export default function Hero() {
  const slides = [
    {
      img: '/images/slider1.jpg',
      subtitle: 'Authentic Ayurveda for Modern Wellness',
      title1: 'Nature’s Healing,',
      title2: 'Rooted in Tradition',
      desc: 'Rooted in ancient healing science, designed for today’s lifestyle balance and vitality. Personalized treatments that restore harmony between body, mind, and spirit.',
    },
    {
      img: '/images/slider2.jpg',
      subtitle: 'The Ancient Science of Restoration',
      title1: 'Inner Peace,',
      title2: 'Rooted in Tradition',
      desc: 'Experience the profound silence of Shirodhara and traditional oil therapies. Rebalance your Vata, Pitta, and Kapha energies with expert guidance.',
    },
    {
      img: '/images/slider3.jpeg',
      subtitle: 'A Sacred Journey to Self-Healing',
      title1: 'Holistic Detox,',
      title2: 'Total Rejuvenation',
      desc: 'Harness the transformative power of Panchakarma. Our master practitioners guide you through specialized therapies to eliminate deep-seated toxins and restore your natural biological rhythm.',
    },
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col overflow-hidden bg-dark">
      <Swiper
        modules={[Autoplay]}
        loop={true}
        speed={1500}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
        }}
        className="myHeroSwiper w-full min-h-screen"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx} className="relative min-h-screen w-full flex flex-col justify-between">
            <img src={slide.img} className="absolute inset-0 w-full h-full object-cover" alt={slide.subtitle} />
            <div className="absolute inset-0 z-10 bg-gradient-to-br from-black/95 via-black/82 to-transparent backdrop-blur-[1px] pointer-events-none"></div>

            <div className="relative z-20 h-full container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 flex flex-col justify-between pt-48 pb-10 sm:pt-60 sm:pb-5 pointer-events-none w-full">
              <div className="self-start pointer-events-auto transform translate-y-4 sm:translate-y-0" data-aos="fade-right">
                <div className="flex items-center gap-1 pb-0 sm:pb-6">
                  <i className="fas fa-leaf text-accent text-xs sm:text-md"></i>
                  <span className="text-white uppercase tracking-[0.4em] text-[7px] sm:text-[10px] font-bold">
                    {slide.subtitle}
                  </span>
                </div>
              </div>

              <div className="max-w-4xl self-start text-left pointer-events-auto mt-8" data-aos="fade-up" data-aos-delay="200">
                <h1 className="text-[32px] sm:text-4xl lg:text-6xl text-white font-serif uppercase leading-[1.2] tracking-tight mb-5 border-b border-white/10 pb-5 sm:pb-8 pt-10 sm:pt-0">
                  {slide.title1} <br />
                  <span className="font-light opacity-90 text-slate-100">{slide.title2}</span>
                </h1>
                <p className="text-white/80 text-sm sm:text-lg lg:text-xl font-light max-w-2xl leading-relaxed pt-0 sm:pt-2">
                  {slide.desc}
                </p>
              </div>

              <div
                className="flex flex-col lg:flex-row justify-start items-start pointer-events-auto gap-4 lg:gap-8 self-start w-full mt-10 sm:mt-10"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <Link
                  to="/appointment"
                  className="group relative w-fit px-5 py-3 lg:px-12 lg:py-4 bg-[#3d493a] border border-[#3d493a] text-white rounded-2xl transition-all duration-500 text-center font-bold tracking-[0.2em] text-[12px] sm:text-[13px] flex items-center justify-center gap-3 hover:bg-white hover:text-primary shadow-2xl"
                >
                  <span>Book Consultation</span>
                  <i className="fas fa-arrow-right arrow-right text-[11px] lg:text-[15px] transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
                </Link>

                <Link
                  to="/treatments"
                  className="group relative w-fit px-7 py-3 lg:px-12 lg:py-4 border border-white/20 text-white rounded-2xl backdrop-blur-md transition-all duration-500 text-center font-bold tracking-[0.2em] text-[12px] sm:text-[13px] flex items-center justify-center gap-3 hover:bg-white hover:text-primary shadow-xl"
                >
                  <span>Explore Treatments</span>
                  <i className="fas fa-arrow-right arrow-right text-[11px] lg:text-[15px] transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
