import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

export default function GoogleTranslate() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Define the callback before loading the script
    window.googleTranslateElementInit = () => {
      if (document.getElementById('google_translate_element_floating')) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'fr',
            includedLanguages: 'en,fr,de,es,zh-CN',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element_floating'
        );
      }
    };

    // Add Google Translate script if not already present
    if (!document.querySelector('script[src*="translate.google.com"]')) {
      const addScript = document.createElement('script');
      addScript.setAttribute(
        'src',
        '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      );
      addScript.onerror = () => {
        console.warn('Google Translate script failed to load.');
      };
      document.body.appendChild(addScript);
    } else if (window.google && window.google.translate) {
      // Script already loaded, initialize directly
      window.googleTranslateElementInit();
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-6 left-6 z-[60] group"
    >
      <div id="google_translate_element_floating" className="google-translate-floating"></div>
      <style>{`
        .google-translate-floating {
          min-height: 48px;
          display: flex;
          align-items: center;
        }
        
        /* Style the google widget */
        .goog-te-gadget-simple {
          background-color: #050505 !important;
          border: 1px solid rgba(242, 125, 38, 0.3) !important;
          padding: 8px 12px !important;
          border-radius: 9999px !important;
          font-family: 'Inter', sans-serif !important;
          font-size: 12px !important;
          color: white !important;
          display: flex !important;
          align-items: center !important;
          gap: 8px !important;
          cursor: pointer !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.5) !important;
        }

        .goog-te-gadget-simple:hover {
          border-color: #F27D26 !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(242, 125, 38, 0.2) !important;
        }

        /* Custom flag icons using background images */
        .goog-te-menu-value:before {
          content: '';
          display: inline-block;
          width: 20px;
          height: 15px;
          background-size: cover;
          background-position: center;
          margin-right: 4px;
          vertical-align: middle;
        }

        .goog-te-gadget-simple span {
          color: white !important;
          vertical-align: middle !important;
        }

        .goog-te-gadget-simple img {
          display: none !important;
        }

        .goog-te-menu-value span:nth-child(3),
        .goog-te-menu-value span:nth-child(5) {
          display: none !important;
        }

        /* Floating button style improvements */
        .skiptranslate.goog-te-gadget {
          margin-top: 0 !important;
        }

        /* Hide the banner that appears at the top */
        .goog-te-banner-frame.skiptranslate {
          display: none !important;
        } 
        body {
          top: 0px !important;
        }

        /* Add globe icon */
        .goog-te-gadget-simple::before {
          content: '🌐';
          font-size: 18px;
        }
      `}</style>
    </motion.div>
  );
}
