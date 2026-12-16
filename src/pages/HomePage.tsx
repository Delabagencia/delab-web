import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { DELAB_CONFIG } from '../data/config';
import streetwearImage from '../assets/images/delab_editorial_streetwear_1794444649396.jpg';
import coffeeImage from '../assets/images/delab_cafe_culinary_1794444649045.jpg';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Check, 
  MessageSquare,
  Play
} from 'lucide-react';
import { motion } from 'framer-motion';
import { editorialEase, editorialFadeUp, cardEntrance } from '../components/AnimatedSection';

export const HomePage: React.FC = () => {
    useEffect(() => {
    const title = 'DELAB | Diseño gráfico y marketing digital en Quito';
    const description = 'Diseño gráfico, contenido para redes sociales y edición de Reels en Quito. En DELAB transformamos ideas en contenido creativo para tu marca.';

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
      `${window.location.origin}/`
    );
  }, []);
  const navigate = useNavigate();
  const whatsappUrl = DELAB_CONFIG.brand.whatsappUrl || 'https://wa.me/593992666909';
  const featuredProjects = DELAB_CONFIG.portfolioProjects.slice(0, 3);
  const packages = DELAB_CONFIG.packages.filter((p) => p.id !== 'custom');

  return (
    <div className="flex flex-col bg-[#010736] text-[#D7DDF2]">
      {/* 1. Swiss Editorial Hero with Asymmetrical Layout & Staggered Motion */}
      <Hero />

      {/* 2. EDITORIAL CHAPTER 01: MANIFIESTO Y CULTURA VISUAL */}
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
        className="py-24 sm:py-32 relative bg-[#010736] border-b border-[#D7DDF2]/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Vertical Editorial Index Column (Col 3) */}
            <motion.div 
              variants={editorialFadeUp}
              className="lg:col-span-3 flex lg:flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D7DDF2]/15 pb-6 lg:pb-0 lg:pr-8"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
                  CHAPTER 01
                </span>
                <span className="text-2xl font-display font-black text-white block">
                  CULTURA VISUAL
                </span>
              </div>
              <div className="text-xs font-mono text-[#D7DDF2]/60 hidden lg:block pt-12">
                DELAB STUDIO <br />
                QUITO & VALLE <br />
                ECUADOR 2026
              </div>
            </motion.div>

            {/* Main Editorial Statement Column (Col 9) */}
            <div className="lg:col-span-9 pl-0 lg:pl-6">
              <motion.h2 
                variants={editorialFadeUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tighter uppercase leading-[0.95] mb-8 text-balance"
              >
                NO ES SOLO PUBLICAR.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  ES TENER ALGO QUE DECIR.
                </span>
              </motion.h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
                <motion.div variants={editorialFadeUp} className="md:col-span-7">
                  <p className="text-lg sm:text-xl text-[#D7DDF2] leading-relaxed font-sans font-normal mb-6">
                    Una buena presencia digital necesita intención, coherencia y creatividad. En DELAB transformamos ideas en contenido que representa la personalidad de cada marca sin caer en plantillas genéricas.
                  </p>
                  <p className="text-sm text-[#D7DDF2]/75 leading-relaxed font-sans">
                    Trabajamos de forma independiente, directa y cercana con emprendedores, negocios locales, gastronomía y marcas personales en Quito y el Valle de Los Chillos.
                  </p>
                </motion.div>

                <motion.div 
                  variants={cardEntrance}
                  className="md:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[#0D1747] border border-[#2252CC]/40"
                >
                  <div>
                    <span className="text-xs font-mono text-[#7AE63E] uppercase font-bold block mb-2">
                      FILOSOFÍA DE TRABAJO
                    </span>
                    <p className="text-xs text-[#D7DDF2]/90 leading-relaxed font-sans">
                      "Menos ruido corporativo, más peso tipográfico y dirección de arte pensada para retener y comunicar."
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-[#D7DDF2]/15 flex items-center justify-between text-xs font-mono text-[#7AE63E]">
                    <span>TRATO DIRECTO 1:1</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </div>

            </div>

          </div>

        </div>
      </motion.section>

      {/* 3. EDITORIAL CHAPTER 02: SERVICES ART DIRECTION */}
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
        className="py-24 sm:py-32 relative bg-[#0D1747]/40 border-b border-[#D7DDF2]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <motion.div 
            variants={editorialFadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#D7DDF2]/15"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
                CHAPTER 02 • DISCIPLINAS
              </span>
              <h2 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tighter uppercase">
                SERVICIOS CREATIVOS.
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#7AE63E] hover:text-white transition-colors"
            >
              <span>Ver especificaciones completas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Asymmetrical 3-Column Editorial Grid with Staggered Motion */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Service 01: CONTENT DESIGN (Col 4) */}
            <motion.div 
              variants={cardEntrance}
              className="lg:col-span-4 rounded-3xl p-8 bg-[#0D1747] border border-[#2252CC]/50 flex flex-col justify-between relative group hover:border-[#7AE63E] transition-all"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D7DDF2]/15 text-xs font-mono">
                  <span className="text-[#7AE63E] font-bold">01 / ESTÁTICO</span>
                  <span className="text-[#D7DDF2]/60">FEED & STORIES</span>
                </div>

                <h3 className="text-2xl font-display font-black text-white mb-3 uppercase">
                  CONTENT DESIGN
                </h3>

                <p className="text-xs sm:text-sm text-[#D7DDF2]/85 leading-relaxed font-sans mb-6">
                  Diseño gráfico para redes sociales que combina identidad visual, composición tipográfica y comunicación estratégica.
                </p>

                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#010736] mb-6 border border-[#2252CC]/30">
                  <img
                    src={coffeeImage}
                    alt="Diseño de contenido"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <ul className="space-y-2 text-xs font-mono text-[#D7DDF2]/80">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7AE63E]" />
                    <span>Publicaciones de alto impacto</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2252CC]" />
                    <span>Carruseles educativos para Instagram</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9334E5]" />
                    <span>Adaptaciones dinámicas para Stories</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#D7DDF2]/15">
                <Link
                  to="/servicios"
                  className="text-xs font-mono font-bold text-[#7AE63E] hover:text-white uppercase flex items-center justify-between"
                >
                  <span>Ver entregables</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Service 02: VIDEO CONTENT (Col 4) */}
            <motion.div 
              variants={cardEntrance}
              className="lg:col-span-4 rounded-3xl p-8 bg-[#0D1747] border border-[#9334E5]/50 flex flex-col justify-between relative group hover:border-[#7AE63E] transition-all"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D7DDF2]/15 text-xs font-mono">
                  <span className="text-[#9334E5] font-bold">02 / AUDIOVISUAL</span>
                  <span className="text-[#D7DDF2]/60">REELS & TIKTOK</span>
                </div>

                <h3 className="text-2xl font-display font-black text-white mb-3 uppercase">
                  VIDEO CONTENT
                </h3>

                <p className="text-xs sm:text-sm text-[#D7DDF2]/85 leading-relaxed font-sans mb-6">
                  Transformo tus fotografías y videos grabados en smartphone en piezas audiovisuales dinámicas, atractivas y listas para publicar.
                </p>

                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#010736] mb-6 border border-[#9334E5]/30 relative">
                  <img
                    src={streetwearImage}
                    alt="Edición vertical de Reels"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#010736]/40 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#7AE63E] text-[#010736] flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 ml-0.5 fill-[#010736]" />
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 text-xs font-mono text-[#D7DDF2]/80">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7AE63E]" />
                    <span>Edición especializada para Reels</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2252CC]" />
                    <span>Subtítulos cinéticos sincronizados</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9334E5]" />
                    <span>Edición remota sobre tu material</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#D7DDF2]/15">
                <Link
                  to="/servicios"
                  className="text-xs font-mono font-bold text-[#7AE63E] hover:text-white uppercase flex items-center justify-between"
                >
                  <span>Ver entregables</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Service 03: DIGITAL STRATEGY (Col 4) */}
            <motion.div 
              variants={cardEntrance}
              className="lg:col-span-4 rounded-3xl p-8 bg-[#0D1747] border border-[#2252CC]/50 flex flex-col justify-between relative group hover:border-[#7AE63E] transition-all"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D7DDF2]/15 text-xs font-mono">
                  <span className="text-[#7AE63E] font-bold">03 / DIRECCIÓN</span>
                  <span className="text-[#D7DDF2]/60">30 DÍAS</span>
                </div>

                <h3 className="text-2xl font-display font-black text-white mb-3 uppercase">
                  DIGITAL STRATEGY
                </h3>

                <p className="text-xs sm:text-sm text-[#D7DDF2]/85 leading-relaxed font-sans mb-6">
                  Orden, intención y dirección para que cada publicación del mes tenga un propósito comercial claro y medible.
                </p>

                <div className="rounded-xl bg-[#010736] p-4 aspect-[4/3] mb-6 border border-[#2252CC]/30 flex flex-col justify-between text-xs font-mono">
                  <div className="text-white font-bold">4 PILARES MENSUALES</div>
                  <div className="space-y-1.5 text-[11px] text-[#D7DDF2]/80">
                    <div className="flex justify-between border-b border-[#D7DDF2]/10 py-1">
                      <span>01. Conexión</span>
                      <span className="text-[#7AE63E]">Identidad</span>
                    </div>
                    <div className="flex justify-between border-b border-[#D7DDF2]/10 py-1">
                      <span>02. Valor</span>
                      <span className="text-white">Consejos</span>
                    </div>
                    <div className="flex justify-between border-b border-[#D7DDF2]/10 py-1">
                      <span>03. Producto</span>
                      <span className="text-[#9334E5]">Demostración</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>04. Venta</span>
                      <span className="text-[#7AE63E]">Llamado Directo</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-[#D7DDF2]/60">Calendario planificado</div>
                </div>

                <ul className="space-y-2 text-xs font-mono text-[#D7DDF2]/80">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7AE63E]" />
                    <span>Auditoría de presencia en redes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2252CC]" />
                    <span>Calendario editorial organizado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9334E5]" />
                    <span>Enfoque en mercado de Quito</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#D7DDF2]/15">
                <Link
                  to="/servicios"
                  className="text-xs font-mono font-bold text-[#7AE63E] hover:text-white uppercase flex items-center justify-between"
                >
                  <span>Ver entregables</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

          </div>

        </div>
      </motion.section>

      {/* 4. EDITORIAL CHAPTER 03: PORTFOLIO HIGHLIGHTS */}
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
        className="py-24 sm:py-32 relative bg-[#010736] border-b border-[#D7DDF2]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <motion.div 
            variants={editorialFadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#D7DDF2]/15"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
                CHAPTER 03 • PROYECTOS
              </span>
              <h2 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tighter uppercase">
                TRABAJO QUE HABLA POR SÍ SOLO.
              </h2>
            </div>
            <Link
              to="/proyectos"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#7AE63E] hover:text-white transition-colors"
            >
              <span>Ver portafolio completo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Varied Editorial Composition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* Featured Wide Card (Col 8) */}
            <motion.div 
              variants={cardEntrance}
              onClick={() => navigate('/proyectos')}
              className="md:col-span-8 rounded-3xl p-6 sm:p-8 bg-[#0D1747] border border-[#2252CC]/50 hover:border-[#7AE63E] cursor-pointer transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#010736] mb-6">
                <img
                  src={featuredProjects[0].image}
                  alt={featuredProjects[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#010736]/90 px-3 py-1.5 rounded-lg text-xs font-mono text-[#7AE63E] font-bold border border-[#7AE63E]/40">
                  {featuredProjects[0].niche}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#D7DDF2]/60 mb-2">
                  <span>{featuredProjects[0].categoryLabel}</span>
                  <span className="text-[#7AE63E] font-bold">VER CASO DETALLADO</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white group-hover:text-[#7AE63E] transition-colors mb-2">
                  {featuredProjects[0].title}
                </h3>
                <p className="text-sm text-[#D7DDF2]/80 font-sans max-w-xl">
                  {featuredProjects[0].shortDescription}
                </p>
              </div>
            </motion.div>

            {/* Side Column with 2 Stacked Project Cards (Col 4) */}
            <div className="md:col-span-4 flex flex-col gap-8">
              {featuredProjects.slice(1, 3).map((p) => (
                <motion.div
                  key={p.id}
                  variants={cardEntrance}
                  onClick={() => navigate('/proyectos')}
                  className="rounded-3xl p-6 bg-[#0D1747] border border-[#9334E5]/40 hover:border-[#7AE63E] cursor-pointer transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#010736] mb-4">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-[#010736]/90 px-2 py-1 rounded text-[10px] font-mono text-white border border-[#2252CC]/40">
                      {p.niche}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#7AE63E] uppercase block mb-1">
                      {p.categoryLabel}
                    </span>
                    <h4 className="text-lg font-display font-black text-white group-hover:text-[#7AE63E] transition-colors mb-1">
                      {p.title}
                    </h4>
                    <p className="text-xs text-[#D7DDF2]/75 line-clamp-2">
                      {p.shortDescription}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </motion.section>

      {/* 5. EDITORIAL CHAPTER 04: PACKAGES & PRICING */}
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
        className="py-24 sm:py-32 relative bg-[#0D1747]/30 border-b border-[#D7DDF2]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <motion.div 
            variants={editorialFadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#D7DDF2]/15"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#7AE63E] font-bold block mb-2">
                CHAPTER 04 • TARIFAS CLARAS
              </span>
              <h2 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tighter uppercase">
                TU PRÓXIMO MES DE CONTENIDO.
              </h2>
            </div>
            <Link
              to="/paquetes"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#7AE63E] hover:text-white transition-colors"
            >
              <span>Ver comparativa completa</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* 3 Prominent Pricing Cards with Solid Minimalist Color Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
            {packages.map((pkg) => {
              const isCreator = pkg.id === 'creator';
              return (
                <motion.div
                  key={pkg.id}
                  variants={cardEntrance}
                  className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                    isCreator
                      ? 'bg-[#0D1747] border-2 border-[#7AE63E] shadow-2xl md:-translate-y-2'
                      : 'bg-[#010736] border border-[#2252CC]/50 hover:border-[#7AE63E]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D7DDF2]/15">
                      <span className="text-xs font-mono text-[#7AE63E] font-bold uppercase tracking-widest">
                        {pkg.name}
                      </span>
                      <span className="text-[11px] font-mono text-[#D7DDF2]/60">USD / MENSUAL</span>
                    </div>

                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-5xl sm:text-6xl font-display font-black text-white tracking-tight">
                        {pkg.price}
                      </span>
                      <span className="text-xs font-mono text-[#7AE63E] font-bold">
                        {pkg.period}
                      </span>
                    </div>

                    <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans mb-6 min-h-[36px]">
                      {pkg.description}
                    </p>

                    <div className="space-y-3 pt-6 border-t border-[#D7DDF2]/15 mb-8">
                      {pkg.includes.map((inc, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-[#D7DDF2] font-mono">
                          <Check className="w-3.5 h-3.5 text-[#7AE63E] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 transition-all ${
                      isCreator
                        ? 'bg-[#7AE63E] text-[#010736] hover:bg-white hover:text-[#010736]'
                        : 'bg-[#2252CC] text-white hover:bg-[#7AE63E] hover:text-[#010736]'
                    }`}
                  >
                    <span>{pkg.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Direct WhatsApp Callout */}
          <motion.div 
            variants={editorialFadeUp}
            className="p-6 rounded-2xl bg-[#0D1747] border border-[#2252CC]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono"
          >
            <div className="flex items-center gap-3 text-white">
              <MessageSquare className="w-5 h-5 text-[#7AE63E]" />
              <span>Contacto oficial directo: <strong>+593 99 266 6909</strong> • Sin intermediarios</span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7AE63E] font-bold uppercase tracking-wider hover:underline flex items-center gap-1.5"
            >
              <span>Escribir por WhatsApp ahora</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

        </div>
      </motion.section>

      {/* 6. EDITORIAL CHAPTER 05: FINAL CALL TO ACTION */}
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
        className="py-24 sm:py-32 relative bg-[#010736] text-center overflow-hidden"
      >
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <motion.div variants={editorialFadeUp} className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7AE63E] mb-4 font-bold">
            <Sparkles className="w-4 h-4" />
            <span>HABLEMOS DE TU MARCA</span>
          </motion.div>
          
          <motion.h2 
            variants={editorialFadeUp}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white tracking-tighter uppercase mb-6 text-balance"
          >
            ¿QUÉ TIENES EN MENTE?
          </motion.h2>
          
          <motion.p 
            variants={editorialFadeUp}
            className="text-base sm:text-lg text-[#D7DDF2]/85 max-w-xl mx-auto mb-10 font-sans"
          >
            Cuéntame sobre tu proyecto y encontremos la mejor forma de darle forma a tu contenido en redes sociales.
          </motion.p>

          <motion.div variants={editorialFadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white hover:text-[#010736] transition-all duration-300 shadow-xl shadow-[#7AE63E]/10"
            >
              CHARLAR POR WHATSAPP (+593 99 266 6909)
            </a>
            <Link
              to="/contacto"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white border border-[#D7DDF2]/30 hover:border-[#7AE63E] hover:text-[#7AE63E] transition-all"
            >
              LLENAR FORMULARIO DE BRIEF
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};
