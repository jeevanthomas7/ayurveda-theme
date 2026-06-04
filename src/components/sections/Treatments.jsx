import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';

export default function Treatments() {
  const treatments = [
    {
      img: '/images/home-treatments/1.jpeg',
      title: 'Panchakarma Detox',
      desc: 'Complete cellular cleansing to restore natural metabolic rhythm and energy.',
    },
    {
      img: '/images/home-treatments/2.jpeg',
      title: 'Abhyanga Massage',
      desc: 'Rhythmic warm oil therapy to improve circulation and calm the nervous system.',
    },
    {
      img: '/images/home-treatments/3.jpeg',
      title: 'Shirodhara Flow',
      desc: 'A continuous stream of herbal oil on the forehead for deep mental clarity.',
    },
    {
      img: '/images/home-treatments/4.jpeg',
      title: 'Herbal Healing',
      desc: 'Custom organic formulations designed to balance specific biological doshas.',
    },
  ];

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 overflow-hidden text-left bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-15 w-full">
          <div className="max-w-2xl" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-[#3d493a] uppercase tracking-[0.4em] text-[11px] font-bold">
                Our treatments
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Authentic Ayurveda &<br className="hidden sm:block" />
              <span className="font-light text-accent">Treatment Services</span>
            </h2>
          </div>

          <div className="hidden md:flex justify-end" data-aos="fade-left">
            <Link
              to="/treatments"
              className="group inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg"
            >
              <span>View All Treatments</span>
              <i className="fas fa-arrow-right text-base transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
            </Link>
          </div>
        </div>

        <Swiper
          slidesPerView={1.15}
          spaceBetween={16}
          breakpoints={{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 4, spaceBetween: 32 },
          }}
          className="treatmentSwiper overflow-visible"
        >
          {treatments.map((item, idx) => (
            <SwiperSlide key={idx} className="!h-auto flex">
              <div
                className="group bg-white rounded-[20px] overflow-hidden border border-black/10 transition-all duration-700 p-3 flex flex-col w-full"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <div className="relative overflow-hidden rounded-[15px] aspect-[4/3] mb-6">
                  <img
                    src={item.img}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    alt={item.title}
                  />
                </div>
                <div className="px-4 pb-3 flex flex-col flex-grow">
                  <h3 className="text-xl text-primary font-serif mb-3 group-hover:text-accent transition-colors duration-500">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed mb-6 flex-grow">{item.desc}</p>
                  <Link
                    to="/treatments"
                    className="flex justify-start text-[10px] font-bold uppercase tracking-[0.2em] text-[#3d493a] hover:text-accent transition-all"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 text-center pb-12" data-aos="fade-up">
          <span className="bg-accent text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-full shadow-sm">
            New Ritual
          </span>
          <p className="text-gray-500 text-sm font-light italic leading-relaxed">
            Experience the journey of self-healing.{' '}
            <Link
              to="/appointment"
              className="text-[#3d493a] font-bold border-b border-[#c5a367] hover:text-accent transition-colors ml-1"
            >
              Schedule Consultation
            </Link>
          </p>
        </div>

        <div className="mt-10 flex justify-center md:hidden pb-12" data-aos="fade-left">
          <Link
            to="/treatments"
            className="group inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg"
          >
            <span>View All Treatments</span>
            <i className="fas fa-arrow-right text-xs transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
