import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const POSTS = [
  {
    id: 1,
    title: "Comment préparer son shooting photo à Yaoundé",
    excerpt: "Les secrets pour une séance photo réussie : de la lumière naturelle de la capitale au choix des lieux emblématiques.",
    category: "Conseils",
    author: "Erwan",
    date: "12 Mai 2024",
    image: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "L'art du storytelling dans les clips vidéos urbains",
    excerpt: "Comment Erwan Films transforme une simple musique en une narration cinématographique puissante.",
    category: "Vidéographie",
    author: "Erwan",
    date: "05 Mai 2024",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "AIR WAN : Quand la mode rencontre la photographie",
    excerpt: "Découvrez les coulisses de la création de notre marque de vêtements et comment elle s'intègre à notre écosystème créatif.",
    category: "Lifestyle",
    author: "Admin WAN",
    date: "28 Avr 2024",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-8xl font-display font-bold italic tracking-tighter leading-none mb-4">Journal.</h1>
            <p className="text-brand-white/50 text-xl font-light italic">Pensées, conseils et coulisses de la création visuelle au Cameroun.</p>
          </div>
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="w-full bg-brand-white/5 border border-brand-white/10 px-6 py-4 text-sm focus:outline-none focus:border-brand-accent transition-colors"
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-white/30" size={18} />
          </div>
        </div>

        {/* Featured Post */}
        <div className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative h-[600px] overflow-hidden neon-border"
          >
            <div className="neon-content">
              <img 
                src={POSTS[0].image} 
                alt={POSTS[0].title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale hover:grayscale-0" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-4xl">
                <span className="px-4 py-1 bg-brand-accent text-brand-black text-[10px] font-bold uppercase tracking-widest mb-6 inline-block shadow-[0_0_15px_rgba(242,125,38,0.5)]">
                  {POSTS[0].category}
                </span>
                <h2 className="text-4xl md:text-6xl font-display font-bold italic mb-6 leading-tight group-hover:text-brand-accent transition-colors cursor-pointer">
                  {POSTS[0].title}
                </h2>
                <div className="flex items-center space-x-8 text-brand-white/60 text-xs font-bold uppercase tracking-widest">
                  <span className="flex items-center"><User size={14} className="mr-2" /> {POSTS[0].author}</span>
                  <span className="flex items-center"><Calendar size={14} className="mr-2" /> {POSTS[0].date}</span>
                  <Link to={`/blog/${POSTS[0].id}`} className="text-brand-accent flex items-center group-hover:translate-x-2 transition-transform">
                    Lire l'article <ArrowRight size={14} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {POSTS.slice(1).map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group neon-border pb-8"
            >
              <div className="neon-content h-full w-full">
                <div className="aspect-[16/9] overflow-hidden mb-8">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" 
                  />
                </div>
                <div className="px-6">
                  <span className="text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">
                    {post.category}
                  </span>
                  <h3 className="text-3xl font-display font-bold mb-4 italic group-hover:text-brand-accent transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-brand-white/40 mb-6 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center space-x-6 text-[10px] font-bold uppercase tracking-widest text-brand-white/30">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 bg-brand-white/20 rounded-full"></span>
                    <Link to={`/blog/${post.id}`} className="text-brand-white hover:text-brand-accent transition-colors">Lire la suite</Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter / CTA */}
        <div className="mt-40 bg-brand-white/5 p-12 md:p-20 text-center border border-brand-white/10 neon-border shadow-2xl">
          <div className="neon-content">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 italic tracking-tighter">Ne manquez aucun projet.</h2>
            <p className="text-brand-white/40 mb-10 max-w-xl mx-auto">Recevez nos dernières réalisations et conseils créatifs directement par email.</p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="flex-grow bg-brand-black border border-brand-white/20 px-6 py-4 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                required
              />
              <button className="px-8 py-4 bg-brand-white text-brand-black font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-white transition-all neon-border">
                <span className="neon-content">S'inscrire</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
