/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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
import { MessageSquare } from 'lucide-react';

export default function App() {
  const floatingWhatsAppUrl = `https://wa.me/${DELAB_CONFIG.brand.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    '¡Hola DELAB! Vengo desde el sitio web y me gustaría información sobre sus servicios de contenido y paquetes.'
  )}`;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#010736] text-[#D7DDF2] flex flex-col font-sans selection:bg-[#7AE63E] selection:text-[#010736]">
        {/* Scroll restoration helper */}
        <ScrollToTop />

        {/* Global Multi-Page Navbar */}
        <Navbar />

        {/* Application Page Routing */}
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

        {/* Global Multi-Page Footer */}
        <Footer />

        {/* Floating Quick WhatsApp Floating Button */}
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir chat directo de WhatsApp con DELAB"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#7AE63E] text-[#010736] shadow-xl hover:bg-[#8ef052] hover:scale-110 active:scale-95 transition-all flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-white group"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-accent text-xs font-bold pl-0 group-hover:pl-2">
            Chat WhatsApp
          </span>
        </a>
      </div>
    </BrowserRouter>
  );
}
