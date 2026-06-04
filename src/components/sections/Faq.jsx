import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      q: "What is yoga, and how can it benefit me?",
      a: "Yoga is a holistic practice combining physical postures, breathing techniques, and mindfulness. It improves flexibility, reduces stress, enhances mental clarity, and supports overall well-being."
    },
    {
      q: "Do I need prior experience to join a class?",
      a: "No prior experience is required. Our sessions are designed for all levels, from beginners to advanced practitioners, ensuring a comfortable and supportive environment."
    },
    {
      q: "What's the difference between yoga and meditation?",
      a: "Yoga focuses on physical movement and breath control, while meditation centers on mental clarity and awareness. Together, they create a balanced approach to health and inner peace."
    },
    {
      q: "How do I know which class is right for me?",
      a: "We offer a short consultation to understand your needs and recommend suitable therapies and practices tailored to your lifestyle and health goals."
    }
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-[#f9f8f4] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-15">
          <div className="max-w-3xl" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Common Inquiries</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Frequently asked<br className="hidden sm:block" />
              <span className="font-light text-accent">Ayurvedic questions</span>
            </h2>
          </div>
          <div className="hidden md:flex w-full md:w-auto" data-aos="fade-left">
            <Link to="/faq" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
              <span>View All Faqs</span>
              <i className="fas fa-arrow-right arrow-right text-base"></i>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-7 lg:gap-16 items-start">
          
          <div className="space-y-4" data-aos="fade-up">
            {faqs.map((faq, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div key={idx} className="faq-item group overflow-hidden">
                  <button 
                    onClick={() => handleToggle(idx)}
                    className={`faq-btn w-full flex items-center justify-between p-6 sm:p-8 rounded-2xl text-left transition-all duration-300 cursor-pointer ${
                      isOpen ? 'bg-primary text-white' : 'bg-white text-primary border border-black/5 hover:shadow-md'
                    }`}
                  >
                    <span className="text-base sm:text-lg font-serif pr-4">{faq.q}</span>
                    <div className={`faq-icon w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isOpen ? 'bg-white/10' : 'bg-primary/5'
                    }`}>
                      <i className={`fas ${isOpen ? 'fa-minus' : 'fa-plus'} text-[10px]`}></i>
                    </div>
                  </button>
                  {isOpen && (
                    <div className={`faq-content block px-6 sm:px-8 py-7 rounded-b-2xl -mt-4 border-t shadow-xl ${
                      isOpen ? 'text-white bg-primary border-white/10' : 'text-gray-500 bg-white border-black/5'
                    }`}>
                      <p className="font-light text-sm sm:text-base leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative mt-6 lg:mt-0 max-w-sm md:max-w-md lg:max-w-[420px] w-full mx-auto lg:ml-auto" data-aos="fade-left">
            <div className="absolute top-4 right-5 w-full h-full bg-accent/10 rounded-[40px] -z-10 rotate-2 hidden xl:block"></div>
            
            <div className="relative rounded-[28px] overflow-hidden aspect-[3/4] border-4 sm:border-6 border-white w-full transition-all duration-500 hover:scale-[1.02]">
              <img src="/images/faq.webp" className="w-full h-full object-cover" alt="Ayurveda FAQ" />
            </div>
            
            <div className="relative mt-5 sm:absolute sm:-bottom-1 sm:left-6 bg-white p-4 sm:p-5 rounded-2xl shadow-lg flex items-center gap-3 border border-black/5 w-full max-w-[240px]">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent text-sm sm:text-base shrink-0">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div>
                <p className="text-primary font-serif text-sm sm:text-base leading-tight mb-1">Still have Question?</p>
                <p className="text-gray-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest leading-none">+(123) 465-789</p>
              </div>
            </div>
          </div>

        </div>
        
        <div className="flex md:hidden mt-12 justify-center" data-aos="fade-left">
          <Link to="/faq" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
            <span>view all faq</span>
            <i className="fas fa-arrow-right arrow-right text-xs"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
