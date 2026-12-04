import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Doctors from '@/pages/Doctors';
import Services from '@/pages/Services';
import Facilities from '@/pages/Facilities';
import Maternity from '@/pages/Maternity';
import Contact from '@/pages/Contact';

const TITLES: Record<string, string> = {
  '/': 'Singla Nursing Home — Trusted Care in Ludhiana, Punjab',
  '/about': 'About Us — Singla Nursing Home, Ludhiana',
  '/doctors': 'Our Doctors — Singla Nursing Home, Ludhiana',
  '/services': 'Medical Services — Singla Nursing Home, Ludhiana',
  '/facilities': 'Hospital Facilities — Singla Nursing Home, Ludhiana',
  '/maternity': "Maternity & Women's Care — Singla Nursing Home, Ludhiana",
  '/contact': 'Contact & Book Appointment — Singla Nursing Home, Ludhiana',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = TITLES[pathname] ?? TITLES['/'];
  }, [pathname]);
  return null;
}

function App() {
  return (
    <HashRouter>
      <RouteEffects />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/services" element={<Services />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/maternity" element={<Maternity />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
