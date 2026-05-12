import { MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../../constants';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.5)] cursor-pointer group"
      title="Contactez-nous sur WhatsApp"
    >
      <MessageSquare className="w-8 h-8 group-hover:animate-pulse" />
      <span className="absolute right-full mr-4 bg-brand-black/80 backdrop-blur-md px-4 py-2 rounded text-xs font-bold uppercase tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
        Discutons sur WhatsApp
      </span>
    </motion.a>
  );
}
