import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';

export default function WhatWeDo() {
  const steps = [
    {
      num: '01',
      img: '/images/home-wt-we-do/1.jpeg',
      title: 'Individualized Diagnosis',
      desc: 'We begin by identifying your unique Prakriti and imbalances through traditional consultation.',
    },
    {
      num: '02',
      img: '/images/home-wt-we-do/2.jpeg',
      title: 'Internal Purification',
      desc: 'Panchakarma and oil therapies cleanse toxins and restore natural balance.',
    },
    {
      num: '03',
      img: '/images/home-wt-we-do/3.jpeg',
      title: 'Biological Restoration',
      desc: 'Herbal treatments and daily routines maintain long-term wellness.',
    },
  ];

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden text-left pb-14">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-7 sm:mb-15">
          <div className="max-w-2xl" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] font-bold">Wt we Do</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Nature's path to<br className="hidden sm:block" />
              <span className="font-light text-accent">complete wellness</span>
            </h2>
          </div>

          <div className="hidden md:flex w-full md:w-auto" data-aos="fade-left">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg"
            >
              <span>Contact Now</span>
              <i className="fas fa-arrow-right text-base transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
            </Link>
          </div>
        </div>

        <Swiper
          slidesPerView={1.15}
          spaceBetween={16}
          breakpoints={{
            640: { slidesPerView: 1.3 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
          className="whatSwiper overflow-visible"
        >
          {steps.map((item, idx) => (
            <SwiperSlide key={idx} className="!h-auto flex">
              <div
                className="group border border-black/10 p-5 rounded-2xl flex flex-col h-full w-full transition-all duration-500 hover:shadow-xl bg-white"
                data-aos="fade-up"
                data-aos-delay={idx * 200}
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl aspect-video">
                  <img
                    src={item.img}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={item.title}
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-primary font-serif font-bold">{item.num}</span>
                  </div>
                </div>

                <h3 className="text-xl lg:text-2xl text-primary font-serif mb-3 lg:mb-4 group-hover:text-accent transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm lg:text-base font-light leading-relaxed mb-6 flex-grow">
                  {item.desc}
                </p>
                <div className="w-12 h-[2px] bg-accent transition-all duration-500 group-hover:w-full"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex md:hidden mt-7 justify-center" data-aos="fade-left">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg"
          >
            <span>Contact now</span>
            <i className="fas fa-arrow-right text-xs transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
