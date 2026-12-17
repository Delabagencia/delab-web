import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { DelabLogo } from './DelabLogo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps { onLogoActivate?: () => void; }

export const Navbar: React.FC<NavbarProps> = ({ onLogoActivate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Inicio', path: '/' },
    { label: 'Servicios', path: '/servicios' },
    { label: 'Proyectos', path: '/proyectos' },
    { label: 'Sobre DELAB', path: '/sobre-delab' },
    { label: 'Paquetes', path: '/paquetes' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#010736]/95 backdrop-blur-md border-b border-[#2252CC]/20 py-3 shadow-lg shadow-[#010736]/40'
            : 'bg-[#010736]/80 backdrop-blur-sm py-4 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark / Official Logo */}
            <Link
              to="/"
              className="whitespace-nowrap shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E]"
              aria-label="DELAB - Ir a la página de inicio"
              onClick={onLogoActivate}
            >
              <DelabLogo size="md" />
            </Link>

            {/* Zone 2: Single-line text navigation links */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `whitespace-nowrap shrink-0 transition-colors relative py-1 text-sm tracking-wide font-accent ${
                      isActive ? 'text-[#7AE63E] font-bold' : 'text-[#D7DDF2]/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#7AE63E] rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: 1 Primary Action */}
            <div className="hidden md:flex items-center gap-4 shrink-0">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] rounded-md hover:bg-[#8ef052] hover:shadow-[0_0_20px_rgba(122,230,62,0.35)] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Hablemos</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-[#D7DDF2] hover:text-white hover:bg-[#0D1747] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E]"
                aria-expanded={isMobileMenuOpen}
                aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6 text-[#7AE63E]" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#010736]/98 backdrop-blur-xl md:hidden pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200">
          <div className="flex flex-col space-y-6">
            <span className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] font-bold">
              Páginas del Sitio
            </span>
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `text-2xl font-display py-2 border-b border-[#0D1747] transition-colors ${
                    isActive ? 'text-[#7AE63E]' : 'text-white hover:text-[#7AE63E]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-8 border-t border-[#0D1747]/80 flex flex-col gap-4">
            <Link
              to="/contacto"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 text-sm font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] rounded-lg active:scale-95 transition-all text-center"
            >
              <span>Hablemos de tu proyecto</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="text-center text-xs text-[#D7DDF2]/60 font-accent">
              Quito & Valle de Los Chillos, Ecuador
            </div>
          </div>
        </div>
      )}
    </>
  );
};
