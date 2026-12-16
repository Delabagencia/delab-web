import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { DELAB_CONFIG } from '../data/config';
import { HelpCircle, Clock, CreditCard, Layers, MessageSquare, Instagram, Mail } from 'lucide-react';
import { editorialEase, editorialFadeUp, staggerContainer, cardEntrance } from '../components/AnimatedSection';

export const ContactPage: React.FC = () => {
    useEffect(() => {
    document.title = 'Contacto | Hablemos de tu Proyecto - DELAB';

    const description =
      'Contacta con DELAB para impulsar tu marca con diseño gráfico, creación de contenido y estrategia digital en Quito y Valle de Los Chillos, Ecuador.';

    let metaDescription = document.querySelector('meta[name="description"]');

    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute('content', description);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      'href',
      `${window.location.origin}/contacto`
    );
  }, []);
  const [searchParams] = useSearchParams();
  const preselectedPackage = searchParams.get('paquete') || undefined;
  const preselectedService = searchParams.get('servicio') || searchParams.get('proyecto') || undefined;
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
                CONTACTO // 1 A 1
              </span>
              <span className="text-2xl font-display font-black text-white block">
                INICIA TU MES
              </span>
              <p className="text-xs font-mono text-[#D7DDF2]/60 mt-4 leading-relaxed">
                QUITO & VALLE DE LOS CHILLOS<br />
                WHATSAPP: +593 99 266 6909
              </p>
            </motion.div>

            {/* Headline Column */}
            <motion.div variants={editorialFadeUp} className="lg:col-span-9 pl-0 lg:pl-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tighter uppercase leading-[0.95] mb-6 text-balance">
                ¿QUÉ TIENES{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  EN MENTE?
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#D7DDF2]/90 max-w-2xl font-sans leading-relaxed">
                Cada marca tiene algo diferente que comunicar. Cuéntame sobre tu negocio en Quito o Valle de Los Chillos y encontremos el contenido que necesita.
              </p>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* 2. Main Contact Form & Direct Channels */}
      <ContactSection
        preselectedPackage={preselectedPackage}
        preselectedService={preselectedService}
      />

      {/* 3. Pre-Sales FAQ */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="py-24 bg-[#0D1747]/40 border-t border-[#D7DDF2]/15"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div variants={editorialFadeUp} className="max-w-xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
              DUDAS FRECUENTES // PRE-VENTA
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white uppercase">
              ANTES DE ENVIAR TU MENSAJE
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40"
            >
              <div className="w-10 h-10 rounded-xl bg-[#2252CC]/30 flex items-center justify-center mb-6">
                <Clock className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-lg font-display font-black text-white mb-2 uppercase">¿Tiempo de respuesta?</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Las consultas por WhatsApp y formulario se responden en menos de 24 horas laborables de lunes a viernes.
              </p>
            </motion.div>

            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#9334E5]/40"
            >
              <div className="w-10 h-10 rounded-xl bg-[#9334E5]/30 flex items-center justify-center mb-6">
                <CreditCard className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-lg font-display font-black text-white mb-2 uppercase">¿Forma de pago?</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Aceptamos transferencias bancarias locales en Ecuador (Banco Pichincha, Produbanco) con anticipo del 50% al iniciar.
              </p>
            </motion.div>

            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
              className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40"
            >
              <div className="w-10 h-10 rounded-xl bg-[#7AE63E]/20 flex items-center justify-center mb-6">
                <Layers className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-lg font-display font-black text-white mb-2 uppercase">¿Piezas puntuales?</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Los paquetes mensuales ofrecen la mejor tarifa, pero también realizamos piezas individuales bajo cotización puntual.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

