import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { DELAB_CONFIG } from '../data/config';
import { UserCheck, Zap, Shield, HeartHandshake, Compass, ArrowRight, MessageSquare } from 'lucide-react';
import { editorialEase, editorialFadeUp, staggerContainer, cardEntrance } from '../components/AnimatedSection';

export const AboutPage: React.FC = () => {
    // SEO - Página Sobre DELAB
  useEffect(() => {
    const title = 'Sobre DELAB | Estudio Creativo Independiente';
    const description =
      'Conoce DELAB, un proyecto creativo independiente en Quito y Valle de Los Chillos. Diseño, contenido digital y estrategia con trato directo y creatividad.';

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
      `${window.location.origin}/sobre-delab`
    );
  }, []);
  const whatsappUrl = DELAB_CONFIG.brand.whatsappUrl || 'https://wa.me/593992666909';

  return (
    <div className="pt-24 sm:pt-28 bg-[#010736] text-[#D7DDF2] min-h-screen">
      {/* 1. Swiss Editorial Header */}
      <motion.section
        initial="hidden"
        animate="show"
        variants={staggerContainer}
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
                ORIGEN // 100% FREELANCE
              </span>
              <span className="text-2xl font-display font-black text-white block">
                SOBRE DELAB
              </span>
              <p className="text-xs font-mono text-[#D7DDF2]/60 mt-4 leading-relaxed">
                QUITO & VALLE DE LOS CHILLOS<br />
                DIRECCIÓN CREATIVA DIRECTA
              </p>
            </motion.div>

            {/* Headline Column */}
            <motion.div variants={editorialFadeUp} className="lg:col-span-9 pl-0 lg:pl-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tighter uppercase leading-[0.95] mb-6 text-balance">
                IDEAS QUE CONECTAN.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  CONTENIDO QUE COMUNICA.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#D7DDF2]/90 max-w-2xl font-sans leading-relaxed">
                Un proyecto creativo independiente enfocado en marcas de Quito y Valle de Los Chillos que valoran el trato directo, la coherencia visual y la honestidad en cada entrega.
              </p>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* 2. Main Narrative & Studio Portrait */}
      <AboutSection />

      {/* 3. Manifiesto del Trato Directo (Brutalist Grid) */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="py-24 sm:py-32 bg-[#0D1747]/40 border-t border-[#D7DDF2]/15 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={editorialFadeUp} className="max-w-3xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
              DIFERENCIA REAL // MODELO DIRECTO
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tighter uppercase">
              ¿POR QUÉ EL MODELO FREELANCE SUPERA A LAS AGENCIAS?
            </h2>
            <p className="text-sm text-[#D7DDF2]/80 mt-3 font-sans">
              Las marcas emergentes no necesitan reuniones eternas ni burocracia corporativa. Necesitan agilidad, buen gusto y respuestas en WhatsApp.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40 hover:border-[#7AE63E] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#7AE63E]/20 flex items-center justify-center mb-6">
                <UserCheck className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-xl font-display font-black text-white mb-2 uppercase">Trato 1 a 1</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Sin intermediarios. Hablas directamente con quien diseña tus carruseles y edita tus videos en la misma conversación de WhatsApp.
              </p>
            </motion.div>

            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40 hover:border-[#7AE63E] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#2252CC]/20 flex items-center justify-center mb-6">
                <Zap className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-xl font-display font-black text-white mb-2 uppercase">Agilidad Real</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Las rondas de revisión se resuelven en cuestión de horas. No hay que esperar aprobaciones internas de tres niveles.
              </p>
            </motion.div>

            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#9334E5]/40 hover:border-[#7AE63E] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#9334E5]/20 flex items-center justify-center mb-6">
                <Shield className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-xl font-display font-black text-white mb-2 uppercase">Precios Honestos</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Inviertes estrictamente en el contenido que se produce. Sin sobrecostos de oficinas corporativas ni cargos sorpresa.
              </p>
            </motion.div>

            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40 hover:border-[#7AE63E] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#7AE63E]/20 flex items-center justify-center mb-6">
                <HeartHandshake className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-xl font-display font-black text-white mb-2 uppercase">Cupos Limitados</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Trabajo con un número controlado de marcas al mes para asegurar calidad y atención a los detalles en cada entrega.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 4. Criterio Técnico y Geográfico */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="py-24 bg-[#010736] border-t border-[#D7DDF2]/15 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div variants={editorialFadeUp} className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
                ESTÁNDAR EDITORIAL // ADOBE SUITE
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tighter uppercase mb-6">
                CALIDAD VISUAL EN CADA ARCHIVO.
              </h2>
              <p className="text-sm sm:text-base text-[#D7DDF2]/85 leading-relaxed font-sans mb-8">
                El diseño y la edición se trabajan con software profesional de diseño y edición vertical, exportando con perfiles de color calibrados para pantallas de smartphone y compresión óptima para el algoritmo de Instagram.
              </p>
              
              <div className="space-y-3 text-xs font-mono text-[#D7DDF2]">
                <motion.div variants={cardEntrance} className="flex items-center gap-3 p-3 rounded-xl bg-[#0D1747] border border-[#D7DDF2]/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7AE63E]" />
                  <span>Exportación en alta resolución sin artefactos de compresión</span>
                </motion.div>
                <motion.div variants={cardEntrance} className="flex items-center gap-3 p-3 rounded-xl bg-[#0D1747] border border-[#D7DDF2]/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2252CC]" />
                  <span>Sincronización milimétrica de subtítulos con el audio del video</span>
                </motion.div>
                <motion.div variants={cardEntrance} className="flex items-center gap-3 p-3 rounded-xl bg-[#0D1747] border border-[#D7DDF2]/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9334E5]" />
                  <span>Entrega ordenada en carpetas compartidas con nombres descriptivos</span>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -4, transition: { duration: 0.25, ease: editorialEase } }}
              className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-[#0D1747] border border-[#2252CC]/50 text-center"
            >
              <div className="inline-block p-4 rounded-2xl bg-[#010736] border border-[#7AE63E]/40 mb-4">
                <Compass className="w-8 h-8 text-[#7AE63E]" />
              </div>
              <h3 className="text-2xl font-display font-black text-white uppercase mb-2">
                Quito & Valle de Los Chillos
              </h3>
              <p className="text-xs text-[#D7DDF2]/80 max-w-sm mx-auto font-sans leading-relaxed mb-6">
                Conocimiento del mercado ecuatoriano local, hábitos de compra y dinámicas comerciales en redes sociales.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white transition-colors"
              >
                <span>Hablemos de tu negocio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>

          </div>
        </div>
      </motion.section>
    </div>
  );
};

