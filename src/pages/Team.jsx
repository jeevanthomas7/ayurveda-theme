import React from 'react';

export default function Team() {
  const members = [
    {
      img: '/images/Team/1.webp',
      name: 'Dr. Ananda Varma',
      role: 'Chief Physician (Vaidya)'
    },
    {
      img: '/images/Team/2.jpeg',
      name: 'Brooklyn Simmons',
      role: 'Panchakarma Expert'
    },
    {
      img: '/images/Team/3.jpeg',
      name: 'Isabella Garcia',
      role: 'Marma Therapist'
    },
    {
      img: '/images/Team/4.webp',
      name: 'Leslie Alexander',
      role: 'Meditation Guide'
    },
    {
      img: '/images/Team/5.jpeg',
      name: 'Dr. Rajesh Kumar',
      role: 'Herbal Pharmacologist'
    },
    {
      img: '/images/Team/res.webp',
      name: 'Sophie Elena',
      role: 'Vedic Nutritionist'
    },
    {
      img: '/images/Team/res2.webp',
      name: 'Acharya Ved Prakash',
      role: 'Yoga Master'
    },
    {
      img: '/images/Team/6.webp',
      name: 'Sarah Sterling',
      role: 'Detox Specialist'
    }
  ];

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 bg-white overflow-hidden pb-14 md:pb-18 lg:pb-22">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 lg:gap-y-16">
          {members.map((member, idx) => (
            <div key={idx} className="text-center group" data-aos="fade-up" data-aos-delay={(idx % 4) * 100}>
              <div className="relative overflow-hidden rounded-[30px] sm:rounded-[45px] aspect-[4/5] mb-6 shadow-xl border-4 border-white transition-all duration-500 group-hover:shadow-2xl">
                <img src={member.img} className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" alt={member.name} />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3 translate-y-10 group-hover:translate-y-0">
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-lg"><i className="fab fa-facebook-f text-[10px] sm:text-xs"></i></a>
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-lg"><i className="fab fa-instagram text-[10px] sm:text-xs"></i></a>
                </div>
              </div>
              <h4 className="text-base sm:text-2xl text-primary font-serif mb-1 group-hover:text-accent transition-colors">{member.name}</h4>
              <p className="text-accent text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
