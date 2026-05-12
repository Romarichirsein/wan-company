import { motion, Variants } from 'motion/react';
import { ArrowRight, ChevronDown, MessageSquare, Quote as QuoteIcon, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SERVICES } from '../constants';
import { useState } from 'react';

const TESTIMONIALS = [
  { name: "Serge M.", role: "Artiste Musicien", text: "WAN Company a capturé l'essence de mon clip avec une précision incroyable. Le meilleur de sa génération." },
  { name: "Inès K.", role: "CEO Lifestyle Brand", text: "Travailler avec Erwan est une expérience fluide. L'esthétique de AIR WAN est juste sublime." },
  { name: "Rodrigue T.", role: "Entrepreneur", text: "Un professionnalisme rare. Chaque visuel raconte une histoire unique. Je recommande vivement." }
];

const FAQS = [
  { question: "Quels sont vos délais moyen ?", answer: "Nos délais varient selon le projet. Généralement 7 à 14 jours pour la photographie et 14 à 30 jours pour la vidéo." },
  { question: "Proposez-vous des shootings en extérieur ?", answer: "Oui, nous nous déplaçons partout à Yaoundé et dans tout le Cameroun pour des sessions en extérieur ou en studio." },
  { question: "Comment réserver une session ?", answer: "Vous pouvez réserver directement via notre système de réservation en ligne ou nous contacter par email pour un projet sur mesure." }
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      } 
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-50 grayscale scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 z-10 w-full">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="mb-6 flex items-center space-x-4">
              <span className="h-px w-12 bg-brand-accent"></span>
              <span className="text-brand-accent uppercase tracking-[0.3em] font-bold text-xs">
                Créateur Digital • Yaoundé
              </span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-9xl font-display font-bold leading-none tracking-tighter mb-8 italic uppercase">
              {COMPANY_INFO.name}
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-brand-white/80 font-light leading-relaxed max-w-2xl mb-12">
              L'excellence visuelle au service de votre vision. Nous transformons chaque moment en une œuvre d'art intemporelle.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/gallery" 
                className="group flex items-center justify-between px-8 py-4 bg-brand-white text-brand-black font-bold uppercase tracking-widest transition-all duration-500 hover:bg-brand-accent hover:text-brand-white neon-border"
              >
                <span className="neon-content flex items-center">
                  Découvrir le portfolio
                  <ArrowRight className="ml-4 transform group-hover:translate-x-2 transition-transform" />
                </span>
              </Link>
              <Link 
                to="/booking" 
                className="flex items-center justify-center px-8 py-4 border border-brand-white/20 text-brand-white hover:border-brand-accent transition-all duration-300 font-bold uppercase tracking-widest neon-border shadow-lg"
              >
                <span className="neon-content">Prendre rendez-vous</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] mb-4 opacity-40">Scroll</span>
          <ChevronDown size={20} className="opacity-40" />
        </motion.div>
      </section>

      {/* Brands Preview */}
      <section className="py-32 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 italic">Un écosystème créatif sans frontières.</h2>
              <p className="text-brand-white/60 text-lg">
                Bien plus qu'un studio, WAN Company est un collectif où la photographie rencontre la mode et le cinéma.
              </p>
            </div>
            <Link to="/about" className="mt-8 md:mt-0 text-brand-accent font-bold uppercase tracking-widest flex items-center group px-6 py-3 border border-brand-accent/20 hover:border-brand-accent transition-all neon-border">
              <span className="neon-content flex items-center">
                En savoir plus <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMPANY_INFO.subBrands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[500px] overflow-hidden border border-brand-white/5 neon-border hover-lift tap-click"
              >
                <div className="absolute inset-0 bg-brand-white/5 transition-all duration-500 group-hover:bg-brand-accent/10"></div>
                <div className="neon-content absolute inset-0 p-12 flex flex-col justify-between h-full">
                  <brand.icon size={48} className="text-brand-accent opacity-50 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div>
                    <h3 className="text-3xl font-display font-bold mb-4 italic group-hover:text-brand-accent transition-colors">{brand.name}</h3>
                    <p className="text-brand-white/60 group-hover:text-brand-white transition-colors">{brand.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-32 bg-brand-black border-t border-brand-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center mb-20 text-center">
            <span className="text-brand-accent uppercase tracking-[0.4em] font-bold text-xs mb-4">Nos Services</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold italic">Expertise. Emotion. Exception.</h2>
          </div>

          <div className="grid grid-cols-1 gap-1 shadow-2xl">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row min-h-[450px] border border-brand-white/5 group hover:border-brand-accent transition-colors duration-500"
              >
                <div className={`md:w-1/2 relative overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                </div>
                <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center bg-brand-white/[0.02]">
                  <h3 className="text-3xl font-display font-bold mb-6 italic group-hover:text-brand-accent transition-colors">{service.title}</h3>
                  <p className="text-brand-white/70 text-lg mb-8 leading-relaxed">{service.description}</p>
                  <Link 
                    to="/services" 
                    className="flex items-center text-brand-accent font-bold uppercase tracking-widest text-sm group"
                  >
                    Voir les détails <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-black border-t border-brand-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
             <MessageSquare className="text-brand-accent mx-auto mb-6" size={40} />
             <h2 className="text-4xl md:text-6xl font-display font-bold italic">Ils nous font confiance.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 border border-brand-white/5 bg-brand-white/[0.02] relative neon-border"
              >
                <QuoteIcon className="text-brand-accent/20 absolute top-8 right-8" size={32} />
                <div className="neon-content">
                  <p className="text-brand-white/70 italic mb-8 relative z-10 font-light leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-1px bg-brand-accent"></div>
                    <div>
                      <h4 className="font-bold text-sm tracking-widest uppercase">{t.name}</h4>
                      <p className="text-brand-accent text-xs font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-brand-black border-t border-brand-white/5">
        <div className="max-w-4xl mx-auto px-6">
           <h2 className="text-4xl md:text-6xl font-display font-bold italic mb-16 text-center">Questions fréquentes.</h2>
           <div className="space-y-4">
             {FAQS.map((faq, idx) => (
               <div key={idx} className="border border-brand-white/5 overflow-hidden">
                 <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-8 text-left hover:bg-brand-white/5 transition-colors"
                 >
                   <span className="text-lg font-bold tracking-tight">{faq.question}</span>
                   {activeFaq === idx ? <Minus size={20} className="text-brand-accent" /> : <Plus size={20} className="text-brand-white/30" />}
                 </button>
                 {activeFaq === idx && (
                   <motion.div 
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: "auto", opacity: 1 }}
                     className="px-8 pb-8 text-brand-white/50 leading-relaxed italic"
                   >
                     {faq.answer}
                   </motion.div>
                 )}
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-accent z-0">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="text-[20vw] font-display font-black leading-none text-brand-black absolute -bottom-10 left-0 -rotate-3 select-none">WAN COMPANY</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-display font-bold text-brand-black mb-12 italic tracking-tighter"
          >
            Prêt à créer l'exception ?
          </motion.h2>
          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-8">
            <Link 
              to="/contact" 
              className="px-12 py-5 bg-brand-black text-brand-white font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl neon-border hover-lift"
            >
              <span className="neon-content">Nous contacter</span>
            </Link>
            <Link 
              to="/quote" 
              className="px-12 py-5 border-2 border-brand-black text-brand-black font-bold uppercase tracking-widest hover:bg-brand-black hover:text-brand-white active:scale-95 transition-all shadow-2xl neon-border hover-lift"
            >
              <span className="neon-content">Demander un devis</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
