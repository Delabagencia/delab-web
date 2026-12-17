import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { PackagesPage } from './pages/PackagesPage';
import { ContactPage } from './pages/ContactPage';
import { DELAB_CONFIG } from './data/config';
import { MessageSquare, Sparkles } from 'lucide-react';

const BARREL_ROLL_PHRASE = 'do a barrel roll';
const DELAB_KEY_SEQUENCE = 'delab';

export default function App() {
  const [isDelabModeActive, setIsDelabModeActive] = useState(false);
  const logoTapCount = useRef(0);
  const logoTapTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const activationTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const floatingWhatsAppUrl = `https://wa.me/${DELAB_CONFIG.brand.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('¡Hola DELAB! Vengo desde el sitio web y me gustaría información sobre sus servicios de contenido y paquetes.')}`;

  const activateDelabMode = useCallback(() => {
    if (isDelabModeActive) return;
    setIsDelabModeActive(true);
    if (activationTimer.current) window.clearTimeout(activationTimer.current);
    activationTimer.current = window.setTimeout(() => setIsDelabModeActive(false), 2600);
  }, [isDelabModeActive]);

  const handleLogoActivation = useCallback(() => {
    logoTapCount.current += 1;
    if (logoTapTimer.current) window.clearTimeout(logoTapTimer.current);
    if (logoTapCount.current >= 5) {
      logoTapCount.current = 0;
      activateDelabMode();
      return;
    }
    logoTapTimer.current = window.setTimeout(() => { logoTapCount.current = 0; }, 1800);
  }, [activateDelabMode]);

  useEffect(() => {
    let typedKeys = '';
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.ctrlKey || event.altKey || event.metaKey || event.key.length !== 1 ||
          target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return;
      typedKeys = (typedKeys + event.key).toLowerCase().slice(-BARREL_ROLL_PHRASE.length);
      if (typedKeys.endsWith(BARREL_ROLL_PHRASE) || typedKeys.endsWith(DELAB_KEY_SEQUENCE)) {
        activateDelabMode();
        typedKeys = '';
      }
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => { typedKeys = ''; }, 2200);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (resetTimer) window.clearTimeout(resetTimer);
      if (logoTapTimer.current) window.clearTimeout(logoTapTimer.current);
      if (activationTimer.current) window.clearTimeout(activationTimer.current);
    };
  }, [activateDelabMode]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#010736] text-[#D7DDF2] flex flex-col font-sans selection:bg-[#7AE63E] selection:text-[#010736]">
        <ScrollToTop />
        <Navbar onLogoActivate={handleLogoActivation} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/proyectos" element={<PortfolioPage />} />
            <Route path="/sobre-delab" element={<AboutPage />} />
            <Route path="/paquetes" element={<PackagesPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <a href={floatingWhatsAppUrl} target="_blank" rel="noopener noreferrer"
          aria-label="Abrir chat directo de WhatsApp con DELAB"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#7AE63E] text-[#010736] shadow-xl hover:bg-[#8ef052] hover:scale-110 active:scale-95 transition-all flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-white group">
          <MessageSquare className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-accent text-xs font-bold pl-0 group-hover:pl-2">Chat WhatsApp</span>
        </a>
        {isDelabModeActive && (
          <div className="delab-mode-overlay" role="status" aria-live="polite" aria-label="DELAB Mode activado">
            <div className="delab-mode-orbit" />
            <div className="delab-mode-orbit delab-mode-orbit-reverse" />
            <div className="delab-mode-content">
              <div className="delab-mode-mark"><Sparkles className="w-10 h-10" strokeWidth={2.5} /></div>
              <span className="delab-mode-label">DELAB MODE</span>
              <p className="delab-mode-title">IDEAS ACTIVADAS</p>
              <div className="delab-mode-dots" aria-hidden="true"><span /><span /><span /></div>
            </div>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}
