import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PackagesSection } from '../components/PackagesSection';
import { ContractingConditions } from '../components/ContractingConditions';
import { DELAB_CONFIG } from '../data/config';
import { ArrowRight, ShieldCheck, Calculator } from 'lucide-react';
import { motion } from 'framer-motion';
import { editorialEase, editorialFadeUp, cardEntrance } from '../components/AnimatedSection';

export const PackagesPage: React.FC = () => {
    // SEO - Página de Paquetes
  useEffect(() => {
    const title = 'Planes y Paquetes de Diseño Digital | DELAB';
    const description =
      'Conoce los paquetes Essential, Creator y Growth de DELAB. Servicios de diseño gráfico, contenido para redes sociales y edición de Reels en Quito, Ecuador.';

    document.title = title;

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute('content', description);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      'href',
      `${window.location.origin}/paquetes`
    );
  }, []);
  const navigate = useNavigate();
  const [staticCount, setStaticCount] = useState<number>(8);
  const [reelsCount, setReelsCount] = useState<number>(4);
  const whatsappUrl = DELAB_CONFIG.brand.whatsappUrl || 'https://wa.me/593992666909';

  const handleSelectPackage = (packageId: string) => {
    navigate(`/contacto?paquete=${encodeURIComponent(packageId)}`);
  };

  // Dynamic recommendation based on simulator
  const getSimulatedRecommendation = () => {
    if (reelsCount === 0 && staticCount <= 8) {
      return { plan: 'ESSENTIAL', price: '$55 USD / mes', id: 'essential', desc: 'Presencia gráfica constante con 8 diseños estáticos.' };
    }
    if (reelsCount <= 4 && staticCount <= 8) {
      return { plan: 'CREATOR', price: '$110 USD / mes', id: 'creator', desc: 'Equilibrio perfecto: 8 diseños y 4 Reels con subtítulos dinámicos.' };
    }
    if (reelsCount <= 6 && staticCount <= 12) {
      return { plan: 'GROWTH', price: '$165 USD / mes', id: 'growth', desc: 'Solución integral: 12 diseños, 6 Reels y calendario editorial.' };
    }
    return { plan: 'PERSONALIZADO', price: 'Cotización a medida', id: 'custom', desc: 'Para volúmenes mayores o requerimientos específicos de marca.' };
  };

  const recommendation = getSimulatedRecommendation();

  return (
    <div className="pt-24 sm:pt-28 bg-[#010736] text-[#D7DDF2] min-h-screen">
      {/* 1. Swiss Editorial Header with Staggered Motion */}
      <motion.section 
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.12,
              delayChildren: 0.05,
            },
          },
        }}
        className="py-20 sm:py-28 border-b border-[#D7DDF2]/15 relative overflow-hidden bg-[#010736]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Meta Index Column */}
            <motion.div 
              variants={editorialFadeUp}
              className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#D7DDF2]/15 pb-6 lg:pb-0 lg:pr-8"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
                TARIFAS // 2026 EN USD
              </span>
              <span className="text-2xl font-display font-black text-white block">
                PAQUETES MENSUALES
              </span>
              <p className="text-xs font-mono text-[#D7DDF2]/60 mt-4 leading-relaxed">
                QUITO & VALLE DE LOS CHILLOS<br />
                SIN CONTRATOS DE PERMANENCIA
              </p>
            </motion.div>

            {/* Headline Column */}
            <div className="lg:col-span-9 pl-0 lg:pl-6">
              <motion.h1 
                variants={editorialFadeUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tighter uppercase leading-[0.95] mb-6 text-balance"
              >
                TU PRÓXIMO MES{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  DE CONTENIDO.
                </span>
              </motion.h1>
              <motion.p 
                variants={editorialFadeUp}
                className="text-base sm:text-lg text-[#D7DDF2]/90 max-w-2xl font-sans leading-relaxed"
              >
                Mantén tus redes sociales activas con diseño profesional y edición de Reels a precios justos en dólares americanos (USD). Sin contratos forzosos.
              </motion.p>
            </div>

          </div>
        </div>
      </motion.section>

      {/* 2. Simulador Interactivo de Necesidades */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.05,
            },
          },
        }}
        className="py-14 bg-[#0D1747]/40 border-b border-[#D7DDF2]/15"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div variants={cardEntrance} className="p-8 sm:p-10 rounded-3xl bg-[#010736] border border-[#7AE63E]/50 shadow-2xl">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#7AE63E] uppercase tracking-wider font-bold mb-2">
              <Calculator className="w-4 h-4" />
              <span>SIMULADOR DE VOLUMEN // ENCUENTRA TU PLAN</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-white uppercase mb-2">
              ¿Qué volumen de publicaciones necesitas este mes?
            </h2>
            <p className="text-xs sm:text-sm text-[#D7DDF2]/80 mb-8 font-sans">
              Mueve los controles para ver la recomendación exacta según tu ritmo comercial:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-[#D7DDF2]/15">
              {/* Slider 1: Diseños Estáticos */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-mono text-white font-bold uppercase tracking-wider">
                    Diseños Estáticos (Feed / Stories):
                  </label>
                  <span className="text-base font-mono text-[#7AE63E] font-black">
                    {staticCount} posts
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="20"
                  step="2"
                  value={staticCount}
                  onChange={(e) => setStaticCount(Number(e.target.value))}
                  className="w-full accent-[#7AE63E] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#D7DDF2]/50 mt-1.5">
                  <span>Mínimo (4)</span>
                  <span>Estándar (8-12)</span>
                  <span>Intensivo (20)</span>
                </div>
              </div>

              {/* Slider 2: Reels Editados */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-mono text-white font-bold uppercase tracking-wider">
                    Reels / TikToks Dinámicos:
                  </label>
                  <span className="text-base font-mono text-[#7AE63E] font-black">
                    {reelsCount} videos
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="12"
                  step="1"
                  value={reelsCount}
                  onChange={(e) => setReelsCount(Number(e.target.value))}
                  className="w-full accent-[#7AE63E] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#D7DDF2]/50 mt-1.5">
                  <span>Sin video (0)</span>
                  <span>Recomendado (4-6)</span>
                  <span>Alto volumen (12)</span>
                </div>
              </div>
            </div>

            {/* Live Recommendation Output */}
            <div className="p-6 rounded-2xl bg-[#0D1747] border border-[#2252CC]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <div className="text-[11px] font-mono text-[#7AE63E] uppercase tracking-wider font-bold mb-1">
                  PLAN RECOMENDADO SEGÚN TU SELECCIÓN:
                </div>
                <div className="text-2xl font-display font-black text-white uppercase">
                  PAQUETE {recommendation.plan} • <span className="text-[#7AE63E]">{recommendation.price}</span>
                </div>
                <div className="text-xs text-[#D7DDF2]/80 font-sans mt-1">
                  {recommendation.desc}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackage(recommendation.id)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-lg text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white transition-colors shrink-0 flex items-center justify-center gap-2"
              >
                <span>Elegir este plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 3. Main Packages Grid, Quiz & Comparison Table */}
      <PackagesSection onSelectPackage={handleSelectPackage} />

      {/* 4. Contracting Conditions Accordion */}
      <ContractingConditions />

      {/* 5. Bottom Guarantee Banner with Motion */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.12,
              delayChildren: 0.05,
            },
          },
        }}
        className="py-20 bg-[#010736] border-t border-[#D7DDF2]/15 text-center"
      >
        <div className="max-w-2xl mx-auto px-4">
          <motion.div variants={editorialFadeUp} className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7AE63E] mb-3 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>TRANSPARENCIA & TRATO DIRECTO</span>
          </motion.div>
          <motion.h3 variants={editorialFadeUp} className="text-3xl sm:text-4xl font-display font-black text-white uppercase mb-4">
            ¿QUIERES EMPEZAR ESTE MES?
          </motion.h3>
          <motion.p variants={editorialFadeUp} className="text-sm text-[#D7DDF2]/80 mb-8 font-sans">
            Recuerda que solo necesitas tener tus fotos o videos listos en tu smartphone y acordamos el paquete en una breve charla directa por WhatsApp.
          </motion.p>
          <motion.div variants={editorialFadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white transition-colors shadow-lg shadow-[#7AE63E]/20"
            >
              CONVERSAR POR WHATSAPP (+593 99 266 6909)
            </a>
            <Link
              to="/contacto"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white border border-[#D7DDF2]/30 hover:border-[#7AE63E] hover:text-[#7AE63E] transition-colors"
            >
              IR AL FORMULARIO DE BRIEF
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};


