import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const times = ["09:00", "10:30", "14:00", "15:30", "17:00"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleNext = () => {
    if (step === 3) {
      if (validateStep3()) {
        confirmBooking();
      }
    } else {
      setStep(step + 1);
    }
  };
  const handleBack = () => setStep(step - 1);

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    if (!userData.firstName.trim()) newErrors.firstName = "Requis";
    if (!userData.lastName.trim()) newErrors.lastName = "Requis";
    if (!userData.email.trim()) {
      newErrors.email = "Requis";
    } else if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newErrors.email = "Invalide";
    }
    if (!userData.phone.trim()) newErrors.phone = "Requis";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const confirmBooking = () => {
    const currentMonth = new Date().toLocaleString('fr-FR', { month: 'long' });
    const message = `Bonjour WAN Company, je souhaite réserver une session.%0A%0A*Détails de la réservation:*%0A- Date: ${selectedDate} ${currentMonth}%0A- Heure: ${selectedTime}%0A%0A*Mes informations:*%0A- Nom: ${userData.firstName} ${userData.lastName}%0A- Email: ${userData.email}%0A- Téléphone: ${userData.phone}`;
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const currentMonthDisplay = new Date().toLocaleString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <div className="pt-32 pb-20 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-accent uppercase tracking-[0.4em] font-bold text-xs mb-6 block">Réservez votre Session</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold italic tracking-tighter mb-4">Planifier un Shooting.</h1>
          <p className="text-brand-white/40 italic">Bloquez votre créneau en quelques clics.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="flex justify-between mb-12 relative max-w-sm mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-brand-white/10 -translate-y-1/2 z-0"></div>
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`relative z-10 w-10 h-10 rounded-full border flex items-center justify-center font-bold text-xs transition-all duration-500 ${
                  step >= s ? 'bg-brand-accent border-brand-accent text-brand-black' : 'bg-brand-black border-brand-white/20 text-brand-white/40'
                }`}
              >
                {step > s ? <Check size={16} /> : s}
              </div>
            ))}
          </div>

          <div className="bg-brand-white/5 border border-brand-white/10 p-8 md:p-12 min-h-[500px] flex flex-col relative neon-border shadow-2xl transition-all duration-500">
            <div className="neon-content flex-grow flex flex-col">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8 flex-grow"
                  >
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="text-2xl font-display font-bold italic text-brand-white tracking-widest uppercase">Choisissez une date</h3>
                      <div className="flex items-center space-x-4 text-brand-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">
                        <ChevronLeft className="cursor-pointer hover:text-brand-accent transition-colors" />
                        <span className="text-brand-accent capitalize">{currentMonthDisplay}</span>
                        <ChevronRight className="cursor-pointer hover:text-brand-accent transition-colors" />
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-2 md:gap-4">
                      {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(d => (
                        <div key={d} className="text-center text-[10px] font-bold uppercase tracking-widest text-brand-white/20 pb-4">{d}</div>
                      ))}
                      {days.map(d => (
                        <button
                          key={d}
                          onClick={() => setSelectedDate(d)}
                          className={`aspect-square flex items-center justify-center text-sm font-bold border transition-all duration-300 ${
                            selectedDate === d 
                              ? 'bg-brand-accent border-brand-accent text-brand-white shadow-[0_0_20px_rgba(var(--color-brand-accent),0.3)]' 
                              : 'border-brand-white/5 hover:border-brand-accent/50 text-brand-white/80 hover:bg-brand-accent/5'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8 flex-grow"
                  >
                    <h3 className="text-2xl font-display font-bold italic mb-8 text-brand-white tracking-widest uppercase">Crénau Horaire <span className="text-brand-accent opacity-50 px-2 line-through font-light">/</span> {selectedDate} {new Date().toLocaleString('fr-FR', { month: 'short' })}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {times.map(t => (
                        <button
                          key={t}
                          onClick={() => setSelectedTime(t)}
                          className={`p-10 border text-left flex justify-between items-center transition-all duration-500 hover:-translate-y-1 ${
                            selectedTime === t 
                              ? 'bg-brand-accent border-brand-accent text-brand-white shadow-[0_0_30px_rgba(var(--color-brand-accent),0.2)]' 
                              : 'border-brand-white/10 hover:border-brand-accent/50 text-brand-white/80 hover:bg-brand-white/5'
                          }`}
                        >
                          <span className={`font-display font-bold text-3xl italic ${selectedTime === t ? 'text-brand-white' : 'text-brand-white/60'}`}>{t}</span>
                          <Clock size={20} className={selectedTime === t ? 'text-brand-white animate-pulse' : 'text-brand-accent opacity-40'} />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8 flex-grow"
                  >
                    <h3 className="text-2xl font-display font-bold italic mb-8 text-brand-white tracking-widest uppercase">Informations Personnelles</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="firstName"
                          value={userData.firstName}
                          onChange={handleUserChange}
                          placeholder="Prénom" 
                          className={`w-full bg-transparent border-b ${errors.firstName ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-colors peer`} 
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 peer-focus:w-full"></div>
                        {errors.firstName && <p className="text-[10px] text-red-500 uppercase font-bold mt-1">{errors.firstName}</p>}
                      </div>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="lastName"
                          value={userData.lastName}
                          onChange={handleUserChange}
                          placeholder="Nom" 
                          className={`w-full bg-transparent border-b ${errors.lastName ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-colors peer`} 
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 peer-focus:w-full"></div>
                        {errors.lastName && <p className="text-[10px] text-red-500 uppercase font-bold mt-1">{errors.lastName}</p>}
                      </div>
                      <div className="relative group">
                        <input 
                          type="email" 
                          name="email"
                          value={userData.email}
                          onChange={handleUserChange}
                          placeholder="Email" 
                          className={`w-full bg-transparent border-b ${errors.email ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-colors peer`} 
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 peer-focus:w-full"></div>
                        {errors.email && <p className="text-[10px] text-red-500 uppercase font-bold mt-1">{errors.email}</p>}
                      </div>
                      <div className="relative group">
                        <input 
                          type="tel" 
                          name="phone"
                          value={userData.phone}
                          onChange={handleUserChange}
                          placeholder="Téléphone" 
                          className={`w-full bg-transparent border-b ${errors.phone ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-colors peer`} 
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 peer-focus:w-full"></div>
                        {errors.phone && <p className="text-[10px] text-red-500 uppercase font-bold mt-1">{errors.phone}</p>}
                      </div>
                    </div>
                    <div className="p-8 bg-brand-accent/5 border border-brand-accent/20 flex items-center shadow-inner">
                      <div className="w-1.5 h-12 bg-brand-accent mr-6 shadow-[0_0_15px_rgba(var(--color-brand-accent),0.5)]"></div>
                      <div>
                        <p className="text-brand-accent font-display font-medium italic text-lg uppercase tracking-widest">
                          Session {selectedTime} • {selectedDate} {new Date().toLocaleString('fr-FR', { month: 'long' })}
                        </p>
                        <p className="text-brand-white/30 text-[10px] uppercase tracking-widest font-bold mt-1">Confirmation via WhatsApp après validation</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between mt-12 pt-12 border-t border-brand-white/10">
                {step > 1 && (
                  <button 
                    onClick={handleBack}
                    className="px-8 py-3 text-brand-white/40 font-bold uppercase tracking-widest text-[10px] hover:text-brand-accent transition-colors flex items-center group"
                  >
                    <ChevronLeft size={14} className="mr-2 transform group-hover:-translate-x-2 transition-transform" />
                    Retour
                  </button>
                )}
                <button 
                  onClick={handleNext}
                  disabled={(step === 1 && !selectedDate) || (step === 2 && !selectedTime)}
                  className={`ml-auto px-12 py-5 bg-brand-white text-brand-black font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 neon-border disabled:opacity-20 disabled:cursor-not-allowed`}
                >
                  <span className="neon-content flex items-center">
                    {step === 3 ? 'Confirmer sur WhatsApp' : 'Continuer'}
                    {step < 3 && <ChevronRight size={14} className="ml-2" />}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
