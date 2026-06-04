import React from 'react';
import { Link } from 'react-router-dom';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Faq from '../components/sections/Faq';

export default function AllTreatments() {
  const therapies = [
    {
      img: '/images/treatments/1.jpeg',
      title: 'Panchakarma Detox',
      desc: 'A deep five-fold purification process designed to eliminate deep-seated toxins and restore your metabolic fire.',
      link: '/treatments/panchakarma'
    },
    {
      img: '/images/treatments/2.jpeg',
      title: 'Pizhichil',
      desc: 'A continuous stream of warm medicated oil on the forehead to stabilize the nervous system and induce deep silence.',
      link: '/treatments/pizhical'
    },
    {
      img: '/images/treatments/3.jpeg',
      title: 'Abhyanga Massage',
      desc: 'Synchronized full-body massage using warm herb-infused oils to improve lymphatic drainage and muscle vitality.',
      link: '/treatments/massage'
    },
    {
      img: '/images/treatments/4.jpeg',
      title: 'Swedana Steam',
      desc: 'Medicated herbal steam bath that opens the pores and liquefies toxins for easy elimination from the body.',
      link: '#'
    },
    {
      img: '/images/treatments/5.jpeg',
      title: 'Udvarthanam Scrub',
      desc: 'A dry herbal powder massage used primarily for weight management and improving skin texture and glow.',
      link: '#'
    },
    {
      img: '/images/treatments/6.jpeg',
      title: 'Karna Purana',
      desc: 'Traditional ear therapy using warm medicated oils to clear auditory channels and balance the Vata dosha.',
      link: '#'
    }
  ];

  return (
    <>
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 sm:pb-22">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 w-full">
            {therapies.map((therapy, idx) => (
              <div key={idx} className="group bg-white rounded-[40px] border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 p-4" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="relative overflow-hidden rounded-[32px] aspect-[4/3] mb-8">
                  <img src={therapy.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={therapy.title} />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                </div>
                <div className="px-4 pb-6">
                  <h3 className="text-2xl text-primary font-serif mb-4 group-hover:text-accent transition-colors duration-500">{therapy.title}</h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed mb-8">{therapy.desc}</p>
                  <div className="flex justify-start">
                    <Link to={therapy.link} className="group/btn flex items-center gap-3 hover:bg-[#f9f8f4] bg-primary text-white hover:text-primary px-6 py-3 rounded-2xl transition-all duration-500 border border-black/10 font-bold text-[10px] tracking-widest">
                      <span>Explore Therapy</span>
                      <i className="fas fa-arrow-right arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex md:hidden mt-12 justify-center" data-aos="fade-left">
            <Link to="/appointment" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
              <span>Book consultation</span>
              <i className="fas fa-arrow-right arrow-right text-xs"></i>
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <div className="pb-14 md:pb-18 lg:pb-22">
        <Faq />
      </div>
    </>
  );
}
