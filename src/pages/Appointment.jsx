import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Appointment() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selections, setSelections] = useState({
    treatment: '',
    doctor: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: ''
  });

  const selectTreatment = (value) => {
    setSelections(prev => ({ ...prev, treatment: value }));
  };

  const selectDoctor = (value) => {
    setSelections(prev => ({ ...prev, doctor: value }));
  };

  const selectTime = (value) => {
    setSelections(prev => ({ ...prev, time: value }));
  };

  const handleInputChange = (field, value) => {
    setSelections(prev => ({ ...prev, [field]: value }));
  };

  const isStepValid = () => {
    if (currentStep === 1) return selections.treatment !== '';
    if (currentStep === 2) return selections.doctor !== '';
    if (currentStep === 3) return selections.date !== '';
    if (currentStep === 4) return selections.time !== '';
    if (currentStep === 5) {
      return selections.name.length > 2 &&
             selections.email.includes('@') &&
             selections.phone.length > 5;
    }
    if (currentStep === 6) return true;
    return false;
  };

  const nextStep = () => {
    if (currentStep === 6) {
      alert('Appointment Scheduled Successfully!');
      navigate('/');
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  useEffect(() => {
    window.scrollTo({ top: 350, behavior: 'smooth' });
  }, [currentStep]);

  const isValid = isStepValid();

  return (
    <section className="pt-14 md:pt-18 lg:pt-22 min-h-screen pb-14 md:pb-14 lg:pb-22 bg-[#fdfcf9]">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <span className="text-primary uppercase tracking-[0.3em] text-[10px] font-bold">
                Step {currentStep} of 6
              </span>
              <span className="text-gray-400 text-xs font-medium">
                {Math.round((currentStep / 6) * 100)}% Complete
              </span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent transition-all duration-500" 
                style={{ width: `${(currentStep / 6) * 100}%` }}
              ></div>
            </div>
          </div>

          {currentStep === 1 && (
            <div className="step-content transition-all duration-700">
              <h2 className="text-3xl sm:text-5xl text-primary font-serif mb-7 sm:mb-15 text-center">
                Select clinical <span className="font-light text-accent">Service</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { id: 'Panchakarma Detox', title: 'Panchakarma', desc: 'Deep body purification', img: '/images/treatments/1.jpeg' },
                  { id: 'Shirodhara Flow', title: 'Shirodhara', desc: 'Mental stress relief', img: '/images/treatments/2.jpeg' },
                  { id: 'Abhyanga Massage', title: 'Abhyanga', desc: 'Warm oil body massage', img: '/images/treatments/3.jpeg' },
                  { id: 'Vedic Consultation', title: 'Consultation', desc: 'Pulse & Prakriti analysis', img: '/images/treatments/4.jpeg' }
                ].map(item => {
                  const isSelected = selections.treatment === item.id;
                  return (
                    <div 
                      key={item.id}
                      onClick={() => selectTreatment(item.id)}
                      className={`selection-card group p-6 sm:p-8 rounded-[40px] border shadow-sm flex items-center gap-5 sm:gap-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                        isSelected ? 'bg-primary border-primary shadow-inner text-white' : 'bg-white border-black/10'
                      }`}
                    >
                      <img src={item.img} className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shrink-0" alt={item.title} />
                      <div>
                        <h4 className={`text-lg sm:text-xl font-serif transition-colors ${isSelected ? 'text-white' : 'text-primary'}`}>{item.title}</h4>
                        <p className={`text-xs mt-1 ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="step-content transition-all duration-700">
              <h2 className="text-3xl sm:text-5xl text-primary font-serif mb-7 sm:mb-15 text-center">
                Choose your <span className="font-light text-accent">Specialist</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { id: 'Dr. Ananda Varma', name: 'Dr. Ananda Varma', role: 'Chief Vaidya', exp: '20+ Years Expertise', img: '/images/Team/2.jpeg' },
                  { id: 'Dr. Julian Marcus', name: 'Dr. Julian Marcus', role: 'Therapy Lead', exp: '15+ Years Expertise', img: '/images/Team/3.jpeg' },
                  { id: 'Isabella Sophie', name: 'Isabella Sophie', role: 'Zen Master', exp: '12+ Years Expertise', img: '/images/Team/7.jpg' }
                ].map(doctor => {
                  const isSelected = selections.doctor === doctor.id;
                  return (
                    <div 
                      key={doctor.id}
                      onClick={() => selectDoctor(doctor.id)}
                      className={`selection-card p-6 rounded-[40px] border text-center shadow-sm cursor-pointer transition-all hover:shadow-xl ${
                        isSelected ? 'bg-primary border-primary text-white' : 'bg-white border-black/10'
                      }`}
                    >
                      <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-[#f9f8f4]">
                        <img src={doctor.img} className="w-full h-full object-cover" alt={doctor.name} />
                      </div>
                      <h4 className={`text-xl font-serif mb-1 ${isSelected ? 'text-white' : 'text-primary'}`}>{doctor.name}</h4>
                      <p className={`text-[10px] font-bold uppercase tracking-widest mb-4 ${isSelected ? 'text-accent' : 'text-accent'}`}>{doctor.role}</p>
                      <p className={`text-xs ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>{doctor.exp}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="step-content transition-all duration-700">
              <h2 className="text-3xl sm:text-5xl text-primary font-serif mb-7 sm:mb-15 text-center">
                Select preferred <span className="font-light text-accent">Date</span>
              </h2>
              <div className="bg-white p-10 rounded-[40px] border border-black/10 shadow-sm max-w-lg mx-auto text-center">
                <input 
                  type="date" 
                  value={selections.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="w-full bg-[#f9f8f4] border border-black/5 rounded-2xl p-6 text-xl text-primary font-serif outline-none focus:ring-2 focus:ring-accent transition-all text-center" 
                />
                <p className="text-gray-400 text-[10px] mt-6 tracking-widest font-bold uppercase">OPD Schedule: Monday - Saturday</p>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="step-content transition-all duration-700">
              <h2 className="text-3xl sm:text-4xl text-primary font-serif mb-12 text-center">
                Select available <span className="font-light text-accent">Time Slot</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {['09:00 AM', '10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'].map(time => {
                  const isSelected = selections.time === time;
                  return (
                    <div 
                      key={time}
                      onClick={() => selectTime(time)}
                      className={`time-slot cursor-pointer border p-5 rounded-2xl text-center font-bold text-xs tracking-[0.2em] transition-all hover:border-primary ${
                        isSelected ? 'bg-primary text-white border-primary' : 'border-black/10'
                      }`}
                    >
                      {time}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="step-content transition-all duration-700">
              <h2 className="text-3xl sm:text-4xl text-primary font-serif mb-12 text-center">
                Confirm patient <span className="font-light text-accent">Contact Info</span>
              </h2>
              <div className="bg-white p-8 sm:p-12 rounded-[40px] shadow-sm border border-black/10">
                <div className="space-y-6">
                  <input 
                    type="text" 
                    placeholder="Patient Full Name" 
                    value={selections.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-black/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-accent transition-all text-black" 
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    value={selections.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-black/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-accent transition-all text-black" 
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    value={selections.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-black/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-accent transition-all text-black" 
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="step-content transition-all duration-700">
              <h2 className="text-3xl sm:text-4xl text-primary font-serif mb-5 sm:mb-7 text-center">
                Appointment <span className="font-light text-accent">Summary</span>
              </h2>
              <div className="bg-primary p-8 sm:p-12 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 opacity-5 text-[200px]">
                  <i className="fas fa-leaf"></i>
                </div>
                <div className="grid gap-8 text-sm relative z-10">
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="opacity-50 uppercase tracking-widest text-[10px] font-bold">Ritual</span>
                    <span className="font-serif text-xl text-accent">{selections.treatment}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="opacity-50 uppercase tracking-widest text-[10px] font-bold">Vaidya</span>
                    <span className="font-serif text-xl">{selections.doctor}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="opacity-50 uppercase tracking-widest text-[10px] font-bold">Schedule</span>
                    <span className="font-serif text-xl text-right">{selections.date} at {selections.time}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="opacity-50 uppercase tracking-widest text-[10px] font-bold">Patient</span>
                    <span className="font-serif text-xl">{selections.name}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center mt-12">
            <button 
              onClick={prevStep}
              className={`text-gray-400 font-bold uppercase tracking-widest text-[11px] transition-all hover:text-primary flex items-center gap-2 cursor-pointer ${
                currentStep === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <i className="fas fa-arrow-left"></i> Previous
            </button>
            <button 
              onClick={nextStep}
              disabled={!isValid}
              className="group bg-primary text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-4 transition-all disabled:opacity-20 disabled:cursor-not-allowed hover:bg-accent cursor-pointer"
            >
              <span>{isValid ? (currentStep === 6 ? 'Confirm Appointment' : 'Next Step') : 'Selection Required'}</span>
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
