import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Autoplay } from 'swiper/modules';

export default function Testimonial() {
  const testimonials = [
    {
      stars: 5,
      quote: "The Panchakarma treatment completely revitalized my energy levels. I feel a sense of lightness that I haven't experienced in years.",
      img: "/images/Team/res.webp",
      name: "Sarah Jenkins",
      title: "Panchakarma Patient"
    },
    {
      stars: 5,
      quote: "I was suffering from chronic stress. The Abhyanga oil therapies and meditation rituals helped me reclaim my inner peace and balance my lifestyle.",
      img: "/images/Team/res2.webp",
      name: "Michael Thorne",
      title: "Stress Relief Session"
    },
    {
      stars: 5,
      quote: "Authentic Ayurveda at its best. The herbal consultations were precise, and the dietary plan was tailored perfectly to my biological constitution.",
      img: "/images/Team/7.jpg",
      name: "David Miller",
      title: "Holistic Lifestyle"
    }
  ];

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-15 w-full">
          <div className="flex-1" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] font-bold">
                Testimonials
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Real stories of <br className="hidden sm:block" />
              <span className="font-light text-accent">healing & transformation</span>
            </h2>
          </div>

          <div className="hidden md:flex w-full md:w-auto" data-aos="fade-left">
            <Link to="/team" className="group inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
              <span>View all</span>
              <i className="fas fa-arrow-right text-base arrow-right"></i>
            </Link>
          </div>
        </div>

        <div className="w-full">
          <Swiper
            modules={[FreeMode, Autoplay]}
            slidesPerView={1.15}
            spaceBetween={16}
            speed={600}
            grabCursor={true}
            freeMode={true}
            simulateTouch={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1.3 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 32 }
            }}
            className="testimonialSwiper overflow-visible w-full"
          >
            {testimonials.map((test, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex">
                <div className="bg-primary group p-8 sm:p-10 rounded-[40px] transition-all duration-500 hover:-translate-y-1 border border-white/5 relative overflow-hidden h-full w-full flex flex-col justify-between" data-aos="fade-up" data-aos-delay={idx * 200}>
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <i className="fas fa-quote-right text-6xl text-white"></i>
                  </div>
                  <div>
                    <div className="flex gap-1 mb-6 text-accent">
                      {Array.from({ length: test.stars }).map((_, i) => (
                        <i key={i} className="fas fa-star text-xs"></i>
                      ))}
                    </div>
                    <p className="text-white/90 font-light italic text-lg leading-relaxed mb-10 relative z-10">
                      "{test.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-accent shadow-xl">
                      <img src={test.img} className="w-full h-full object-cover" alt={test.name} />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-lg leading-tight">
                        {test.name}
                      </h4>
                      <p className="text-accent text-[10px] font-bold tracking-widest mt-1">
                        {test.title}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="flex md:hidden mt-12 justify-center" data-aos="fade-left">
          <Link to="/team" className="group inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
            <span>View all</span>
            <i className="fas fa-arrow-right text-xs arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
