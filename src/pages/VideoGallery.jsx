import React, { useState, useEffect } from 'react';

export default function VideoGallery() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState('');

  const gallery = [
    { title: 'Morning Sadhana', img: '/images/video-overlay/1.webp' },
    { title: 'Panchakarma Flow', img: '/images/video-overlay/2.jpeg' },
    { title: 'Herbal Wisdom', img: '/images/video-overlay/3.jpeg' },
    { title: 'Oil Therapies', img: '/images/video-overlay/4.jpeg' },
    { title: 'Mindful Breath', img: '/images/video-overlay/5.jpeg' },
    { title: 'Healing Hands', img: '/images/video-overlay/6.webp' },
    { title: 'Detox Ritual', img: '/images/video-overlay/7.webp' },
    { title: 'Natural Balance', img: '/images/video-overlay/8.jpeg' },
    { title: 'Vedic Life', img: '/images/video-overlay/9.jpeg' }
  ];

  const openVideo = (id) => {
    setActiveVideoId(id);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setIsModalOpen(false);
    setActiveVideoId('');
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeVideo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isModalOpen]);

  return (
    <>
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 md:pb-18 lg:pb-22">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
            {gallery.map((item, index) => (
              <div 
                key={index}
                className="group relative aspect-[16/10] rounded-[40px] overflow-hidden cursor-pointer shadow-xl"
                data-aos="fade-up" 
                data-aos-delay={index * 50}
                onClick={() => openVideo('Y-x0efG1seA')}
              >
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  alt={item.title} 
                />
                <div className="absolute inset-0 bg-primary/40 opacity-40 group-hover:opacity-60 transition-all duration-500"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-20">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-transparent border border-white/100 flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 transition-all duration-500">
                    <i className="fas fa-play ml-1 text-lg"></i>
                  </div>
                  <h3 className="text-white font-serif text-lg sm:text-xl tracking-wide">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[9999] bg-[#1a1f19]/50 backdrop-blur-2xl flex flex-col items-center justify-center p-4"
          onClick={closeVideo}
        >
          <button 
            onClick={closeVideo} 
            className="absolute top-6 right-6 text-white/50 hover:text-accent transition-colors text-3xl cursor-pointer"
          >
            <i className="fas fa-times"></i>
          </button>
          <div className="w-full max-w-5xl aspect-video rounded-[32px] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/5" onClick={e => e.stopPropagation()}>
            <iframe 
              className="w-full h-full" 
              src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`} 
              frameBorder="0" 
              allow="autoplay; encrypted-media" 
              allowFullScreen
              title="YouTube video player"
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
