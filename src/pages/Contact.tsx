import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Shooting Photo',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === 'name') {
      if (!value.trim()) error = "Le nom est requis";
      else if (value.trim().length < 2) error = "Le nom est trop court";
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) error = "L'email est requis";
      else if (!emailRegex.test(value)) error = "Adresse email invalide";
    } else if (name === 'phone') {
      const phoneRegex = /^\+?[0-9]{8,15}$/;
      if (value.trim() && !phoneRegex.test(value.replace(/\s/g, ''))) {
        error = "Format de numéro invalide (ex: +237...)";
      }
    } else if (name === 'message') {
      if (!value.trim()) error = "Le message est requis";
      else if (value.trim().length < 10) error = "Le message doit faire au moins 10 caractères";
    }
    return error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name as keyof typeof formData]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) newErrors[key] = error;
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all as touched to show errors
    const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    if (validateForm()) {
      const message = `Bonjour, je suis ${formData.name}. %0A%0A*Objet:* ${formData.subject}%0A*Message:* ${formData.message}%0A%0A_Email:_ ${formData.email}${formData.phone ? `%0A_Tel:_ ${formData.phone}` : ''}`;
      const whatsappUrl = `https://wa.me/${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}?text=${message}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-accent uppercase tracking-[0.4em] font-bold text-xs mb-6 block">Contactez-nous</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold italic tracking-tighter leading-none mb-12">Parlons de votre projet.</h1>
            
            <div className="space-y-12 mb-16">
              {[
                { icon: Mail, label: "Email", value: COMPANY_INFO.email },
                { icon: Phone, label: "Téléphone", value: COMPANY_INFO.phone },
                { icon: MapPin, label: "Localisation", value: COMPANY_INFO.location }
              ].map((item, idx) => (
                <motion.div 
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-start space-x-6 group cursor-pointer"
                >
                  <div className="w-12 h-12 border border-brand-white/10 flex items-center justify-center shrink-0 group-hover:border-brand-accent/50 group-hover:bg-brand-accent/5 transition-all duration-500 neon-border">
                    <item.icon className="text-brand-accent group-hover:scale-110 transition-transform neon-content" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-white/40 mb-2 group-hover:text-brand-accent transition-colors">{item.label}</h4>
                    <p className="text-xl font-display italic group-hover:translate-x-2 transition-transform duration-500">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex space-x-6">
              {COMPANY_INFO.socials.map((social) => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  className="w-14 h-14 border border-brand-white/10 flex items-center justify-center hover:border-brand-accent hover:text-brand-accent transition-all duration-300"
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-brand-white/5 p-12 md:p-16 border border-brand-white/10 shadow-2xl relative glass-card neon-border"
          >
            <div className="neon-content">
              <div className="absolute top-0 right-0 p-8 text-brand-white/10 text-8xl font-display font-black italic select-none">WAN</div>
              <form className="relative z-10 space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 group">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 ml-1 group-focus-within:text-brand-accent transition-colors">Nom Complet</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="John Doe" 
                      className={`w-full bg-transparent border-b ${errors.name ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-all input-focus-ring`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.name}</p>}
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 ml-1 group-focus-within:text-brand-accent transition-colors">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      placeholder="john@example.com" 
                      className={`w-full bg-transparent border-b ${errors.email ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-all input-focus-ring`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 group">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 ml-1 group-focus-within:text-brand-accent transition-colors">Téléphone (Optionnel)</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur('phone')}
                      placeholder="+237 ..." 
                      className={`w-full bg-transparent border-b ${errors.phone ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-all input-focus-ring`}
                    />
                    {errors.phone && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.phone}</p>}
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 ml-1 group-focus-within:text-brand-accent transition-colors">Sujet</label>
                    <div className="relative">
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-brand-white/20 py-4 focus:outline-none focus:border-brand-accent transition-all appearance-none text-brand-white cursor-pointer input-focus-ring"
                      >
                        <option className="bg-brand-black">Shooting Photo</option>
                        <option className="bg-brand-black">Réalisation Clip</option>
                        <option className="bg-brand-black">Direction Artistique</option>
                        <option className="bg-brand-black">Collaboration AIR WAN</option>
                        <option className="bg-brand-black">Autre</option>
                      </select>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-brand-white/20">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="space-y-2 group">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 ml-1 group-focus-within:text-brand-accent transition-colors">Votre Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    rows={4} 
                    placeholder="Dites-nous en plus sur votre projet..." 
                    className={`w-full bg-transparent border-b ${errors.message ? 'border-red-500' : 'border-brand-white/20'} py-4 focus:outline-none focus:border-brand-accent transition-all resize-none input-focus-ring`}
                  ></textarea>
                  {errors.message && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.message}</p>}
                </div>
  
                <button type="submit" className="w-full py-5 bg-brand-white text-brand-black font-bold uppercase tracking-widest flex items-center justify-center group hover:bg-brand-accent hover:text-brand-white transition-all transform hover:-translate-y-1 active:scale-95 neon-border">
                  <span className="neon-content flex items-center">
                    Envoyer sur WhatsApp <Send size={18} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
