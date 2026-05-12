import { useState } from 'react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../constants';
import { Award, Zap, Users, Globe, Plus, Minus } from 'lucide-react';

export default function About() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const milestones = [
    { year: "2018", title: "Les Débuts", description: "Lancement du collectif créatif ERWAN CREATIVES à Yaoundé." },
    { year: "2020", title: "Expansion Vidéo", description: "Création de ERWAN FILMS et réalisation des premiers clips majeurs." },
    { year: "2022", title: "Lancement Mode", description: "Naissance de AIR WAN, fusionnant l'art visuel et le style lifestyle." },
    { year: "2024", title: "Référence Nationale", description: "Positionnement comme leader du contenu visuel au Cameroun." }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            className="h-1 w-24 bg-brand-accent mb-12 origin-left"
          ></motion.div>
          <h1 className="text-6xl md:text-8xl font-display font-bold italic mb-12 tracking-tighter">Le parcours. L'ambition. L'excellence.</h1>
          <p className="text-xl md:text-2xl text-brand-white/70 font-light leading-relaxed">
            WAN Company n'est pas seulement une entreprise, c'est l'histoire d'une quête insatiable de la perfection visuelle 
            portée par Erwan, créateur visionnaire basé au cœur de l'Afrique.
          </p>
        </div>
      </section>

      {/* Story & Image */}
      <section className="bg-brand-white/5 py-32 mb-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative group neon-border">
            <div className="neon-content">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000" 
                  alt="Portrait Creative" 
                  className="w-full h-full object-cover grayscale brightness-75 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-accent p-12 text-brand-black hidden md:block shadow-2xl">
                <span className="text-6xl font-display font-black italic tracking-tighter">WAN</span>
              </div>
            </div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-bold mb-8 italic">Notre Philosophie</h2>
            <div className="space-y-6 text-brand-white/60 text-lg">
              <p>
                Basé à Yaoundé, au Cameroun, WAN Company s’est imposé comme un acteur majeur de la création de contenus modernes. 
                De la photographie artistique aux clips musicaux les plus sophistiqués, chaque projet est traité avec une rigueur 
                chirurgicale et une créativité débordante.
              </p>
              <p>
                Notre structure se positionne à la frontière entre studio créatif, label visuel et marque lifestyle. 
                Avec Erwan Films, nous portons une attention particulière à la scène urbaine locale en lui offrant une vitrine internationale.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <Award className="text-brand-accent mb-4" />
                  <h4 className="font-bold text-sm uppercase tracking-widest text-brand-white mb-2">Qualité Premium</h4>
                  <p className="text-xs">Standards internationaux appliqués localement.</p>
                </div>
                <div>
                  <Globe className="text-brand-accent mb-4" />
                  <h4 className="font-bold text-sm uppercase tracking-widest text-brand-white mb-2">Impact Global</h4>
                  <p className="text-xs">Des contenus pensés pour le monde entier.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <h2 className="text-3xl font-display font-bold mb-20 italic text-center">Chronologie d'une Ascension</h2>
        <div className="relative border-l border-brand-white/10 ml-4 md:ml-0 md:border-l-0 md:flex md:justify-between">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-brand-white/10 hidden md:block"></div>
          {milestones.map((item, index) => (
            <motion.div 
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-0 md:w-1/4 relative px-8 flex flex-col items-start md:items-center text-left md:text-center"
            >
              <div className="w-12 h-12 bg-brand-accent flex items-center justify-center font-bold text-brand-black mb-6 md:mb-12 z-10">
                {item.year.slice(2)}
              </div>
              <h3 className="text-xl font-display font-bold mb-4 italic">{item.title}</h3>
              <p className="text-brand-white/40 text-sm max-w-[200px]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sub-brands Detail */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 shadow-2xl">
          {COMPANY_INFO.subBrands.map((brand) => (
            <div key={brand.name} className="p-16 bg-brand-white/5 hover:bg-brand-accent group transition-all duration-500 neon-border">
              <div className="neon-content">
                <h3 className="text-2xl font-display font-bold italic mb-6 group-hover:text-brand-black transition-colors">{brand.name}</h3>
                <p className="text-brand-white/50 group-hover:text-brand-black/70 mb-8 transition-colors">{brand.description}</p>
                <span className="h-0.5 w-10 bg-brand-accent group-hover:bg-brand-black block transition-all"></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-brand-black border-t border-brand-white/5">
        <div className="max-w-4xl mx-auto px-6">
           <h2 className="text-4xl md:text-6xl font-display font-bold italic mb-16 text-center">Tout savoir sur WAN.</h2>
           <div className="space-y-4">
             {[
               { question: "Où êtes-vous basés ?", answer: "Nous sommes situés à Yaoundé, au Cameroun, mais nous nous déplaçons régulièrement pour des projets nationaux et internationaux." },
               { question: "Quel équipement utilisez-vous ?", answer: "Nous utilisons du matériel de pointe (Sony, Fujifilm, RED) pour garantir une qualité d'image supérieure, que ce soit en photo ou en vidéo." },
               { question: "Offrez-vous des formations ?", answer: "Oui, Erwan propose périodiquement des masterclasses en photographie et post-production pour aider la nouvelle génération de créateurs." },
               { question: "Comment se passe la livraison des fichiers ?", answer: "Les fichiers sont livrés via une plateforme sécurisée en ligne, en haute définition, après un processus de sélection et de retouche méticuleux." }
             ].map((faq, idx) => (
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
    </div>
  );
}
