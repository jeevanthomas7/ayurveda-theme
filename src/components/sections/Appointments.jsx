import React from 'react';

export default function Appointments() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          
          <div className="order-2 lg:order-2 border border-black/10 p-10" data-aos="fade-right">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="sm:col-span-1">
                <input type="text" placeholder="First Name" className="w-full bg-white border border-black/5 rounded-xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm" />
              </div>
              <div className="sm:col-span-1">
                <input type="text" placeholder="Last Name" className="w-full bg-white border border-black/5 rounded-xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm" />
              </div>
              <div className="sm:col-span-2">
                <input type="email" placeholder="Email Address" className="w-full bg-white border border-black/5 rounded-xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm" />
              </div>
              <div className="sm:col-span-2">
                <input type="tel" placeholder="Phone Number" className="w-full bg-white border border-black/5 rounded-xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm" />
              </div>
              <div className="col-span-1 sm:col-span-1">
                <div className="relative">
                  <select defaultValue="" className="w-full bg-white border border-black/5 rounded-xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm text-gray-500 appearance-none cursor-pointer">
                    <option value="">Select Treatment</option>
                    <option value="panchakarma">Panchakarma Detox</option>
                    <option value="abhyanga">Abhyanga Massage</option>
                    <option value="shirodhara">Shirodhara Flow</option>
                    <option value="herbal">Herbal Consultation</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <i className="fas fa-chevron-down text-[10px]"></i>
                  </div>
                </div>
              </div>
              <div className="col-span-1 sm:col-span-1">
                <input type="date" className="w-full bg-white border border-black/5 rounded-xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm text-gray-500" />
              </div>
              <div className="sm:col-span-2 mt-4">
                <button type="submit" className="group btn-arrow w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-accent transition-all duration-500 flex items-center justify-center gap-3 shadow-xl cursor-pointer">
                  <span>Book An Appointment</span>
                  <i className="fas fa-arrow-right arrow-right"></i>
                </button>
              </div>
            </form>
          </div>

          <div className="order-1 lg:order-1" data-aos="fade-left">
            <div className="flex items-center gap-3 mb-4">
              <i className="fas fa-leaf text-accent text-lg"></i>
              <span className="text-primary uppercase tracking-[0.4em] text-[11px] sm:text-[11px] font-bold">Appointment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-primary font-serif leading-tight mb-8">
              Make an <span className="font-light text-accent lowercase">appointment</span>
            </h2>
            <p className="text-gray-500 font-light text-sm lg:text-lg leading-relaxed mb-12">
              Book your personalized Ayurvedic treatment or consultation session today. Whether you’re looking for a physical detox or mental clarity.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xl shrink-0">
                  <i className="fas fa-headset"></i>
                </div>
                <div>
                  <h4 className="text-xl text-primary font-serif mb-1 tracking-wide">Customer Services</h4>
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">+91 - 123 456 7890</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xl shrink-0">
                  <i className="fas fa-clock"></i>
                </div>
                <div>
                  <h4 className="text-xl text-primary font-serif mb-1 tracking-wide">Opening Hours</h4>
                  <p className="text-gray-400 text-sm font-bold">Mon - Sat ( 09:00 - 21:00 )</p>
                  <p className="text-gray-400 text-sm font-bold">Sunday ( Closed )</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
