import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Panchakarma() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const videoRef = useRef(null);

  const mediaItems = [
    { type: 'video', src: '/videos/slider.mp4' },
    { type: 'image', src: '/images/treatments/sub/1.jpeg' },
    { type: 'image', src: '/images/treatments/sub/2.jpeg' },
    { type: 'image', src: '/images/treatments/sub/3.jpeg' },
    { type: 'image', src: '/images/treatments/sub/5.jpeg' }
  ];

  const openMediaModal = (index) => {
    setActiveIdx(index);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeMediaModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  const changeMedia = (dir) => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setActiveIdx((prevIdx) => (prevIdx + dir + mediaItems.length) % mediaItems.length);
  };

  useEffect(() => {
    if (isModalOpen && mediaItems[activeIdx].type === 'video' && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(err => console.log(err));
    }
  }, [activeIdx, isModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isModalOpen) return;
      if (e.key === 'ArrowRight') changeMedia(1);
      if (e.key === 'ArrowLeft') changeMedia(-1);
      if (e.key === 'Escape') closeMediaModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isModalOpen]);

  return (
    <>
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 md:pb-22">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center mb-10 lg:mb-15">
            <div data-aos="fade-right">
              <div className="flex items-center gap-3 mb-4">
                <i className="fas fa-leaf text-accent text-lg"></i>
                <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Panchakarma Detox</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-8 tracking-tighter">
                The five actions of <br className="hidden sm:block" /> 
                <span className="font-light text-accent lowercase">cellular rejuvenation</span>
              </h2>
              <p className="text-gray-500 font-light text-lg leading-relaxed max-w-xl mb-10">
                Panchakarma is the ultimate healing experience for detoxifying the body and strengthening the immune system. It goes beyond simple relaxation, reaching deep into the tissues to eliminate accumulated toxins.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-4">
                  <div className="w-12 h-12 rounded-full border-4 border-white bg-accent flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110 z-20">
                    <i className="fas fa-leaf text-xs"></i>
                  </div>
                  <div className="w-12 h-12 rounded-full border-4 border-white bg-primary flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110 z-10">
                    <i className="fas fa-award text-xs"></i>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-primary font-bold text-[11px] uppercase tracking-[0.2em] leading-none">Clinically Proven</span>
                  <span className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-medium mt-1">Ancient Vedic Science</span>
                </div>
              </div>
            </div>

            <div className="relative w-full aspect-[4/3] sm:aspect-video rounded-[40px] overflow-hidden shadow-2xl border-8 border-[#f9f8f4] cursor-pointer group" data-aos="fade-left" onClick={() => openMediaModal(0)}>
              <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0">
                <source src="/videos/slider.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-all flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white text-2xl transform scale-90 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                  <i className="fas fa-play ml-1"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="py-0 md:py-0 border-y border-gray-100 mb-10 lg:mb-15 w-full" data-aos="fade-up">
            <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 py-8">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif mb-4 leading-tight">
                How Our <span className="text-accent">Process</span> Works
              </h3>
              <div className="grid md:grid-cols-2 gap-10 lg:gap-20 text-gray-500 font-light text-base sm:text-lg leading-relaxed text-left">
                <p>Authentic Panchakarma works by identifying your unique <strong>Prakriti</strong>. Our treatments aim to remove deep-seated toxins (Ama) from tissues and restore the biological fire (Agni). This is not merely a detox, but a sacred science designed to reboot your entire system from the cellular level up.</p>
                <p>Designed for the modern world but rooted in 5,000 years of Vedic wisdom, this process creates a perfect environment for longevity and mental peace. We integrate personalized nutrition, specific yoga asanas, and master-crafted herbal oils to ensure your journey is permanent and profound.</p>
              </div>
              <div className="mt-12 flex justify-center">
                <Link to="/contact" className="group inline-flex items-center gap-4 text-primary hover:text-accent font-bold uppercase tracking-[0.3em] text-[11px] transition-all">
                  <span>Learn about our herbal science</span>
                  <i className="fas fa-arrow-right arrow-right transition-transform group-hover:translate-x-2"></i>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 lg:mb-15">
            <div className="bg-primary p-6 sm:p-10 rounded-[35px] sm:rounded-[45px] text-white shadow-xl transition-all duration-500 hover:-translate-y-2 border border-white/5 group" data-aos="fade-up">
              <span className="text-accent font-serif text-2xl sm:text-3xl mb-4 sm:mb-6 block opacity-40 group-hover:opacity-100 transition-opacity italic">01.</span>
              <h4 className="text-lg sm:text-xl font-serif mb-3 tracking-wide uppercase">Diagnosis</h4>
              <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">Pulse reading and assessment to identify biological blocks.</p>
            </div>
            <div className="bg-primary p-6 sm:p-10 rounded-[30px] sm:rounded-[45px] text-white shadow-xl transition-all duration-500 hover:-translate-y-2 border border-white/5 group" data-aos="fade-up" data-aos-delay="100">
              <span className="text-accent font-serif text-2xl sm:text-3xl mb-4 sm:mb-6 block opacity-40 group-hover:opacity-100 transition-opacity italic">02.</span>
              <h4 className="text-lg sm:text-xl font-serif mb-3 tracking-wide uppercase">Preparation</h4>
              <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">Internal oleation to loosen toxins from deep tissues.</p>
            </div>
            <div className="bg-primary p-6 sm:p-10 rounded-[30px] sm:rounded-[45px] text-white shadow-xl transition-all duration-500 hover:-translate-y-2 border border-white/5 group" data-aos="fade-up" data-aos-delay="200">
              <span className="text-accent font-serif text-2xl sm:text-3xl mb-4 sm:mb-6 block opacity-40 group-hover:opacity-100 transition-opacity italic">03.</span>
              <h4 className="text-lg sm:text-xl font-serif mb-3 tracking-wide uppercase">Elimination</h4>
              <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">Systematic removal of waste through Vedic rituals.</p>
            </div>
            <div className="bg-accent p-6 sm:p-10 rounded-[30px] sm:rounded-[45px] flex flex-col justify-center text-center items-center group shadow-2xl relative overflow-hidden" data-aos="fade-up" data-aos-delay="300">
              <div className="absolute -bottom-6 -right-6 opacity-20 group-hover:scale-110 transition-transform duration-1000">
                <i className="fas fa-spa text-[80px] sm:text-[150px] text-white"></i>
              </div>
              <h3 className="text-lg sm:text-2xl text-white font-serif mb-4 sm:mb-8 leading-tight relative z-10 tracking-widest uppercase">Consult Now</h3>
              <Link to="/appointment" className="group/btn relative z-10 w-full sm:w-auto px-4 sm:px-10 py-3 sm:py-4 bg-primary text-white rounded-xl sm:rounded-2xl font-bold uppercase tracking-widest text-[8px] sm:text-[10px] hover:bg-white hover:text-primary transition-all duration-500 flex items-center justify-center gap-2 sm:gap-3">
                <span>Book Now</span>
                <i className="fas fa-arrow-right -rotate-45 group-hover/btn:rotate-0 transition-transform"></i>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8" data-aos="fade-up">
            <div className="group relative rounded-[30px] sm:rounded-[40px] overflow-hidden aspect-square shadow-lg border-4 sm:border-8 border-[#f9f8f4] cursor-pointer" onClick={() => openMediaModal(1)}>
              <img src="/images/treatments/sub/1.jpeg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 gallery-img" alt="detox 1" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"><i className="fas fa-expand text-white text-xl"></i></div>
            </div>
            <div className="group relative rounded-[30px] sm:rounded-[40px] overflow-hidden aspect-square shadow-lg border-4 sm:border-8 border-[#f9f8f4] cursor-pointer" onClick={() => openMediaModal(2)}>
              <img src="/images/treatments/sub/2.jpeg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 gallery-img" alt="detox 2" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"><i className="fas fa-expand text-white text-xl"></i></div>
            </div>
            <div className="group relative rounded-[30px] sm:rounded-[40px] overflow-hidden aspect-square shadow-lg border-4 sm:border-8 border-[#f9f8f4] cursor-pointer" onClick={() => openMediaModal(3)}>
              <img src="/images/treatments/sub/3.jpeg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 gallery-img" alt="detox 3" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"><i className="fas fa-expand text-white text-xl"></i></div>
            </div>
            <div className="group relative rounded-[30px] sm:rounded-[40px] overflow-hidden aspect-square shadow-lg border-4 sm:border-8 border-[#f9f8f4] cursor-pointer" onClick={() => openMediaModal(4)}>
              <img src="/images/treatments/sub/5.jpeg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 gallery-img" alt="detox 4" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"><i className="fas fa-expand text-white text-xl"></i></div>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div onClick={closeMediaModal} className="fixed inset-0 z-[999] bg-dark/95 backdrop-blur-xl flex flex-col items-center justify-center p-4">
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[1000]" onClick={e => e.stopPropagation()}>
            <div className="text-white/50 text-[10px] font-bold uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <span>{activeIdx + 1}</span> / <span>{mediaItems.length}</span>
            </div>
            <button onClick={closeMediaModal} className="text-white/50 hover:text-accent transition-colors text-3xl p-2 cursor-pointer">
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <button onClick={(e) => { e.stopPropagation(); changeMedia(-1); }} className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-all z-[1001] cursor-pointer">
            <i className="fas fa-chevron-left"></i>
          </button>

          <div className="w-full max-w-5xl h-[70vh] flex items-center justify-center" onClick={e => e.stopPropagation()}>
            {mediaItems[activeIdx].type === 'image' ? (
              <img src={mediaItems[activeIdx].src} className="max-w-full max-h-full rounded-3xl shadow-2xl border-4 border-white/10 object-contain" alt="modal view" />
            ) : (
              <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <video ref={videoRef} controls className="w-full h-full object-cover">
                  <source src={mediaItems[activeIdx].src} type="video/mp4" />
                </video>
              </div>
            )}
          </div>

          <button onClick={(e) => { e.stopPropagation(); changeMedia(1); }} className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-all z-[1001] cursor-pointer">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}
    </>
  );
}
