import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DELAB_CONFIG, PortfolioItem } from '../data/config';
import { ProjectModal } from '../components/ProjectModal';
import { ArrowUpRight, FolderGit2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { editorialEase, editorialFadeUp, cardEntrance } from '../components/AnimatedSection';

export const PortfolioPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL PROJECTS');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);
  const whatsappUrl = DELAB_CONFIG.brand.whatsappUrl || 'https://wa.me/593992666909';

  const filterTabs = [
    { id: 'ALL PROJECTS', label: 'TODOS' },
    { id: 'CONTENT DESIGN', label: 'DISEÑO DE CONTENIDO' },
    { id: 'CAROUSELS', label: 'CARRUSELES' },
    { id: 'VIDEO CONTENT', label: 'VIDEO & REELS' },
    { id: 'BRANDING', label: 'BRANDING' },
    { id: 'OTHER PROJECTS', label: 'OTROS PROYECTOS' },
  ];

  const projects = DELAB_CONFIG.portfolioProjects;

  const filteredProjects = selectedFilter === 'ALL PROJECTS'
    ? projects
    : projects.filter((p) => p.category === selectedFilter);

  const handleConsultProject = (projectTitle: string) => {
    navigate(`/contacto?proyecto=${encodeURIComponent(projectTitle)}`);
  };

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
                PORTAFOLIO // 2024-2026
              </span>
              <span className="text-2xl font-display font-black text-white block">
                GALERÍA & CASOS
              </span>
              <p className="text-xs font-mono text-[#D7DDF2]/60 mt-4 leading-relaxed">
                QUITO & VALLE DE LOS CHILLOS<br />
                DISEÑO, VIDEO & IDENTIDAD
              </p>
            </motion.div>

            {/* Headline Column */}
            <div className="lg:col-span-9 pl-0 lg:pl-6">
              <motion.h1 
                variants={editorialFadeUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tighter uppercase leading-[0.95] mb-6 text-balance"
              >
                TRABAJO QUE HABLA{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                  POR SÍ SOLO.
                </span>
              </motion.h1>
              <motion.p 
                variants={editorialFadeUp}
                className="text-base sm:text-lg text-[#D7DDF2]/90 max-w-2xl font-sans leading-relaxed"
              >
                Muestras de diseño editorial, composiciones dinámicas para redes sociales y piezas de video pensadas para conectar y retener a tu audiencia.
              </motion.p>
            </div>

          </div>
        </div>
      </motion.section>

      {/* 2. Gallery & Filter Bar */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.08,
              delayChildren: 0.05,
            },
          },
        }}
        className="py-16 sm:py-24 bg-[#010736] border-b border-[#D7DDF2]/15 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Filter Bar with Brutalist Monospace Buttons */}
          <motion.div variants={editorialFadeUp} className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {filterTabs.map((tab) => {
              const isActive = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#7AE63E] text-[#010736] shadow-md'
                      : 'bg-[#0D1747] text-[#D7DDF2]/80 hover:text-white hover:bg-[#2252CC]/40 border border-[#D7DDF2]/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </motion.div>

          {/* Asymmetrical Editorial Grid with Framer Motion Stagger */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => {
                const isWide = index === 0;
                return (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, ease: editorialEase }}
                    onClick={() => setActiveProject(project)}
                    className={`group cursor-pointer rounded-3xl bg-[#0D1747] border border-[#2252CC]/40 hover:border-[#7AE63E] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                      isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                    }`}
                  >
                    <div className="relative rounded-2xl overflow-hidden bg-[#010736] mb-6 aspect-[16/10] sm:aspect-[16/9]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      
                      <div className="absolute top-3 left-3 bg-[#010736]/90 backdrop-blur-md px-3 py-1 rounded-md text-[11px] font-mono text-[#7AE63E] border border-[#7AE63E]/40 font-bold">
                        {project.categoryLabel}
                      </div>

                      <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#7AE63E] text-[#010736] flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-[#D7DDF2]/60 mb-2">
                        <span className="text-[#7AE63E] font-bold">{project.niche}</span>
                        <span className="text-[#D7DDF2]/50 uppercase tracking-widest">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-display font-black text-white group-hover:text-[#7AE63E] transition-colors mb-2 uppercase">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#D7DDF2]/80 line-clamp-2 leading-relaxed font-sans">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#D7DDF2]/10 flex items-center justify-between text-xs font-mono text-[#7AE63E]">
                        <span>VER CASO & DETALLES</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Centralized Portfolio Note */}
          <motion.div 
            variants={editorialFadeUp}
            className="mt-14 p-5 rounded-2xl bg-[#0D1747] border border-[#2252CC]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#D7DDF2]/80"
          >
            <div className="flex items-center gap-3">
              <FolderGit2 className="w-5 h-5 text-[#7AE63E] shrink-0" />
              <span>
                Portafolio en constante actualización para clientes de Quito y Valle de Los Chillos.
              </span>
            </div>
            <span className="text-[#7AE63E] font-bold shrink-0">
              DELAB FREELANCE STUDIO
            </span>
          </motion.div>

        </div>
      </motion.section>

      {/* 3. Anatomía de un Caso de Estudio with Staggered Motion */}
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
              METODOLOGÍA DE DISEÑO // ANATOMÍA
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tighter uppercase">
              CÓMO ABORDAMOS CADA CASO
            </h2>
            <p className="text-sm text-[#D7DDF2]/80 mt-3 font-sans">
              Antes de diseñar o editar una sola pieza, establecemos el objetivo comunicacional y el tono de la marca.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={cardEntrance} className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40">
              <div className="text-xs font-mono text-[#7AE63E] font-bold mb-3">01 // EL RETO</div>
              <h3 className="text-xl font-display font-black text-white mb-3 uppercase">Diagnóstico de Feed</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Analizamos qué errores se cometían: falta de contraste tipográfico, videos sin gancho inicial o exceso de promociones frías.
              </p>
            </motion.div>

            <motion.div variants={cardEntrance} className="p-8 rounded-3xl bg-[#010736] border border-[#9334E5]/40">
              <div className="text-xs font-mono text-[#9334E5] font-bold mb-3">02 // LA SOLUCIÓN</div>
              <h3 className="text-xl font-display font-black text-white mb-3 uppercase">Dirección Creativa</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                Creación de plantillas visuales con personalidad, subtitulado sincronizado y narrativa que habla al cliente local de Quito.
              </p>
            </motion.div>

            <motion.div variants={cardEntrance} className="p-8 rounded-3xl bg-[#010736] border border-[#2252CC]/40">
              <div className="text-xs font-mono text-[#7AE63E] font-bold mb-3">03 // EL RESULTADO</div>
              <h3 className="text-xl font-display font-black text-white mb-3 uppercase">Consistencia & Ahorro</h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                El cliente recibe sus piezas listas con días de anticipación, eliminando el estrés de improvisar qué publicar cada mañana.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 4. Bottom WhatsApp Callout */}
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
            TU MARCA ES LA SIGUIENTE
          </motion.span>
          <motion.h3 variants={editorialFadeUp} className="text-3xl sm:text-4xl font-display font-black text-white uppercase mb-4">
            ¿QUIERES UN CONTENIDO CON ESTE NIVEL?
          </motion.h3>
          <motion.p variants={editorialFadeUp} className="text-sm text-[#D7DDF2]/80 mb-8 font-sans max-w-xl mx-auto">
            Cuéntame sobre tu negocio y desarrollemos una identidad visual y audiovisual sólida para tus redes sociales.
          </motion.p>
          <motion.div variants={editorialFadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-[#010736] bg-[#7AE63E] hover:bg-white transition-colors"
            >
              CONSULTAR POR WHATSAPP (+593 99 266 6909)
            </a>
            <button
              type="button"
              onClick={() => navigate('/contacto')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white border border-[#D7DDF2]/30 hover:border-[#7AE63E] hover:text-[#7AE63E] transition-colors"
            >
              FORMULARIO DE CONTACTO
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onConsult={handleConsultProject}
      />
    </div>
  );
};


