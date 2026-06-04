import React from 'react';
import { Link } from 'react-router-dom';
import AboutUsSection from '../components/sections/AboutUs';
import WhatWeDo from '../components/sections/WhatWeDo';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Features from '../components/sections/Features';
import Testimonial from '../components/sections/Testimonial';
import Appointments from '../components/sections/Appointments';
import Faq from '../components/sections/Faq';

export default function About() {
  return (
    <>
      <AboutUsSection />

      {/* Our Approach Section */}
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">
            
            <div className="relative z-20 order-1 lg:order-1" data-aos="fade-right">
              <div className="flex items-center gap-3 mb-4">
                <i className="fas fa-leaf text-accent text-lg"></i>
                <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">our approach</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-12">
                A holistic gateway to <br className="hidden sm:block" />
                <span className="font-light text-accent">eternal vitality</span>
              </h2>

              <div className="grid grid-cols-1 gap-6 relative">
                <div className="absolute left-6 top-0 bottom-0 w-px bg-accent/20 hidden md:block"></div>

                <div className="group relative bg-[#f9f8f4] p-8 rounded-[30px] transition-all duration-500 hover:bg-primary border border-black/10 hover:shadow-2xl hover:-translate-y-1" data-aos="fade-up">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary font-serif font-bold text-xl shrink-0 group-hover:bg-accent group-hover:text-white transition-all">01</div>
                    <div>
                      <h4 className="text-lg text-primary font-serif mb-1 group-hover:text-white transition-colors">Prakriti Alignment</h4>
                      <p className="text-gray-500 text-sm font-light group-hover:text-white/70 transition-colors">Restoring your internal biological rhythm through personalized pulse analysis.</p>
                    </div>
                  </div>
                </div>

                <div className="group relative bg-[#f9f8f4] p-8 rounded-[30px] transition-all duration-500 hover:bg-primary border border-black/10 hover:shadow-2xl hover:-translate-y-1" data-aos="fade-up" data-aos-delay="100">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary font-serif font-bold text-xl shrink-0 group-hover:bg-accent group-hover:text-white transition-all">02</div>
                    <div>
                      <h4 className="text-lg text-primary font-serif mb-1 group-hover:text-white transition-colors">Cellular Cleansing</h4>
                      <p className="text-gray-500 text-sm font-light group-hover:text-white/70 transition-colors">Traditional Swedana and Shirodhara rituals to purify physical and mental channels.</p>
                    </div>
                  </div>
                </div>

                <div className="group relative bg-[#f9f8f4] p-8 rounded-[30px] transition-all duration-500 hover:bg-primary border border-black/10 hover:shadow-2xl hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary font-serif font-bold text-xl shrink-0 group-hover:bg-accent group-hover:text-white transition-all">03</div>
                    <div>
                      <h4 className="text-lg text-primary font-serif mb-1 group-hover:text-white transition-colors">Agni Stabilization</h4>
                      <p className="text-gray-500 text-sm font-light group-hover:text-white/70 transition-colors">Fueling your digestive fire with organic nutrition and potent herbal protocols.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end" data-aos="fade-left">
              <div className="relative w-full max-w-[500px]">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
                
                <div className="relative z-10 rounded-[80px] overflow-hidden aspect-[4/5] border-[12px] border-white group">
                  <img src="/images/approach1.jpeg"
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Yoga" />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all duration-700"></div>
                </div>

                <div className="absolute -bottom-10 -left-6 sm:-left-45 z-20 w-40 sm:w-56 h-auto p-4 sm:p-6 bg-white rounded-3xl" data-aos="zoom-in" data-aos-delay="400">
                  <div className="relative rounded-t-2xl overflow-hidden mb-4 hidden xl:block">
                    <img src="/images/approach2.jpeg" alt="Herbs" className="w-full h-24 sm:h-32 object-cover" />
                  </div>
                  <h5 className="text-primary font-serif text-sm sm:text-lg mb-1 leading-tight">Authentic Herbs</h5>
                  <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">Traditionally Prepared</p>
                </div>

                <div className="absolute -right-6 top-1/2 -translate-y-1/2 select-none pointer-events-none hidden xl:block opacity-5">
                  <h2 className="text-[140px] font-black text-primary uppercase tracking-tighter [writing-mode:vertical-lr] rotate-180">
                    RENEW
                  </h2>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <WhatWeDo />

      {/* Who We Are Section */}
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="relative flex justify-center" data-aos="fade-right">
              <div className="absolute inset-0 flex items-center justify-center opacity-10 animate-[spin_20s_linear_infinite]">
                <i className="fas fa-dharmachakra text-[300px] sm:text-[500px] text-primary opacity-85"></i>
              </div>
              <img src="/images/who-we-are-image.png"
                   className="relative z-10 w-full max-w-[500px] h-auto object-cover rounded" alt="Yoga Pose" />
            </div>

            <div data-aos="fade-left">
              <div className="flex items-center gap-3 mb-6">
                <i className="fas fa-leaf text-accent text-lg"></i>
                <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Who We Are</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-8">
                Fostering balance through <br className="hidden sm:block" />
                <span className="font-light text-accent">mindful living practices</span>
              </h2>
              <p className="text-gray-500 font-light text-lg leading-relaxed mb-10">
                We help individuals achieve harmony and well-being by integrating traditional Ayurvedic medicine, meditation, and mindfulness into daily life.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center shrink-0">
                    <i className="fas fa-user-tie text-accent text-sm"></i>
                  </div>
                  <div>
                    <h4 className="text-primary font-serif text-lg mb-1">Expert Doctors</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">Generations of Vedic clinical expertise.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center shrink-0">
                    <i className="fas fa-spa text-accent text-sm"></i>
                  </div>
                  <div>
                    <h4 className="text-primary font-serif text-lg mb-1">Holistic Care</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">Complete body-mind rejuvenation.</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center md:justify-start w-full md:w-auto" data-aos="fade-left">
                <Link to="/appointment" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-10 py-4 rounded-2xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px]">
                  <span>Book An Appointment</span>
                  <i className="fas fa-arrow-right arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Our Expertise Section */}
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-5 items-center">
            
            <div data-aos="fade-right">
              <div className="flex items-center gap-3 mb-6">
                <i className="fas fa-leaf text-accent text-lg"></i>
                <span className="text-primary uppercase tracking-[0.4em] text-[10px] sm:text-[11px] font-bold">Our Expertise</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-8">
                Expert techniques for <br className="hidden sm:block" /> 
                <span className="font-light text-accent">inner peace mastery</span>
              </h2>
              <p className="text-gray-500 font-light text-lg leading-relaxed mb-10">
                Discover proven practices and techniques designed to cultivate inner peace and balance. Our expert-guided sessions provide a roadmap for long-term health.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                <li className="flex items-center gap-3 text-primary font-medium text-sm italic">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span> Guided Practices for Inner Peace
                </li>
                <li className="flex items-center gap-3 text-primary font-medium text-sm italic">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span> Mental Focus Mindful Living
                </li>
              </ul>

              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-primary font-serif text-lg">Meditation</span>
                    <span className="text-primary font-bold text-sm">95%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#f9f8f4] rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '95%' }} data-aos="slide-right" data-aos-delay="200"></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-primary font-serif text-lg">Breathwork</span>
                    <span className="text-primary font-bold text-sm">88%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#f9f8f4] rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '88%' }} data-aos="slide-right" data-aos-delay="400"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end mt-12 lg:mt-0" data-aos="fade-left">
              <div className="relative w-full max-w-[580px] flex items-center">
                <div className="flex justify-center relative z-10 w-[90%] sm:w-[80%] mx-auto sm:ml-auto rounded-[40px] sm:rounded-[60px] overflow-hidden border-[10px] sm:border-[15px] border-white">
                  <img src="/images/expert.jpeg" className="w-full h-full object-cover aspect-[4/5]" alt="Expertise Main" />
                </div>
                <div className="absolute left-0 top-5 z-20 w-[45%] rounded-[30px] overflow-hidden border-8 border-white hidden sm:block" data-aos="zoom-in" data-aos-delay="300">
                  <img src="/images/features/1.jpg" className="w-full aspect-square object-cover" alt="Zen 1" />
                </div>
                <div className="absolute left-0 bottom-5 z-20 w-[45%] rounded-[30px] overflow-hidden border-8 border-white hidden sm:block" data-aos="zoom-in" data-aos-delay="500">
                  <img src="/images/features/2.webp" className="w-full aspect-square object-cover" alt="Zen 2" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Features />

      {/* Our Team Section */}
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 sm:mb-16 w-full">
            <div className="flex-1" data-aos="fade-right">
              <div className="flex items-center gap-3 mb-4">
                <i className="fas fa-leaf text-accent text-lg"></i>
                <span className="text-primary uppercase tracking-[0.4em] text-[11px] font-bold">Our Team</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
                Our experts member your <br className="hidden sm:block" /> 
                <span className="font-light text-accent">wellness journey</span>
              </h2>
            </div>
            
            <div className="hidden md:flex justify-end" data-aos="fade-left">
              <Link to="/team" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
                <span>View All Member</span>
                <i className="fas fa-arrow-right arrow-right text-xs"></i>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            <div className="group bg-[#f9f8f4] rounded-[24px] sm:rounded-[40px] overflow-hidden border border-black/10 hover:bg-white transition-all duration-500" data-aos="fade-up">
              <div className="aspect-square sm:aspect-[4/3] overflow-hidden">
                <img src="/images/Team/1.webp" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Team" />
              </div>
              <div className="p-4 sm:p-8 text-center">
                <h4 className="text-sm sm:text-xl text-primary font-serif mb-1 group-hover:text-accent transition-colors">Dr. Aradhana R.</h4>
                <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold mb-4">Lead Physician</p>
                <div className="flex justify-center gap-3">
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-facebook-f text-[10px] sm:text-xs"></i></a>
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-instagram text-[10px] sm:text-xs"></i></a>
                </div>
              </div>
            </div>

            <div className="group bg-[#f9f8f4] rounded-[24px] sm:rounded-[40px] overflow-hidden border border-black/10 hover:bg-white transition-all duration-500" data-aos="fade-up" data-aos-delay="100">
              <div className="aspect-square sm:aspect-[4/3] overflow-hidden">
                <img src="/images/Team/2.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Team" />
              </div>
              <div className="p-4 sm:p-8 text-center">
                <h4 className="text-sm sm:text-xl text-primary font-serif mb-1 group-hover:text-accent transition-colors">Brooklyn S.</h4>
                <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold mb-4">Yoga Therapist</p>
                <div className="flex justify-center gap-3">
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-facebook-f text-[10px] sm:text-xs"></i></a>
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-instagram text-[10px] sm:text-xs"></i></a>
                </div>
              </div>
            </div>

            <div className="group bg-[#f9f8f4] rounded-[24px] sm:rounded-[40px] overflow-hidden border border-black/10 hover:bg-white transition-all duration-500" data-aos="fade-up" data-aos-delay="200">
              <div className="aspect-square sm:aspect-[4/3] overflow-hidden">
                <img src="/images/Team/3.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Team" />
              </div>
              <div className="p-4 sm:p-8 text-center">
                <h4 className="text-sm sm:text-xl text-primary font-serif mb-1 group-hover:text-accent transition-colors">Isabella G.</h4>
                <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold mb-4">Meditation Coach</p>
                <div className="flex justify-center gap-3">
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-facebook-f text-[10px] sm:text-xs"></i></a>
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-instagram text-[10px] sm:text-xs"></i></a>
                </div>
              </div>
            </div>

            <div className="group bg-[#f9f8f4] rounded-[24px] sm:rounded-[40px] overflow-hidden border border-black/10 hover:bg-white transition-all duration-500" data-aos="fade-up" data-aos-delay="300">
              <div className="aspect-square sm:aspect-[4/3] overflow-hidden">
                <img src="/images/Team/1.webp" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Team" />
              </div>
              <div className="p-4 sm:p-8 text-center">
                <h4 className="text-sm sm:text-xl text-primary font-serif mb-1 group-hover:text-accent transition-colors">Leslie A.</h4>
                <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold mb-4">Herbal Expert</p>
                <div className="flex justify-center gap-3">
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-facebook-f text-[10px] sm:text-xs"></i></a>
                  <a href="#" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm border border-black/5"><i className="fab fa-instagram text-[10px] sm:text-xs"></i></a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex md:hidden mt-12 justify-center" data-aos="fade-left">
            <Link to="/team" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
              <span>view all members</span>
              <i className="fas fa-arrow-right arrow-right text-xs"></i>
            </Link>
          </div>

        </div>
      </section>

      <Testimonial />

      <Appointments />

      <div className="pb-14 md:pb-18 lg:pb-22">
        <Faq />
      </div>
    </>
  );
}
