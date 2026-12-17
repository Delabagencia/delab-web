import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DELAB_CONFIG } from '../data/config';
import coffeeImage from '../assets/images/delab_cafe_culinary_1794444649045.jpg';
import streetwearImage from '../assets/images/delab_editorial_streetwear_1794444649396.jpg';
import { 
  Check, 
  Info, 
  ArrowRight, 
  Camera, 
  Smartphone, 
  SunMedium, 
  UploadCloud, 
  Clock,
  Video
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { editorialEase, editorialFadeUp, cardEntrance } from '../components/AnimatedSection';

export const ServicesPage: React.FC = () => {
    // SEO - Página de Servicios
  useEffect(() => {
    const title = 'Servicios | Diseño y Marketing Digital - DELAB';
    const description =
      'Descubre los servicios de DELAB: diseño de contenido, creación de piezas gráficas, edición de Reels y estrategia digital para marcas en Quito, Ecuador.';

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
      `${window.location.origin}/servicios`
    );
  }, []);
  const [activeTab, setActiveTab] = useState<string>('content-design');
  const services = DELAB_CONFIG.services;
  const workflow = DELAB_CONFIG.workflow;
  const currentService = services.find((s) => s.id === activeTab) || services[0];
  const whatsappUrl = DELAB_CONFIG.brand.whatsappUrl || 'https://wa.me/593992666909';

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
                SERVICIOS // 01-03
              </span>
              <span className="text-2xl font-display font-black text-white block">
                DISCIPLINAS CREATIVAS
              </span>
              <p className="text-xs font-mono text-[#D7DDF2]/60 mt-4 leading-relaxed">
                QUITO & VALLE DE LOS CHILLOS<br />
                FORMATO REMOTO & TRATO DIRECTO
              </p>
            </motion.div>

            {/* Headline Column */}
            <div className="lg:col-span-9 pl-0 lg:pl-6">
              <motion.h1 
                variants={editorialFadeUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tighter uppercase leading-[0.95] mb-6 text-balance"
              >
                NO ES SOLO PUBLICAR.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  ES TENER ALGO QUE DECIR.
                </span>
              </motion.h1>
              <motion.p 
                variants={editorialFadeUp}
                className="text-base sm:text-lg text-[#D7DDF2]/90 max-w-2xl font-sans leading-relaxed"
              >
                Diseño gráfico para redes sociales, edición audiovisual dinámica para Reels y planificación estratégica mensual en Quito y Valle de Los Chillos.
              </motion.p>
            </div>

          </div>
        </div>
      </motion.section>

      {/* 2. Interactive Service Deep-Dive */}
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
        className="py-20 sm:py-24 bg-[#010736] border-b border-[#D7DDF2]/15 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Service Selector Tabs - Solid Brutalist Blocks */}
          <motion.div variants={editorialFadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-12">
            {services.map((service, idx) => {
              const isActive = activeTab === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveTab(service.id)}
                  className={`p-5 rounded-2xl text-left border transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0D1747] border-[#7AE63E] shadow-lg shadow-[#7AE63E]/10'
                      : 'bg-[#010736] border-[#2252CC]/40 hover:border-[#D7DDF2]/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className={isActive ? 'text-[#7AE63E] font-bold' : 'text-[#D7DDF2]/60'}>
                      0{idx + 1} // DISCIPLINE
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#7AE63E]" />
                    )}
                  </div>
                  <div className="text-lg font-display font-black text-white uppercase tracking-tight">
                    {service.title}
                  </div>
                  <div className="text-xs font-mono text-[#D7DDF2]/70 mt-1">
                    {service.subtitle}
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Active Service Showcase with Animated Entrance */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentService.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: editorialEase }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              
              {/* Left Specs Panel */}
              <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-[#0D1747] border border-[#2252CC]/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-md bg-[#2252CC] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
                      {currentService.subtitle}
                    </span>
                    <span className="text-xs font-mono text-[#7AE63E]">
                      ENTREGA MENSUAL
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-display font-black text-white uppercase mb-4">
                    {currentService.title}
                  </h2>

                  <p className="text-base text-[#D7DDF2]/90 leading-relaxed font-sans mb-8">
                    {currentService.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    <span className="text-xs font-mono uppercase tracking-widest text-white font-bold block">
                      ENTREGABLES Y FORMATOS INCLUIDOS:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentService.deliverables.map((item, index) => (
                        <div key={index} className="flex items-start gap-2.5 text-xs text-[#D7DDF2] font-mono bg-[#010736] p-3 rounded-xl border border-[#D7DDF2]/10">
                          <Check className="w-3.5 h-3.5 text-[#7AE63E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {currentService.remoteNotice && (
                    <div className="p-4 rounded-xl bg-[#010736] border border-[#9334E5]/50 flex items-start gap-3.5 mb-6">
                      <Info className="w-5 h-5 text-[#7AE63E] shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed text-[#D7DDF2]/90 font-mono">
                        <span className="font-bold text-white block mb-0.5">
                          MODALIDAD DE TRABAJO REMOTA:
                        </span>
                        {currentService.remoteNotice}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-[#D7DDF2]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#7AE63E]">
                    {currentService.tagline}
                  </span>
                  <Link
                    to={`/contacto?servicio=${encodeURIComponent(currentService.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white transition-all rounded-md"
                  >
                    <span>COTIZAR ESTE SERVICIO</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Visual Exhibit */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                {activeTab === 'content-design' && (
                  <div className="rounded-3xl p-6 sm:p-8 bg-[#0D1747] border border-[#2252CC]/50">
                    <div className="flex items-center justify-between text-xs font-mono text-[#7AE63E] mb-4">
                      <span>MUESTRA EDITORIAL</span>
                      <span>1:1 & 9:16</span>
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-[4/3] mb-6 border border-[#2252CC]/30">
                      <img 
                        src={coffeeImage} 
                        alt="Diseño gastronómico" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-2 text-xs font-mono text-[#D7DDF2]/80">
                      <div className="flex justify-between py-1.5 border-b border-[#D7DDF2]/10">
                        <span>Formatos</span>
                        <span className="text-white font-bold">1:1 Feed & 9:16 Stories</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-[#D7DDF2]/10">
                        <span>Resolución</span>
                        <span className="text-white font-bold">Calibrada para pantallas OLED</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span>Ronda de revisión</span>
                        <span className="text-[#7AE63E] font-bold">1 ronda por entrega</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'video-content' && (
                  <div className="rounded-3xl p-6 sm:p-8 bg-[#0D1747] border border-[#9334E5]/50">
                    <div className="flex items-center justify-between text-xs font-mono text-[#7AE63E] mb-4">
                      <span>MUESTRA AUDIOVISUAL</span>
                      <span>9:16 VERTICAL</span>
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-[4/3] mb-6 border border-[#9334E5]/30 relative">
                      <img 
                        src={streetwearImage} 
                        alt="Edición vertical" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-[#7AE63E] flex items-center justify-center text-[#010736]">
                          <Video className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs font-mono text-[#D7DDF2]/80">
                      <div className="flex justify-between py-1.5 border-b border-[#D7DDF2]/10">
                        <span>Ritmo</span>
                        <span className="text-white font-bold">Ganchos en los primeros 3 segundos</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-[#D7DDF2]/10">
                        <span>Audio</span>
                        <span className="text-white font-bold">Diseño sonoro y tendencias</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span>Subtítulos</span>
                        <span className="text-[#7AE63E] font-bold">Kinetic typography incluida</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'digital-strategy' && (
                  <div className="rounded-3xl p-6 sm:p-8 bg-[#0D1747] border border-[#2252CC]/50">
                    <div className="flex items-center justify-between text-xs font-mono text-[#7AE63E] mb-4">
                      <span>ESTRUCTURA DE CONTENIDO</span>
                      <span>CALENDARIO 30 DÍAS</span>
                    </div>
                    <div className="rounded-2xl bg-[#010736] p-5 aspect-[4/3] mb-6 flex flex-col justify-between border border-[#2252CC]/30 font-mono text-xs">
                      <div className="text-white font-bold uppercase tracking-wider">Esquema Editorial Mensual</div>
                      <div className="space-y-2 text-xs">
                        <div className="p-2.5 rounded-lg bg-[#0D1747] text-[#D7DDF2] flex justify-between">
                          <span>Pilar Conexión & Marca</span>
                          <span className="text-[#7AE63E] font-bold">25%</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#0D1747] text-[#D7DDF2] flex justify-between">
                          <span>Pilar Valor & Consejos</span>
                          <span className="text-[#7AE63E] font-bold">35%</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#0D1747] text-[#D7DDF2] flex justify-between">
                          <span>Pilar Demostración</span>
                          <span className="text-[#7AE63E] font-bold">25%</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#0D1747] text-[#D7DDF2] flex justify-between">
                          <span>Pilar Llamado Comercial</span>
                          <span className="text-[#7AE63E] font-bold">15%</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-[#D7DDF2]/70 font-mono">
                      Publicaciones estructuradas con objetivo claro y sin improvisación diaria.
                    </div>
                  </div>
                )}
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </motion.section>

      {/* 3. Guía de Producción Remota para Clientes */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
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
        className="py-24 bg-[#0D1747]/40 border-b border-[#D7DDF2]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div variants={editorialFadeUp} className="max-w-3xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
              PROTOCOLO DE PRODUCCIÓN // SMARTPHONE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tighter uppercase">
              ¿CÓMO GRABAR Y ENVIAR TUS VIDEOS Y FOTOS?
            </h2>
            <p className="text-sm text-[#D7DDF2]/80 mt-3 font-sans">
              No necesitas equipos de cine. Con tu smartphone puedes generar material de excelente calidad siguiendo estas 4 pautas:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.div variants={cardEntrance} className="p-6 rounded-2xl bg-[#010736] border border-[#2252CC]/40">
              <div className="w-10 h-10 rounded-xl bg-[#2252CC]/30 flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-base font-display font-black text-white mb-2 uppercase">01. Formato Vertical 9:16</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                Graba siempre sosteniendo el teléfono en vertical, a resolución 1080p o 4K a 30 o 60 fps para que los Reels se vean nítidos.
              </p>
            </motion.div>

            <motion.div variants={cardEntrance} className="p-6 rounded-2xl bg-[#010736] border border-[#9334E5]/40">
              <div className="w-10 h-10 rounded-xl bg-[#9334E5]/30 flex items-center justify-center mb-4">
                <SunMedium className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-base font-display font-black text-white mb-2 uppercase">02. Luz Natural & Limpieza</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                Limpia el lente de tu cámara antes de grabar y busca luz natural de ventanas o focos frontales para evitar imágenes borrosas.
              </p>
            </motion.div>

            <motion.div variants={cardEntrance} className="p-6 rounded-2xl bg-[#010736] border border-[#2252CC]/40">
              <div className="w-10 h-10 rounded-xl bg-[#2252CC]/30 flex items-center justify-center mb-4">
                <Camera className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-base font-display font-black text-white mb-2 uppercase">03. Tomas Cortas (3 - 6 seg)</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                Es mejor grabar 8 clips de 5 segundos desde distintos ángulos que un solo video largo y estático. Eso le da ritmo al Reel.
              </p>
            </motion.div>

            <motion.div variants={cardEntrance} className="p-6 rounded-2xl bg-[#010736] border border-[#9334E5]/40">
              <div className="w-10 h-10 rounded-xl bg-[#9334E5]/30 flex items-center justify-center mb-4">
                <UploadCloud className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-base font-display font-black text-white mb-2 uppercase">04. Envío por Google Drive</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                Sube los archivos originales a una carpeta compartida de Google Drive para evitar la compresión destructiva que WhatsApp aplica.
              </p>
            </motion.div>
          </div>

          {/* Workflow Schedule with Staggered Motion */}
          <motion.div 
            variants={editorialFadeUp}
            className="p-8 sm:p-10 rounded-3xl bg-[#010736] border border-[#2252CC]/50"
          >
            <div className="max-w-xl mb-8">
              <span className="text-xs font-mono text-[#7AE63E] font-bold uppercase tracking-widest block mb-1">
                CRONOGRAMA DE TRABAJO
              </span>
              <h3 className="text-2xl font-display font-black text-white uppercase">
                CÓMO SE DESARROLLA EL MES
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {workflow.map((w, idx) => (
                <div key={idx} className="flex flex-col justify-between border-t border-[#D7DDF2]/15 pt-4">
                  <div>
                    <div className="text-3xl font-display font-black text-[#7AE63E] mb-2">{w.step}</div>
                    <h4 className="text-sm font-display font-black text-white mb-1 uppercase">{w.title}</h4>
                    <p className="text-xs text-[#D7DDF2]/75 leading-relaxed font-sans">{w.description}</p>
                  </div>
                  <div className="mt-4 pt-2 text-[10px] font-mono text-[#7AE63E] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#7AE63E]" />
                    <span>{w.timeframe}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* 4. Bottom Action Banner */}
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
        className="py-20 bg-[#010736] text-center"
      >
        <div className="max-w-3xl mx-auto px-4">
          <motion.span variants={editorialFadeUp} className="text-xs font-mono text-[#7AE63E] uppercase tracking-widest font-bold block mb-2">
            PLANIFICA CON TIEMPO
          </motion.span>
          <motion.h3 variants={editorialFadeUp} className="text-3xl sm:text-4xl font-display font-black text-white uppercase mb-4">
            ¿LISTO PARA TU PRÓXIMO MES DE CONTENIDO?
          </motion.h3>
          <motion.p variants={editorialFadeUp} className="text-sm text-[#D7DDF2]/80 mb-8 font-sans max-w-xl mx-auto">
            Revisa los paquetes Essential ($55), Creator ($110) y Growth ($165) o solicita una cotización personalizada.
          </motion.p>
          <motion.div variants={editorialFadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/paquetes"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white transition-colors"
            >
              VER PAQUETES MENSUALES
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white border border-[#D7DDF2]/30 hover:border-[#7AE63E] hover:text-[#7AE63E] transition-colors"
            >
              CONSULTAR POR WHATSAPP
            </a>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};


