import { Link } from 'react-router-dom';
import { COMPANY_INFO, NAV_LINKS } from '../../constants';

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-display font-bold tracking-tighter mb-6 block">
              {COMPANY_INFO.name.toUpperCase()}
            </Link>
            <p className="text-brand-white/60 text-sm leading-relaxed max-w-xs">
              Créativité sans limites. Basé à Yaoundé, opérant dans le monde entier. 
              Le meilleur de la photographie et du contenu visuel au Cameroun.
            </p>
          </div>

          <div>
            <h4 className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-brand-white/80 hover:text-brand-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">Marques</h4>
            <ul className="space-y-4">
              {COMPANY_INFO.subBrands.map((brand) => (
                <li key={brand.name} className="text-sm text-brand-white/80">
                  {brand.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-sm text-brand-white/80">{COMPANY_INFO.location}</li>
              <li className="text-sm text-brand-white/80">{COMPANY_INFO.phone}</li>
              <li className="text-sm text-brand-white/80">{COMPANY_INFO.email}</li>
            </ul>
            <div className="flex space-x-4 mt-8">
              {COMPANY_INFO.socials.map((social) => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  className="w-10 h-10 border border-brand-white/20 flex items-center justify-center hover:border-brand-accent hover:text-brand-accent transition-all duration-300 neon-border"
                >
                  <span className="neon-content flex items-center justify-center">
                    <social.icon size={18} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-brand-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-white/40 uppercase tracking-widest space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. Tous droits réservés.</p>
          <p>Réalisé avec passion à Yaoundé</p>
        </div>
      </div>
    </footer>
  );
}
