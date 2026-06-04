import React from 'react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      img: '/images/blog/h1.jpeg',
      tag: 'Therapy',
      title: 'The Power of Dinacharya Morning Rituals'
    },
    {
      img: '/images/blog/h2.jpeg',
      tag: 'Lifestyle',
      title: 'Understanding Your Unique Body Dosha'
    },
    {
      img: '/images/blog/h3.jpg',
      tag: 'Healing',
      title: '5 Healing Herbs for Natural Immunity'
    },
    {
      img: '/images/blog/4.webp',
      tag: 'Detox',
      title: 'The Science of Panchakarma Cleansing'
    },
    {
      img: '/images/blog/5.jpeg',
      tag: 'Nutrition',
      title: 'Eating for Your Type: Ayurvedic Diet'
    },
    {
      img: '/images/blog/4.webp',
      tag: 'Mindfulness',
      title: 'Mental Detox: Meditation for Calm'
    }
  ];

  const handlePagination = () => {
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white pb-14 md:pb-18 lg:pb-22">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {posts.map((post, idx) => (
            <div key={idx} className="group bg-white rounded-[32px] border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden" data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="relative overflow-hidden aspect-[4/3]">
                <img src={post.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 blog-img" alt={post.title} />
              </div>
              <div className="p-8">
                <span className="text-accent text-[10px] font-bold uppercase tracking-widest block mb-3">{post.tag}</span>
                <h3 className="text-xl lg:text-2xl text-dark font-serif mb-6 leading-snug blog-title">{post.title}</h3>
                <Link 
                  to={`/blog-details?title=${encodeURIComponent(post.title)}&img=${encodeURIComponent(post.img)}`}
                  className="inline-flex items-center gap-3 text-[15px] font-bold tracking-widest text-primary border-b border-accent/30 pb-1 hover:text-accent transition-all"
                >
                  Read More <i className="fas fa-arrow-right -rotate-45 group-hover:rotate-0 transition-transform"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-3">
          <button className="w-11 h-11 flex items-center justify-center rounded-[14px] bg-[#f9f8f4] text-primary font-bold border border-black/5 cursor-pointer transition-all duration-300 hover:bg-accent hover:text-white hover:border-accent" onClick={handlePagination}>
            <i className="fas fa-chevron-left text-xs"></i>
          </button>
          
          <button className="w-11 h-11 flex items-center justify-center rounded-[14px] bg-primary text-white font-bold border border-primary cursor-pointer transition-all duration-300" onClick={handlePagination}>
            1
          </button>
          
          <button className="w-11 h-11 flex items-center justify-center rounded-[14px] bg-[#f9f8f4] text-primary font-bold border border-black/5 cursor-pointer transition-all duration-300 hover:bg-accent hover:text-white hover:border-accent" onClick={handlePagination}>
            2
          </button>
          
          <button className="w-11 h-11 flex items-center justify-center rounded-[14px] bg-[#f9f8f4] text-primary font-bold border border-black/5 cursor-pointer transition-all duration-300 hover:bg-accent hover:text-white hover:border-accent" onClick={handlePagination}>
            <i className="fas fa-chevron-right text-xs"></i>
          </button>
        </div>

      </div>
    </section>
  );
}
