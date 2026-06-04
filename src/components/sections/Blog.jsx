import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogSection() {
  const blogs = [
    {
      img: '/images/blog/h1.jpeg',
      title: 'The Power of Dinacharya: Morning Rituals for Vitality',
      link: '/blog-details'
    },
    {
      img: '/images/blog/h2.jpeg',
      title: 'Understanding Your Dosha: A Guide to Internal Balance',
      link: '/blog-details'
    },
    {
      img: '/images/blog/h3.jpg',
      title: 'Healing Herbs: Top 5 Ingredients for Natural Immunity',
      link: '/blog-details'
    }
  ];

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 pb-14 md:pb-18 lg:pb-22 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="flex flex-col lg:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-15">
          <div className="max-w-2xl" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Latest Blog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight">
              Explore our latest<br className="hidden sm:block" />
              <span className="font-light text-accent">Ayurvedic insights</span>
            </h2>
          </div>
          <div className="hidden md:flex w-full lg:w-auto" data-aos="fade-left">
            <Link to="/blog" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
              <span>View All Blogs</span>
              <i className="fas fa-arrow-right arrow-right text-base"></i>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <div key={idx} className="group bg-white p-6 rounded-[32px] border border-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-aos="fade-up" data-aos-delay={idx * 200}>
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-8">
                <img src={blog.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={blog.title} />
              </div>
              <div className="px-2">
                <h3 className="text-xl lg:text-1xl text-dark font-serif mb-6 leading-snug hover:text-primary transition-colors duration-500">
                  {blog.title}
                </h3>
                <Link to={blog.link} className="inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-widest text-primary border-b border-accent/30 pb-1 group-hover:text-accent group-hover:border-accent transition-all duration-500">
                  Read More <i className="fas fa-arrow-right -rotate-45 group-hover:rotate-0 transition-transform"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex md:hidden mt-12 justify-center" data-aos="fade-left">
          <Link to="/blog" className="group btn-arrow inline-flex items-center gap-4 bg-primary text-white px-5 py-4 rounded-xl hover:bg-accent transition-all duration-500 font-bold uppercase tracking-widest text-[11px] shadow-lg">
            <span>view all blogs</span>
            <i className="fas fa-arrow-right arrow-right text-xs"></i>
          </Link>
        </div>

      </div>
    </section>
  );
}
