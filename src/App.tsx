import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import Booking from './pages/Booking';
import ScrollToTop from './components/utils/ScrollToTop';
import WhatsAppButton from './components/ui/WhatsAppButton';
import CustomCursor from './components/ui/CustomCursor';
import AnimatedBackground from './components/ui/AnimatedBackground';
import GoogleTranslate from './components/ui/GoogleTranslate';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen flex flex-col selection:bg-brand-accent selection:text-white relative bg-brand-black">
          <AnimatedBackground />
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="/booking" element={<Booking />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
          <GoogleTranslate />
          <CustomCursor />
        </div>
      </Router>
    </ThemeProvider>
  );
}


