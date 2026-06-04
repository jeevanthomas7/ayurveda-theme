import React from 'react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 sm:pb-22">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-start">
            
            <div data-aos="fade-right">
              <div className="flex items-center gap-3 mb-4">
                <i className="fas fa-leaf text-accent text-lg"></i>
                <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Contact Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-7">
                Get in touch <br className="hidden sm:block" />
                <span className="font-light text-accent">with our experts</span>
              </h2>
              <p className="text-gray-500 font-light text-lg leading-relaxed mb-10 max-w-md">
                We're here to support your journey to better health and well-being. Reach out today to ask questions or schedule a consultation.
              </p>

              <div className="grid grid-cols-2 gap-2 sm:gap-5 mb-12">
                <div className="p-3 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#f9f8f4] border border-black/5 flex items-center gap-2 sm:gap-5 group hover:bg-primary transition-all duration-500">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center text-white group-hover:bg-accent transition-all shrink-0">
                    <i className="fas fa-phone-alt text-[10px] sm:text-base"></i>
                  </div>
                  <div className="leading-tight">
                    <p className="text-[9px] sm:text-sm tracking-wide font-bold text-gray-400 group-hover:text-white/50">Call Us</p>
                    <p className="text-primary font-serif text-[10px] sm:text-lg group-hover:text-white">+(123) 465-789</p>
                  </div>
                </div>

                <div className="p-3 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#f9f8f4] border border-black/5 flex items-center gap-2 sm:gap-5 group hover:bg-primary transition-all duration-500">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center text-white group-hover:bg-accent transition-all shrink-0">
                    <i className="fas fa-envelope text-[10px] sm:text-base"></i>
                  </div>
                  <div className="leading-tight">
                    <p className="text-[9px] sm:text-sm tracking-wide font-bold text-gray-400 group-hover:text-white/50">Email Us</p>
                    <p className="text-primary font-serif text-[10px] sm:text-lg group-hover:text-white">info@ayurveda.com</p>
                  </div>
                </div>

                <div className="p-3 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#f9f8f4] border border-black/5 flex items-center gap-2 sm:gap-5 group hover:bg-primary transition-all duration-500">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center text-white group-hover:bg-accent transition-all shrink-0">
                    <i className="fas fa-map-marker-alt text-[10px] sm:text-base"></i>
                  </div>
                  <div className="leading-tight">
                    <p className="text-[9px] sm:text-sm tracking-wide font-bold text-gray-400 group-hover:text-white/50">Location</p>
                    <p className="text-primary font-serif text-[10px] sm:text-lg group-hover:text-white">Wellness Way</p>
                  </div>
                </div>

                <div className="p-3 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#f9f8f4] border border-black/5 flex items-center gap-2 sm:gap-5 group hover:bg-primary transition-all duration-500">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center text-white group-hover:bg-accent transition-all shrink-0">
                    <i className="fas fa-clock text-[10px] sm:text-base"></i>
                  </div>
                  <div className="leading-tight">
                    <p className="text-[9px] sm:text-sm tracking-wide font-bold text-gray-400 group-hover:text-white/50">working Hours</p>
                    <p className="text-primary font-serif text-[10px] sm:text-lg group-hover:text-white">Mon-Sat (09-18)</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="text-dark font-bold text-md tracking-widest">Follow Us:</span>
                <div className="flex gap-3">
                  <a href="#" className="w-8 h-8 rounded-full border border-black/5 bg-accent flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
                  <a href="#" className="w-8 h-8 rounded-full border border-black/5 bg-accent flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="w-8 h-8 rounded-full border border-black/5 bg-accent flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all"><i className="fab fa-twitter"></i></a>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 sm:p-12 rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.05)] border border-black/10" data-aos="fade-left">
              <h3 className="text-3xl font-serif text-primary mb-8">Send us a <span className="text-accent font-light">message</span></h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <input type="text" placeholder="First Name" className="w-full bg-[#f9f8f4] border border-black/5 rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <input type="text" placeholder="Last Name" className="w-full bg-[#f9f8f4] border border-black/5 rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none transition-all" />
                </div>
                <div className="sm:col-span-2">
                  <input type="email" placeholder="Email Address" className="w-full bg-[#f9f8f4] border border-black/5 rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none transition-all" />
                </div>
                <div className="sm:col-span-2">
                  <input type="tel" placeholder="Phone Number" className="w-full bg-[#f9f8f4] border border-black/5 rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none transition-all" />
                </div>
                <div className="sm:col-span-2">
                  <textarea rows="4" placeholder="Write your message here..." className="w-full bg-[#f9f8f4] border border-black/5 rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none transition-all"></textarea>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="group btn-arrow w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-accent transition-all duration-500 flex items-center justify-center gap-3 cursor-pointer">
                    <span>Send Message Now</span>
                    <i className="fas fa-arrow-right arrow-right"></i>
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="container mx-auto w-full">
          <div className="relative w-full h-[400px] sm:h-[500px] rounded-t-[20px] overflow-hidden shadow-2xl transition-all duration-1000" data-aos="zoom-in">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540423055452!2d-0.12133462335197116!3d51.50332401035541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1714468652431!5m2!1sen!2suk" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="London Eye Map"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
