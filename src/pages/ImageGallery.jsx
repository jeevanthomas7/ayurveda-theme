import React, { useState, useEffect } from 'react';

export default function ImageGallery() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const images = [
    '/images/image-gallery/1.jpeg',
    '/images/image-gallery/2.jpeg',
    '/images/image-gallery/3.jpeg',
    '/images/image-gallery/4.jpeg',
    '/images/image-gallery/5.jpeg',
    '/images/image-gallery/6.jpeg',
    '/images/image-gallery/7.jpeg',
    '/images/image-gallery/8.jpeg'
  ];

  const openGallery = (index) => {
    setCurrentIdx(index);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    setCurrentIdx((prevIdx) => (prevIdx + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIdx((prevIdx) => (prevIdx - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isModalOpen) return;
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6" data-aos="fade-up">
            {images.map((img, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-square w-full overflow-hidden rounded-2xl sm:rounded-[40px] cursor-pointer shadow-sm"
                onClick={() => openGallery(idx)}
              >
                <img src={img} className="w-full h-full object-cover object-center gallery-img" alt={`Gallery item ${idx + 1}`} />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                    <i className="fas fa-expand-alt"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center"
          onClick={closeGallery}
        >
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[1000]" onClick={e => e.stopPropagation()}>
            <div className="text-white/70 text-xs font-bold tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <span>{currentIdx + 1}</span> / <span>{images.length}</span>
            </div>
            <div className="flex gap-4">
              <button className="text-white/70 hover:text-white transition-all text-xl cursor-pointer">
                <i className="fas fa-search-plus"></i>
              </button>
              <button onClick={closeGallery} className="text-white/70 hover:text-accent transition-all text-2xl cursor-pointer">
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-2 sm:left-10 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-all z-[1001] cursor-pointer"
          >
            <i className="fas fa-chevron-left text-sm sm:text-2xl"></i>
          </button>

          <div className="relative w-full max-w-5xl h-full flex items-center justify-center py-20" onClick={e => e.stopPropagation()}>
            <img 
              src={images[currentIdx]} 
              className="max-w-full max-h-full rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,0.5)] border-4 border-white/5 object-contain transition-all duration-300 transform scale-100 opacity-100" 
              alt="Expanded view"
            />
          </div>

          <button 
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-2 sm:right-10 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-all z-[1001] cursor-pointer"
          >
            <i className="fas fa-chevron-right text-sm sm:text-2xl"></i>
          </button>
        </div>
      )}
    </>
  );
}
