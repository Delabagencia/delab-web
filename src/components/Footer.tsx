import React from 'react';
import { Link } from 'react-router-dom';
import { DelabLogo } from './DelabLogo';
import { DELAB_CONFIG } from '../data/config';
import { Instagram, ArrowUp, MessageSquare, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Inicio', path: '/' },
    { label: 'Servicios', path: '/servicios' },
    { label: 'Proyectos', path: '/proyectos' },
    { label: 'Sobre DELAB', path: '/sobre-delab' },
    { label: 'Paquetes', path: '/paquetes' },
    { label: 'Contacto', path: '/contacto' },
  ];

  return (
    <footer className="relative bg-[#010736] border-t border-[#2252CC]/30 pt-20 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div 
        className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-[#9334E5]/10 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#0D1747]">
          
          {/* Brand & Concept Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <DelabLogo size="lg" />
              </div>
              <p className="text-lg font-display text-white max-w-sm mb-3">
                "{DELAB_CONFIG.brand.tagline}"
              </p>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/70 max-w-md font-sans leading-relaxed">
                Proyecto creativo independiente de diseño gráfico, video y estrategia digital. Trabajo directamente con marcas de Quito y Valle de Los Chillos, Ecuador.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 text-xs font-accent text-[#D7DDF2]/80">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#7AE63E]" />
                Quito, Ecuador
              </span>
              <span className="text-[#2252CC]" aria-hidden="true">•</span>
              <a 
                href={DELAB_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-white hover:text-[#7AE63E] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#7AE63E]" />
                {DELAB_CONFIG.brand.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-4">
            <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-4 font-bold">
              Páginas del Sitio
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm font-accent">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-[#D7DDF2]/80 hover:text-[#7AE63E] hover:translate-x-1 transition-all py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Connect & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-4 font-bold">
                Contacto Directo
              </div>
              <p className="text-xs text-[#D7DDF2]/70 mb-4 leading-relaxed font-sans">
                ¿Listo para darle una nueva perspectiva a tus redes sociales?
              </p>
              <a
                href={DELAB_CONFIG.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-accent text-white hover:text-[#7AE63E] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#7AE63E]" />
                <span>{DELAB_CONFIG.brand.whatsappDisplay}</span>
              </a>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1747] border border-[#2252CC]/40 text-xs font-accent text-[#D7DDF2] hover:text-white hover:border-[#7AE63E] transition-colors"
              >
                <span>Volver arriba</span>
                <ArrowUp className="w-3.5 h-3.5 text-[#7AE63E]" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Location */}
        <div className="pt-8 border-t border-[#0D1747] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-accent text-[#D7DDF2]/60">
          <div>
            © 2026 DELAB. Todos los derechos reservados.
          </div>
          <div>
            Diseñado para marcas con voz propia • Quito, Ecuador.
          </div>
        </div>

      </div>
    </footer>
  );
};
