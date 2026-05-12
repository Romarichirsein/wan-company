import { motion } from 'motion/react';
import { FileText, Calculator, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Quote() {
  return (
    <div className="pt-32 pb-20 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <Zap className="text-brand-accent mx-auto mb-6 animate-pulse" size={40} />
          <span className="text-brand-accent uppercase tracking-[0.4em] font-bold text-xs mb-6 block">Sur Mesure</span>
          <h1 className="text-6xl md:text-8xl font-display font-bold italic tracking-tighter mb-8 leading-none">Demander un Devis Professionnel.</h1>
          <p className="text-brand-white/50 max-w-2xl mx-auto text-lg italic">
            Recevez une proposition détaillée adaptée à vos besoins spécifiques sous 24h à 48h.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-brand-white/5 border border-brand-white/10 p-8 md:p-16 shadow-2xl relative neon-border glass-card"
          >
            <form className="space-y-12 neon-content">
              {/* Section 1: Coordonnées */}
              <div className="space-y-8 group/section">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="w-10 h-10 rounded-full border border-brand-accent flex items-center justify-center text-brand-accent text-sm font-bold font-display italic neon-border group-hover/section:scale-110 transition-transform">
                    <span className="neon-content">01</span>
                  </span>
                  <h3 className="text-xl font-display font-bold italic uppercase tracking-widest text-brand-white group-hover/section:text-brand-accent transition-colors">Informations Client</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { placeholder: "Nom ou Entreprise", type: "text", required: true },
                    { placeholder: "Email professionnel", type: "email", required: true },
                    { placeholder: "Numéro de téléphone", type: "tel", required: true },
                    { placeholder: "Ville / Localisation", type: "text", required: false }
                  ].map((field) => (
                    <div key={field.placeholder} className="relative group">
                      <input 
                        type={field.type} 
                        placeholder={field.placeholder} 
                        className="w-full bg-transparent border-b border-brand-white/20 py-4 focus:outline-none focus:border-brand-accent transition-all input-focus-ring peer" 
                        required={field.required} 
                      />
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 peer-focus:w-full"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Détails du Projet */}
              <div className="space-y-8 group/section">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="w-10 h-10 rounded-full border border-brand-accent flex items-center justify-center text-brand-accent text-sm font-bold font-display italic neon-border group-hover/section:scale-110 transition-transform">
                    <span className="neon-content">02</span>
                  </span>
                  <h3 className="text-xl font-display font-bold italic uppercase tracking-widest text-brand-white group-hover/section:text-brand-accent transition-colors">Détails du Projet</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 block group-focus-within:text-brand-accent transition-colors">Type de service</label>
                    <div className="grid grid-cols-2 gap-4">
                      {["Photo", "Vidéo", "Branding", "Mode"].map((service) => (
                        <label key={service} className="flex items-center space-x-3 cursor-pointer group tap-click">
                          <input type="checkbox" className="w-5 h-5 accent-brand-accent bg-transparent border-brand-white/20 border transition-all hover:border-brand-accent" />
                          <span className="text-sm font-medium text-brand-white/70 group-hover:text-brand-accent transition-colors">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 block group-focus-within:text-brand-accent transition-colors">Budget Estimé (FCFA)</label>
                    <select className="w-full bg-transparent border-b border-brand-white/20 py-4 focus:outline-none focus:border-brand-accent transition-all appearance-none text-brand-white cursor-pointer input-focus-ring">
                      <option className="bg-brand-black">100.000 - 500.000</option>
                      <option className="bg-brand-black">500.000 - 1.500.000</option>
                      <option className="bg-brand-black">1.500.000 - 5.000.000</option>
                      <option className="bg-brand-black">Projet Signature (+5M)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40 block group-focus-within:text-brand-accent transition-colors">Description détaillée</label>
                  <textarea 
                    className="w-full bg-transparent border border-brand-white/10 p-6 focus:outline-none focus:border-brand-accent transition-all resize-none h-40 input-focus-ring" 
                    placeholder="Objectifs, dates souhaitées, lieux, livrables attendus..."
                  ></textarea>
                </div>
              </div>

              {/* Section 3: Options */}
              <div className="space-y-8 group/section">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="w-10 h-10 rounded-full border border-brand-accent flex items-center justify-center text-brand-accent text-sm font-bold font-display italic neon-border group-hover/section:scale-110 transition-transform">
                    <span className="neon-content">03</span>
                  </span>
                  <h3 className="text-xl font-display font-bold italic uppercase tracking-widest text-brand-white group-hover/section:text-brand-accent transition-colors">Options de Délai</h3>
                </div>
                <div className="flex flex-wrap gap-8">
                  <label className="flex items-center space-x-4 cursor-pointer group tap-click">
                    <input type="radio" name="deadline" className="w-6 h-6 border-2 border-brand-white/20 rounded-full checked:bg-brand-accent checked:border-brand-accent transition-all cursor-pointer" />
                    <span className="text-sm font-medium text-brand-white/70 group-hover:text-brand-white transition-colors">Standard (7-14 jours)</span>
                  </label>
                  <label className="flex items-center space-x-4 cursor-pointer group tap-click">
                    <input type="radio" name="deadline" className="w-6 h-6 border-2 border-brand-white/20 rounded-full checked:bg-brand-accent checked:border-brand-accent transition-all cursor-pointer" />
                    <span className="text-sm font-medium text-brand-white/70 group-hover:text-brand-accent font-bold italic transition-colors">Express (48h-72h)</span>
                  </label>
                </div>
              </div>

              <div className="pt-10">
                <button type="submit" className="w-full py-6 bg-brand-white text-brand-black font-bold uppercase tracking-widest flex items-center justify-center group hover:bg-brand-accent hover:text-brand-white transition-all transform hover:-translate-y-2 shadow-2xl neon-border">
                  <span className="neon-content flex items-center">
                    Générer ma demande <ArrowRight className="ml-4 transform group-hover:translate-x-2 transition-transform" />
                  </span>
                </button>
                <div className="mt-8 flex items-center justify-center text-brand-white/30 space-x-4">
                  <ShieldCheck size={16} />
                  <span className="text-[10px] uppercase tracking-widest">Vos données sont sécurisées et confidentielles</span>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
