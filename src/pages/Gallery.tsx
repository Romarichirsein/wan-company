import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue } from 'motion/react';
import { X, Maximize2, Filter, ChevronLeft, ChevronRight, Facebook, Twitter, Pin as Pinterest, Share2 } from 'lucide-react';

const CATEGORIES = ["Tous", "Portrait", "Lifestyle", "Mode", "Vidéo"];

const GALLERY_ITEMS = [
  { 
    id: 1, 
    category: "Portrait", 
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800", 
    title: "Intensité Urbaine",
    metadata: { camera: "Sony A7R IV", lens: "85mm f/1.4 GM", settings: "1/200s · f/1.8 · ISO 100", date: "Janvier 2024" }
  },
  { 
    id: 2, 
    category: "Mode", 
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800", 
    title: "AIR WAN Series",
    metadata: { camera: "Fujifilm GFX 100S", lens: "45mm f/2.8", settings: "1/125s · f/4.0 · ISO 200", date: "Mars 2024" }
  },
  { 
    id: 3, 
    category: "Lifestyle", 
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800", 
    title: "Street Vibe",
    metadata: { camera: "Leica Q2", lens: "28mm f/1.7 Summilux", settings: "1/500s · f/5.6 · ISO 400", date: "Février 2024" }
  },
  { 
    id: 4, 
    category: "Portrait", 
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800", 
    title: "Profondeur",
    metadata: { camera: "Sony A7R IV", lens: "50mm f/1.2 GM", settings: "1/160s · f/1.2 · ISO 100", date: "Avril 2024" }
  },
  { 
    id: 5, 
    category: "Mode", 
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800", 
    title: "Chic Sahélien",
    metadata: { camera: "Canon EOS R5", lens: "24-70mm f/2.8L", settings: "1/400s · f/2.8 · ISO 100", date: "Mai 2024" }
  },
  { 
    id: 6, 
    category: "Lifestyle", 
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800", 
    title: "Golden Hour",
    metadata: { camera: "Sony A7S III", lens: "35mm f/1.4 GM", settings: "1/2000s · f/1.4 · ISO 160", date: "Décembre 2023" }
  },
  { 
    id: 7, 
    category: "Portrait", 
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800", 
    title: "Regard d'Afrique",
    metadata: { camera: "Nikon Z9", lens: "105mm f/2.8 Macro", settings: "1/100s · f/8.0 · ISO 64", date: "Janvier 2024" }
  },
  { 
    id: 8, 
    category: "Mode", 
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800", 
    title: "Elegance Noire",
    metadata: { camera: "Phase One XF", lens: "80mm f/1.9", settings: "1/125s · f/2.8 · ISO 50", date: "Avril 2024" }
  },
  { 
    id: 9, 
    category: "Portrait", 
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800", 
    title: "Force",
    metadata: { camera: "Sony A7R IV", lens: "135mm f/1.8 GM", settings: "1/250s · f/1.8 · ISO 100", date: "Mars 2024" }
  },
  { 
    id: 10, 
    category: "Vidéo", 
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800", 
    title: "Cine Shot 01",
    metadata: { camera: "RED V-RAPTOR", lens: "Cooke S7/i 50mm", settings: "24fps · 180° Shutter · T2.0", date: "Mai 2024" }
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState("Tous");
  const [selectedItem, setSelectedItem] = useState<{
    id: number, 
    category: string, 
    image: string, 
    title: string,
    metadata: { camera: string, lens: string, settings: string, date: string }
  } | null>(null);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 2000], [0, -100]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const bgTranslateX = useTransform(mouseX, [-500, 500], [-30, 30]);
  const bgTranslateY = useTransform(mouseY, [-500, 500], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = e.clientX - window.innerWidth / 2;
    const y = e.clientY - window.innerHeight / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const filteredItems = filter === "Tous" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, filteredItems]);

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setIsImageLoaded(false);
    setSelectedItem(filteredItems[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setIsImageLoaded(false);
    setSelectedItem(filteredItems[prevIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedItem(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, filteredItems]);

  const shareImage = (platform: string) => {
    if (!selectedItem) return;
    const url = window.location.href;
    const text = `Découvrez cette réalisation exceptionnelle de WAN Company : ${selectedItem.title}`;
    
    let shareUrl = '';
    switch(platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case 'pinterest':
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(selectedItem.image)}&description=${encodeURIComponent(text)}`;
        break;
    }
    window.open(shareUrl, '_blank');
  };

  const handleNativeShare = async () => {
    if (!selectedItem) return;
    const shareData = {
      title: selectedItem.title,
      text: `Découvrez cette réalisation de WAN Company : ${selectedItem.title}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div>
            <h1 className="text-6xl font-display font-bold italic tracking-tighter">Galerie.</h1>
            <p className="text-brand-white/40 mt-2 uppercase tracking-widest text-xs font-bold">L'archive de WAN Company</p>
          </div>

          <div className="flex items-center space-x-6 overflow-x-auto pb-4 w-full md:w-auto">
            <Filter size={18} className="text-brand-accent shrink-0" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-bold uppercase tracking-widest whitespace-nowrap px-4 py-2 transition-all ${
                  filter === cat 
                    ? 'text-brand-accent border-b border-brand-accent' 
                    : 'text-brand-white/40 hover:text-brand-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-like Grid with motion */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[450px] cursor-pointer overflow-hidden neon-border hover-lift"
                onClick={() => setSelectedItem(item)}
              >
                <div className="neon-content h-full w-full">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover grayscale transition-all duration-1000 ease-out group-hover:scale-105 group-hover:grayscale-0" 
                  />
                  {/* Subtle darkening overlay */}
                  <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out translate-y-4 group-hover:translate-y-0">
                    <span className="text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-2">{item.category}</span>
                    <h3 className="text-2xl font-display font-bold italic text-brand-white">{item.title}</h3>
                    <div className="mt-4 w-10 h-10 border border-brand-white/20 flex items-center justify-center group-hover:border-brand-accent transition-colors">
                      <Maximize2 size={16} className="text-brand-white group-hover:text-brand-accent transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseMove={handleMouseMove}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-hidden"
            >
              {/* Parallax Background Overlay */}
              <motion.div 
                className="absolute inset-0 bg-brand-black/95 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_100%)]"
                style={{ 
                  x: bgTranslateX,
                  y: bgTranslateY,
                  scale: 1.1
                }}
                onClick={() => setSelectedItem(null)}
              />

              <button 
                className="absolute top-8 right-8 text-brand-white hover:text-brand-accent transition-colors z-[110]"
                onClick={(e) => { e.stopPropagation(); setSelectedItem(null); }}
              >
                <X size={32} />
              </button>

              {/* Navigation Buttons */}
              <button 
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 border border-brand-white/10 flex items-center justify-center text-brand-white hover:border-brand-accent hover:text-brand-accent transition-all z-[110]"
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 border border-brand-white/10 flex items-center justify-center text-brand-white hover:border-brand-accent hover:text-brand-accent transition-all z-[110]"
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
              >
                <ChevronRight size={24} />
              </button>

              <div className="max-w-5xl w-full h-full flex flex-col items-center justify-center relative" onClick={(e) => e.stopPropagation()}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedItem.id}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center gap-6"
                  >
                    <div className="relative">
                      {!isImageLoaded && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 border-2 border-brand-accent/20 border-t-brand-accent rounded-full animate-spin"></div>
                        </div>
                      )}
                      <motion.img 
                        src={selectedItem.image} 
                        alt={selectedItem.title} 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ 
                          opacity: isImageLoaded ? 1 : 0,
                          scale: isImageLoaded ? 1 : 0.98
                        }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        onLoad={() => setIsImageLoaded(true)}
                        className="max-w-full max-h-[70vh] object-contain shadow-2xl shadow-brand-accent/10"
                      />
                    </div>
                    
                    <div className="flex flex-col items-center gap-4 mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-white/20">Partager</span>
                      <div className="flex items-center space-x-4 text-brand-white/40">
                         <button onClick={() => shareImage('facebook')} className="hover:text-brand-accent transition-all hover:scale-110 p-2.5 border border-brand-white/5 hover:border-brand-accent/20 rounded-full bg-brand-white/[0.02]" title="Facebook"><Facebook size={18} /></button>
                         <button onClick={() => shareImage('twitter')} className="hover:text-brand-accent transition-all hover:scale-110 p-2.5 border border-brand-white/5 hover:border-brand-accent/20 rounded-full bg-brand-white/[0.02]" title="Twitter"><Twitter size={18} /></button>
                         <button onClick={() => shareImage('pinterest')} className="hover:text-brand-accent transition-all hover:scale-110 p-2.5 border border-brand-white/5 hover:border-brand-accent/20 rounded-full bg-brand-white/[0.02]" title="Pinterest"><Pinterest size={18} /></button>
                         <div className="h-4 w-px bg-brand-white/10 mx-2"></div>
                         <button onClick={handleNativeShare} className="hover:text-brand-accent transition-all hover:scale-110 p-2.5 border border-brand-white/5 hover:border-brand-accent/20 rounded-full bg-brand-white/[0.02]" title="Plus d'options"><Share2 size={18} /></button>
                      </div>
                    </div>

                    <div className="text-center">
                      <span className="text-brand-accent uppercase tracking-widest text-xs md:text-sm font-bold">{selectedItem.category}</span>
                      <h2 className="text-2xl md:text-3xl font-display font-bold italic mt-2 mb-6">{selectedItem.title}</h2>
                      
                      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 max-w-2xl px-6 py-4 border-y border-brand-white/5">
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-bold uppercase tracking-widest text-brand-white/30 mb-1">Boîtier</span>
                          <span className="text-[10px] md:text-xs font-medium text-brand-accent uppercase tracking-widest">{selectedItem.metadata.camera}</span>
                        </div>
                        <div className="h-4 w-px bg-brand-white/10 hidden md:block"></div>
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-bold uppercase tracking-widest text-brand-white/30 mb-1">Objectif</span>
                          <span className="text-[10px] md:text-xs font-medium text-brand-white uppercase tracking-widest">{selectedItem.metadata.lens}</span>
                        </div>
                        <div className="h-4 w-px bg-brand-white/10 hidden md:block"></div>
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-bold uppercase tracking-widest text-brand-white/30 mb-1">Réglages</span>
                          <span className="text-[10px] md:text-xs font-medium text-brand-white/60 lowercase font-mono">{selectedItem.metadata.settings}</span>
                        </div>
                        <div className="h-4 w-px bg-brand-white/10 hidden md:block"></div>
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-bold uppercase tracking-widest text-brand-white/30 mb-1">Date</span>
                          <span className="text-[10px] md:text-xs font-medium text-brand-white uppercase tracking-widest">{selectedItem.metadata.date}</span>
                        </div>
                      </div>
                      
                      {/* Discreet Navigation indicator */}
                      <div className="mt-6 flex items-center justify-center gap-2">
                        {filteredItems.map((item) => (
                          <div 
                            key={item.id}
                            className={`h-0.5 transition-all duration-500 ${
                              item.id === selectedItem.id ? 'w-8 bg-brand-accent' : 'w-2 bg-brand-white/10'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

