import { 
  Camera, 
  Video, 
  Shirt, 
  Film, 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Twitter, 
  Youtube 
} from 'lucide-react';

export const COMPANY_INFO = {
  name: "Wan Company",
  founder: "Erwan",
  location: "Yaoundé",
  email: "erwanby00@gmail.com",
  phone: "+237 6 98 30 67 74",
  subBrands: [
    { name: "ERWAN FILMS", description: "Production cinématographique et clips vidéo haut de gamme.", icon: Video },
    { name: "ERWAN CREATIVES", description: "Direction artistique et photographie publicitaire.", icon: Camera },
    { name: "AIR WAN", description: "Marque de mode et lifestyle urbain.", icon: Shirt }
  ],
  socials: [
    { name: "Instagram", url: "#", icon: Instagram },
    { name: "Twitter", url: "#", icon: Twitter },
    { name: "Youtube", url: "#", icon: Youtube }
  ]
};

export const SERVICES = [
  {
    id: "photography",
    title: "Photographie Professionnelle",
    description: "Shooting studio, portraits d'art, et couverture d'événements exclusifs.",
    longDescription: "Nous capturons l'essence de chaque instant avec une précision technique et un regard artistique unique. Nos services incluent le portrait corporate, la mode, et le lifestyle.",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "videography",
    title: "Vidéographie & Cinéma",
    description: "Réalisation de clips musicaux, teasers, et documentaires de marque.",
    longDescription: "Sous la bannière Erwan Films, nous produisons des contenus visuels narratifs qui marquent les esprits. Du clip urbain au film institutionnel.",
    icon: Film,
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "branding",
    title: "Direction Artistique",
    description: "Conception d'identité visuelle et stratégie de contenu créatif.",
    longDescription: "Nous accompagnons les marques dans leur positionnement digital à travers une esthétique moderne et percutante.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1000"
  }
];

export const NAV_LINKS = [
  { name: "Accueil", path: "/" },
  { name: "Parcours", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Galerie", path: "/gallery" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" }
];
