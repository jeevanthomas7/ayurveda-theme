import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Video() {
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef(null);

  const toggleModal = () => {
    if (isOpen) {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      setIsOpen(false);
      document.body.classList.remove('overflow-hidden');
    } else {
      setIsOpen(true);
      document.body.classList.add('overflow-hidden');
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(err => console.log("Video auto-play blocked or failed", err));
        }
      }, 50);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        toggleModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('overflow-hidden');
    };
  }, [isOpen]);

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 w-full overflow-hidden">
      <div className="w-full">
        
        <div className="relative h-[300px] sm:h-[500px] lg:h-[600px] w-full flex items-center justify-center overflow-hidden shadow-2xl">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0">
            <source src="/videos/slider.mp4" type="video/mp4" />
          </video>
          
          <div className="absolute inset-0 bg-black/40 z-10"></div>

          <button onClick={toggleModal} className="relative z-20 group flex flex-col items-center gap-5 outline-none cursor-pointer">
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/30 flex items-center justify-center transition-all duration-500 group-hover:scale-110 bg-white/10 backdrop-blur-sm">
              <span className="absolute inset-0 rounded-full bg-transparent"></span>
              <i className="fas fa-play text-white text-xl md:text-2xl ml-1"></i>
            </div>
            <span className="text-white uppercase tracking-[0.6em] text-[8px] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Watch Process</span>
          </button>
        </div>

        <div className="bg-primary relative z-20 shadow-2xl">
          <div className="px-6 py-5 md:px-12 md:py-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="max-w-3xl">
                <h2 className="text-2xl sm:text-3xl lg:text-5xl text-white font-serif leading-tight">
                  Advanced clinical excellence <br className="hidden sm:block" /> 
                  <span className="text-accent font-light">built on trust and care</span>
                </h2>
              </div>
              
              <div className="w-full lg:w-auto flex justify-center lg:justify-end">
                <Link to="/about" className="group flex items-center gap-4 bg-accent text-white px-5 py-3 sm:px-8 sm:py-4 text-xs tracking-widest rounded-xl hover:bg-white hover:text-primary transition-all duration-500 shadow-xl">
                  <span className="uppercase font-bold">Read More</span>
                  <i className="fas fa-arrow-right arrow-right transition-transform group-hover:translate-x-1"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10">
          <button onClick={toggleModal} className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/50 hover:text-accent transition-colors text-3xl outline-none cursor-pointer">
            <i className="fas fa-times"></i>
          </button>
          
          <div className="w-full max-w-6xl aspect-video bg-black rounded-[32px] overflow-hidden shadow-2xl border border-white/5">
            <video ref={videoRef} controls className="w-full h-full">
              <source src="/videos/slider.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
