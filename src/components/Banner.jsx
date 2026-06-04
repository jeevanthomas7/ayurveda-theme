import React from 'react';
import { Link } from 'react-router-dom';

export default function Banner({ title }) {
  return (
    <section
      className="relative h-[350px] flex items-center justify-center bg-cover bg-center pt-40 sm:pt-20 md:pt-60 lg:pt-50"
      style={{ backgroundImage: `url('/images/banner.jpeg')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c0a]/55 via-[#1a1f19]/35 to-[#0a0c0a]/65"></div>

      <div className="relative text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider font-serif">{title}</h1>
        <div className="flex items-center justify-center gap-1 lg:gap-3 text-[8px] md:text-xs lg:text-[10px] mb-10 sm:mb-10 md:mb-15 lg:mb-20 pt-2 lg:pt-4 uppercase tracking-wider font-semibold">
          <Link to="/" className="hover:text-accent transition-all">
            Home
          </Link>
          <span className="text-accent/90">/</span>
          <span className="text-white">{title}</span>
        </div>
      </div>
    </section>
  );
}
