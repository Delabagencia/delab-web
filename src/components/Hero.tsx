import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DELAB_CONFIG } from '../data/config';
import { ArrowUpRight, ArrowRight, Disc, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { editorialEase, editorialFadeUp, cardEntrance } from './AnimatedSection';
import streetwearImage from '../assets/images/delab_editorial_streetwear_1794444649396.jpg';

interface HeroProps {
  onExploreServices?: () => void;
  onSelectPackages?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const navigate = useNavigate();
  const whatsappUrl = DELAB_CONFIG.brand.whatsappUrl || 'https://wa.me/593992666909';

  return (
    <section id="inicio" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#010736]">
      {/* Background Architectural Grid Lines & Noise Mesh */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(34, 82, 204, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 82, 204, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
        aria-hidden="true"
      />

      {/* Ambient Controlled Color Fields */}
      <div 
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-[#2252CC]/20 blur-[160px] pointer-events-none"
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/3 -right-32 w-[550px] h-[550px] rounded-full bg-[#9334E5]/20 blur-[180px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Top Metadata Strip */}
        <motion.div 
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#D7DDF2]/15 text-xs font-mono tracking-widest text-[#D7DDF2]/70 uppercase"
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#7AE63E] animate-pulse" />
            <span className="text-white font-bold">DELAB STUDIO</span>
            <span className="text-[#D7DDF2]/30">/</span>
            <span>CREATIVE CULTURE MEETS DIGITAL DESIGN</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>QUITO & VALLE DE LOS CHILLOS</span>
            <span className="text-[#D7DDF2]/30">•</span>
            <span className="text-[#7AE63E] font-bold">EDICIÓN 2026</span>
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Hero Grid with Staggered Motion */}
        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start"
        >
          
          {/* Left Column: Oversized Headlines & Swiss Layout (Col 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between pt-2">
            
            {/* Massive Typographic Sculpture */}
            <div className="space-y-2 mb-8">
              <motion.div variants={editorialFadeUp} className="flex items-center gap-3 text-xs font-mono text-[#7AE63E] uppercase tracking-widest font-bold mb-2">
                <span>01. MANIFIESTO VISUAL</span>
                <span className="h-[1px] w-12 bg-[#7AE63E]/40" />
              </motion.div>

              {/* First Headline Block */}
              <motion.h1 
                variants={editorialFadeUp}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black text-white leading-[0.92] tracking-tighter uppercase"
              >
                IDEAS QUE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  CONECTAN.
                </span>
              </motion.h1>

              {/* Second Headline Block */}
              <motion.div variants={editorialFadeUp} className="pt-4">
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white/90 leading-[0.92] tracking-tighter uppercase">
                  CONTENIDO QUE <br />
                  <span className="text-[#7AE63E]">
                    COMUNICA.
                  </span>
                </h2>
              </motion.div>
            </div>

            {/* Supporting Copy with Swiss Editorial Measure */}
            <motion.div variants={editorialFadeUp} className="max-w-xl pl-4 border-l-2 border-[#7AE63E] mb-10">
              <p className="text-base sm:text-lg text-[#D7DDF2] leading-relaxed font-sans font-normal">
                Contenido creativo para marcas que quieren comunicar mejor, destacar y conectar en redes sociales.
              </p>
              <span className="block mt-2 text-xs font-mono text-[#D7DDF2]/60 uppercase tracking-wider">
                Diseño gráfico editorial • Edición de video dinámico • Estrategia mensual
              </span>
            </motion.div>

            {/* Asymmetrical High-Impact CTAs */}
            <motion.div variants={editorialFadeUp} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white hover:text-[#010736] transition-all duration-300 shadow-xl shadow-[#7AE63E]/10 group"
              >
                <span>TRABAJEMOS JUNTOS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                to="/proyectos"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-mono font-bold uppercase tracking-widest text-white border border-[#D7DDF2]/30 hover:border-[#7AE63E] hover:text-[#7AE63E] bg-[#0D1747]/60 transition-all duration-300"
              >
                <span>EXPLORAR PROYECTOS</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Micro Editorial Numbers */}
            <motion.div variants={editorialFadeUp} className="mt-14 pt-6 border-t border-[#D7DDF2]/15 grid grid-cols-3 gap-6 text-xs font-mono">
              <div>
                <span className="block text-2xl font-display font-black text-white">100%</span>
                <span className="text-[#D7DDF2]/60 uppercase tracking-wider text-[10px]">Freelance Directo</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-black text-[#7AE63E]">03</span>
                <span className="text-[#D7DDF2]/60 uppercase tracking-wider text-[10px]">Pilares Claros</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-black text-white">$55+</span>
                <span className="text-[#D7DDF2]/60 uppercase tracking-wider text-[10px]">Planes en USD</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Custom Editorial Art Direction Composition (Col 5) */}
          <motion.div variants={cardEntrance} className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Back Layer: Sculptural Geometric Plate in Electric Blue & Purple */}
              <div className="relative p-6 sm:p-8 rounded-3xl bg-[#0D1747] border border-[#2252CC]/50 shadow-2xl">
                
                {/* Top Composition Stamp */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D7DDF2]/15 text-xs font-mono">
                  <div className="flex items-center gap-2 text-white">
                    <Disc className="w-4 h-4 text-[#7AE63E] animate-spin" style={{ animationDuration: '8s' }} />
                    <span className="font-bold tracking-wider">DELAB_PLATE_01</span>
                  </div>
                  <span className="text-[#7AE63E] font-bold">QUITO / 2026</span>
                </div>

                {/* Main Art Asset: Streetwear / Editorial High-Contrast Artwork */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#010736] border border-[#9334E5]/50 group">
                  <img
                    src={streetwearImage} 
                    alt="Dirección de arte editorial por DELAB"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* High Fashion Scrim & Minimalist Overlay Typography */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010736]/90 via-[#010736]/30 to-transparent pointer-events-none" />

                  {/* Editorial Stamps inside Artwork */}
                  <div className="absolute top-4 left-4 bg-[#010736]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#2252CC]/50 text-[10px] font-mono uppercase text-white font-bold">
                    VOL. 26 • URBAN CULTURE
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="text-xl font-display font-black text-white leading-tight uppercase mb-1">
                      DISEÑO EDITORIAL QUE COMUNICA
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#D7DDF2]/80">
                      <span className="text-[#7AE63E]">#7AE63E / #2252CC</span>
                      <span>RETENCIÓN REAL</span>
                    </div>
                  </div>
                </div>

                {/* Floating Official DELAB Emblem Badge */}
                <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-[#010736] p-4 rounded-2xl border-2 border-[#7AE63E] shadow-2xl backdrop-blur-xl flex items-center gap-3 max-w-[260px] group-hover:scale-105 transition-transform">
                  <img 
                    src="/logo-delab.png" 
                    alt="DELAB Logo Oficial" 
                    className="h-12 w-auto object-contain"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-display font-bold text-white leading-none">DELAB STUDIO</span>
                    <span className="text-[10px] font-mono text-[#7AE63E] mt-1">Sello Oficial</span>
                  </div>
                </div>

                {/* Floating Secondary Graphic Accent Card */}
                <div className="absolute -top-6 -right-4 sm:-right-6 bg-[#2252CC] text-white p-3.5 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider shadow-xl flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#7AE63E]" />
                  <span>SWISS DIGITAL</span>
                </div>

              </div>

            </div>
          </motion.div>

        </motion.div>

      </div>

      {/* Editorial Marquee Strip */}
      <div className="mt-16 sm:mt-24 border-y border-[#D7DDF2]/15 bg-[#0D1747]/80 backdrop-blur-md py-4 overflow-hidden select-none">
        <div className="animate-marquee font-display font-black text-xl sm:text-2xl md:text-3xl tracking-widest text-white flex items-center gap-8 whitespace-nowrap">
          <span>CREATIVE CULTURE</span>
          <span className="text-[#7AE63E] font-mono text-lg" aria-hidden="true">///</span>
          <span>DIGITAL DESIGN</span>
          <span className="text-[#2252CC] font-mono text-lg" aria-hidden="true">///</span>
          <span>REELS EN RETENCIÓN</span>
          <span className="text-[#9334E5] font-mono text-lg" aria-hidden="true">///</span>
          <span>QUITO & VALLE</span>
          <span className="text-[#7AE63E] font-mono text-lg" aria-hidden="true">///</span>
          <span>CREATIVE CULTURE</span>
          <span className="text-[#7AE63E] font-mono text-lg" aria-hidden="true">///</span>
          <span>DIGITAL DESIGN</span>
          <span className="text-[#2252CC] font-mono text-lg" aria-hidden="true">///</span>
          <span>REELS EN RETENCIÓN</span>
          <span className="text-[#9334E5] font-mono text-lg" aria-hidden="true">///</span>
          <span>QUITO & VALLE</span>
          <span className="text-[#7AE63E] font-mono text-lg" aria-hidden="true">///</span>
        </div>
      </div>
    </section>
  );
};
