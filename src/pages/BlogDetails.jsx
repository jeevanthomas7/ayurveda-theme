import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export default function BlogDetails() {
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title') || 'Blog Details';
  const img = searchParams.get('img') || '/images/blog/h1.jpeg';

  useEffect(() => {
    document.title = `${title} | Ayurveda Insights`;
  }, [title]);

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 md:pb-18 lg:pb-22">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="max-w-4xl mb-12">
          <nav className="flex items-center gap-3 text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-6" data-aos="fade-up">
            <Link to="/blog">Insights</Link>
            <i className="fas fa-chevron-right text-[7px] opacity-50"></i>
            <span className="text-primary">{title}</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl text-primary font-serif leading-[1.1] mb-8" data-aos="fade-up" data-aos-delay="100">
            {title}
          </h1>
        </div>

        <div className="relative rounded-[40px] overflow-hidden aspect-video mb-16 shadow-2xl border-[10px] border-white" data-aos="zoom-out">
          <img src={img} className="w-full h-full object-cover" alt={title} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 lg:gap-24">
          
          <article className="prose prose-neutral max-w-none text-gray-600 font-light leading-relaxed">
            <p className="text-xl sm:text-2xl text-primary font-serif border-l-4 border-accent pl-8 mb-10" data-aos="fade-up">
              "True health is the harmony between the internal biological fire and the rhythms of the natural world."
            </p>

            <div className="space-y-6" data-aos="fade-up">
              <p>Ayurveda offers a profound understanding of the human body as an extension of nature. By aligning our daily habits with solar and lunar cycles, we achieve a state of balance that modern medicine is only beginning to understand.</p>
              
              <h3 className="text-2xl text-primary font-serif pt-6">Ancient Wisdom for Modern Stress</h3>
              <p>The fast-paced lifestyle of today often leads to Vata imbalances. Through specific herbal infusions and meditative rituals, we can ground our energy and restore mental clarity.</p>

              <p>By integrating small changes—like choosing warm cooked meals over cold raw foods—you can significantly improve your metabolic fire (Agni) and overall vitality.</p>
            </div>
          </article>

          <aside className="space-y-12">
            <div className="bg-[#f9f8f4] p-8 rounded-[32px] border border-black/5" data-aos="fade-left">
              <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-primary mb-6">Recent Insights</h4>
              <div className="space-y-6">
                <Link to="/blog-details?title=Morning%20Rituals&img=%2Fimages%2Fblog%2F5.jpeg" className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm shrink-0">
                    <img src="/images/blog/5.jpeg" className="w-full h-full object-cover" alt="Morning Rituals" />
                  </div>
                  <h5 className="text-sm font-serif text-primary leading-tight group-hover:text-accent transition-colors">Morning Rituals</h5>
                </Link>
                <Link to="/blog-details?title=Finding%20Balance&img=%2Fimages%2Fblog%2Fh2.jpeg" className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm shrink-0">
                    <img src="/images/blog/h2.jpeg" className="w-full h-full object-cover" alt="Finding Balance" />
                  </div>
                  <h5 className="text-sm font-serif text-primary leading-tight group-hover:text-accent transition-colors">Finding Balance</h5>
                </Link>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}
