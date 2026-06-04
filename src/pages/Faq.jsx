import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('options');
  const [openFaqId, setOpenFaqId] = useState('options-0');

  const categories = [
    { id: 'options', label: 'Treatment Options' },
    { id: 'skincare', label: 'Herbal Essentials' },
    { id: 'booking', label: 'Appointment Booking' },
    { id: 'payment', label: 'Payment Plans' }
  ];

  const faqData = {
    options: [
      {
        q: 'What detoxification treatments do you offer?',
        a: 'We offer authentic Panchakarma, a five-fold detoxification process including Vamana, Nasya, and Virechana, customized to your body type.'
      },
      {
        q: 'How do I know which treatment is right for me?',
        a: 'Every journey begins with a Prakriti analysis by our Vaidyas to design a roadmap specific to your needs.'
      },
      {
        q: 'Are the treatments safe for all skin types?',
        a: 'Yes, our oils are 100% organic. We select carrier oils like sesame or coconut based on your sensitivity levels.'
      }
    ],
    skincare: [
      {
        q: 'Do you use organic essential oils?',
        a: 'We use only farm-to-bottle organic oils infused with wild-crafted Himalayan herbs.'
      },
      {
        q: 'Is Udvarthanam good for skin glow?',
        a: 'Yes, this dry herbal powder scrub exfoliates dead cells and improves skin radiance instantly.'
      }
    ],
    booking: [
      {
        q: 'How do I reschedule my visit?',
        a: 'You can reschedule via our online portal or by calling our desk 24 hours prior.'
      }
    ],
    payment: [
      {
        q: 'What payment methods are accepted?',
        a: 'We accept all major credit cards, digital wallets, and bank transfers.'
      }
    ]
  };

  const handleToggle = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const selectCategory = (catId) => {
    setActiveCategory(catId);
    setOpenFaqId(`${catId}-0`);
    const targetElement = document.getElementById(catId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 md:pb-18 lg:pb-22">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 lg:gap-20 items-start w-full">
          
          <aside className="w-full space-y-8 order-2 lg:order-1 lg:sticky lg:top-10">
            <div className="bg-[#f9f8f4] p-6 rounded-[32px] border border-black/5">
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6 block opacity-50">Categories</span>
              <nav className="flex flex-col gap-2">
                {categories.map(cat => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button 
                      key={cat.id}
                      onClick={() => selectCategory(cat.id)}
                      className={`cat-nav-btn flex items-center justify-between p-4 rounded-xl text-[13px] font-bold tracking-widest transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-primary text-white border border-transparent shadow-md' 
                          : 'text-primary/80 border border-black/5 hover:bg-white bg-transparent'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <i className="fas fa-arrow-right arrow-right text-[10px]"></i>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="bg-[#f9f8f4] p-6 rounded-[40px] border border-black/10 relative overflow-hidden group hidden lg:block text-center">
              <div className="relative rounded-3xl overflow-hidden mb-6 aspect-square shadow-lg">
                <img src="/images/Team/7.jpg" className="w-full h-full object-cover transition-all duration-700" alt="Specialist" />
              </div>
              <h4 className="text-lg text-primary font-serif mb-4 leading-tight">Reach Out for Mindful Wellness</h4>
              <Link to="/contact" className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all text-[10px] font-bold uppercase tracking-widest w-full justify-center shadow-lg hover:-translate-y-1">
                <span>Let's Talk</span>
                <i className="fas fa-arrow-right arrow-right"></i>
              </Link>
            </div>
          </aside>

          <div className="order-1 lg:order-2 w-full space-y-20">
            {categories.map(cat => (
              <div key={cat.id} id={cat.id} className="scroll-mt-32">
                <h2 className="text-3xl sm:text-5xl text-primary font-serif mb-10">
                  {cat.label.split(' ')[0]} <span className="font-light text-accent lowercase">{cat.label.split(' ').slice(1).join(' ')}</span>
                </h2>
                <div className="space-y-3">
                  {faqData[cat.id]?.map((faq, idx) => {
                    const faqId = `${cat.id}-${idx}`;
                    const isOpen = openFaqId === faqId;
                    return (
                      <div 
                        key={idx} 
                        className={`faq-item border rounded-2xl shadow-sm transition-all duration-500 overflow-hidden ${
                          isOpen ? 'bg-primary border-primary' : 'bg-white border-black/5'
                        }`}
                      >
                        <button 
                          onClick={() => handleToggle(faqId)}
                          className="faq-header w-full flex items-center justify-between p-6 sm:p-7 text-left outline-none cursor-pointer"
                        >
                          <span className={`text-base sm:text-lg font-serif ${isOpen ? 'text-white' : 'text-primary'}`}>
                            {faq.q}
                          </span>
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                            isOpen ? 'bg-white/10' : 'bg-[#f9f8f4]'
                          }`}>
                            <i className={`fas ${isOpen ? 'fa-minus text-white' : 'fa-plus text-primary'} text-[9px]`}></i>
                          </div>
                        </button>
                        {isOpen && (
                          <div className="faq-answer block px-6 sm:px-7 pb-6 -mt-2">
                            <p className={`font-light text-sm leading-relaxed border-t pt-5 ${
                              isOpen ? 'text-white/70 border-white/10' : 'text-gray-500 border-black/5'
                            }`}>
                              {faq.a}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
