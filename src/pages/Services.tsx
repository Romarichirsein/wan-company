import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Services() {
  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="md:w-2/3">
            <span className="text-brand-accent uppercase tracking-[0.4em] font-bold text-xs mb-6 block">Solutions Créatives</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold italic tracking-tighter leading-none mb-8">Repousser les limites visuelles.</h1>
          </div>
          <div className="md:w-1/3 text-brand-white/50 pb-2 italic">
            <p>Notre expertise s'étend de la capture d'images fixes à la production cinématographique et au design de marque.</p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="space-y-32 mb-40">
        {SERVICES.map((service, index) => (
          <div key={service.id} className="max-w-7xl mx-auto px-6">
            <div className={`flex flex-col md:flex-row items-center gap-20 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-black/20 mix-blend-multiply"></div>
                  <div className="absolute top-10 left-10 text-brand-white/10 text-9xl font-display font-black leading-none select-none">
                    0{index + 1}
                  </div>
                </div>
              </motion.div>
              
              <div className="w-full md:w-1/2 neon-border">
                <div className="neon-content">
                  <service.icon className="text-brand-accent mb-8 w-12 h-12" />
                  <h2 className="text-4xl md:text-6xl font-display font-bold italic mb-8 group-hover:text-brand-accent transition-colors">{service.title}</h2>
                  <p className="text-lg text-brand-white/70 mb-8 leading-relaxed">
                    {service.longDescription}
                  </p>
                  <ul className="space-y-4 mb-12">
                    {["Qualité 4K/8K", "Retouche professionnelle", "Livraison rapide", "Direction artistique incluse"].map((feat) => (
                      <li key={feat} className="flex items-center text-sm font-bold uppercase tracking-widest text-brand-white/80">
                        <CheckCircle2 className="text-brand-accent mr-3 w-4 h-4" /> {feat}
                      </li>
                    ))}
                  </ul>
                  <div className="flex space-x-6">
                    <Link 
                      to="/quote" 
                      className="px-8 py-4 bg-brand-accent text-brand-black font-bold uppercase tracking-widest hover:bg-brand-white transition-all flex items-center group shadow-2xl neon-border"
                    >
                      <span className="neon-content flex items-center">
                        Demander un devis <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                    <Link 
                      to="/contact" 
                      className="px-8 py-4 border border-brand-white/20 hover:border-brand-accent transition-all font-bold uppercase tracking-widest text-sm neon-border"
                    >
                      <span className="neon-content">Détails</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Process Section */}
      <section className="bg-brand-white/5 py-32 mb-20 text-brand-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold italic">Notre Méthodologie</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Briefing", desc: "Compréhension de vos besoins et objectifs." },
              { step: "02", title: "Conception", desc: "Mise en place de la direction artistique." },
              { step: "03", title: "Production", desc: "Capture et réalisation avec précision." },
              { step: "04", title: "Finition", desc: "Post-production et livraison finale." }
            ].map((step, idx) => (
              <motion.div 
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-8 border border-brand-white/10 hover:border-brand-accent transition-all duration-500 hover:bg-brand-white/5 group hover-lift glass-card"
              >
                <span className="text-brand-accent text-xl font-bold font-display mb-6 block italic group-hover:scale-110 origin-left transition-transform">{step.step}</span>
                <h4 className="text-lg font-bold uppercase tracking-widest mb-4 group-hover:text-brand-accent transition-colors">{step.title}</h4>
                <p className="text-sm text-brand-white/40 leading-relaxed group-hover:text-brand-white/60 transition-colors">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 italic">Chaque projet est une nouvelle aventure.</h2>
        <Link 
          to="/booking" 
          className="inline-flex items-center px-12 py-5 bg-brand-white text-brand-black font-bold uppercase tracking-widest text-lg hover:bg-brand-accent hover:text-brand-white active:scale-95 transition-all transform hover:-translate-y-2 duration-500 neon-border"
        >
          <span className="neon-content">Réserver une session</span>
        </Link>
      </section>
    </div>
  );
}
