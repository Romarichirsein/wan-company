import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, COMPANY_INFO } from '../../constants';
import ThemeToggle from '../ui/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.nav 
      initial={false}
      animate={{
        backgroundColor: scrolled 
          ? (theme === 'dark' ? 'rgba(10, 10, 10, 0.8)' : 'rgba(250, 250, 250, 0.8)')
          : 'rgba(0, 0, 0, 0)',
        paddingTop: scrolled ? '1rem' : '2rem',
        paddingBottom: scrolled ? '1rem' : '2rem',
        backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
        borderBottomColor: scrolled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0)',
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-brand-white w-full">
        <Link 
          to="/" 
          className="text-2xl font-display font-bold tracking-tighter hover:text-brand-accent transition-colors"
        >
          {COMPANY_INFO.name.toUpperCase()}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:text-brand-accent hover:tracking-[0.2em] ${
                location.pathname === link.path ? 'text-brand-accent' : 'text-brand-white/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link
              to="/quote"
              className="px-6 py-2 border border-brand-accent/50 text-brand-accent hover:bg-brand-accent hover:text-brand-white text-xs font-bold uppercase transition-all duration-300 neon-border"
            >
              <span className="neon-content">Devis</span>
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 top-0 bg-brand-black/80 z-40 flex flex-col items-center justify-center space-y-8"
          >
            <button 
              className="absolute top-8 right-6 text-brand-white"
              onClick={() => setIsOpen(false)}
            >
              <X size={32} />
            </button>
            <div className="flex flex-col items-center gap-6">
              <ThemeToggle />
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-3xl font-display font-bold tracking-tighter hover:text-brand-accent ${
                  location.pathname === link.path ? 'text-brand-accent' : 'text-brand-white'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
            <Link
              to="/quote"
              className="mt-4 px-10 py-4 bg-brand-accent text-brand-white text-lg font-bold uppercase tracking-widest"
            >
              Demander un devis
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
