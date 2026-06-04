import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

export default function Features() {
  const rituals = [
    {
      img: '/images/features/1.jpg',
      title: 'Swedana',
      desc: 'Herbal steam bath to open channels and release deep toxins.',
      time: '45 Min session'
    },
    {
      img: '/images/features/2.webp',
      title: 'Abhyanga',
      desc: 'Medicated oil massage to improve circulation and vitality.',
      time: '60 Min session'
    },
    {
      img: '/images/features/3.jpeg',
      title: 'Shirodhara',
      desc: 'Continuous flow of oil on forehead for mental clarity.',
      time: '90 Min session'
    },
    {
      img: '/images/features/4.webp',
      title: 'Pizhichil',
      desc: 'Therapeutic oil bath for rejuvenation and health.',
      time: '75 Min session'
    },
    {
      img: '/images/features/5.jpeg',
      title: 'Nasya',
      desc: 'Nasal cleansing ritual to clear physical channels.',
      time: '30 Min session'
    },
    {
      img: '/images/features/6.jpeg',
      title: 'Udvarthanam',
      desc: 'Herbal powder scrub for weight loss and skin glow.',
      time: '60 Min session'
    },
    {
      img: '/images/features/7.jpeg',
      title: 'Karna Purana',
      desc: 'Soothing ear oil therapy to clear auditory channels.',
      time: '20 Min session'
    }
  ];

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-7 sm:mb-15">
          <div className="max-w-xl" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Our features</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Premium healing <br className="hidden sm:block" />
              <span className="font-light text-accent">vedic rituals</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto hidden md:flex" data-aos="fade-left">
            <Link to="/treatments" className="group btn-arrow inline-flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-xl hover:bg-accent transition-all text-[11px] font-bold uppercase tracking-widest shadow-md">
              <span>View All</span>
              <i className="fas fa-arrow-right arrow-right text-xs"></i>
            </Link>
            
            <div className="hidden md:flex items-center gap-2">
              <div className="custom-prev custom-nav-btn text-[#3d493a] bg-gray-200 w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all duration-300 ease-in-out cursor-pointer border border-black/5 shadow-[0_4px_15px_rgba(0,0,0,0.05)] hover:bg-[#c5a367] hover:text-white">
                <i className="fas fa-chevron-left text-xs"></i>
              </div>

              <div className="custom-next custom-nav-btn text-[#3d493a] bg-gray-200 w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all duration-300 ease-in-out cursor-pointer border border-black/5 shadow-[0_4px_15px_rgba(0,0,0,0.05)] hover:bg-[#c5a367] hover:text-white">
                <i className="fas fa-chevron-right text-xs"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            loop={true}
            grabCursor={true}
            spaceBetween={24}
            slidesPerView={1.2}
            speed={800}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ el: '.swiper-pagination-rituals', clickable: true }}
            navigation={{ nextEl: '.custom-next', prevEl: '.custom-prev' }}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            className="ritualSwiper w-full"
          >
            {rituals.map((ritual, index) => (
              <SwiperSlide key={index} className="group">
                <div className="bg-[#f9f8f4] p-5 rounded-[32px] border border-black/10 transition-all duration-500 hover:bg-white h-full">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                    <img src={ritual.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={ritual.title} />
                  </div>
                  <h3 className="text-lg text-primary font-serif mb-2 tracking-wide">{ritual.title}</h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed mb-4">{ritual.desc}</p>
                  <span className="text-accent text-[10px] font-bold uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm">{ritual.time}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination-rituals flex justify-center gap-2 mt-4 pb-10"></div>
        </div>

        <div className="flex md:hidden mt-5 justify-center" data-aos="fade-left">
          <Link to="/treatments"
             className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
            <span>view all features</span>
            <i className="fas fa-arrow-right arrow-right text-xs"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
