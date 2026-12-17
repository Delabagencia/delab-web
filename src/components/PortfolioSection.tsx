import React, { useState } from 'react';
import { DELAB_CONFIG, PortfolioItem } from '../data/config';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';

interface PortfolioSectionProps {
  onConsultProject: (title: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onConsultProject }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL PROJECTS');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);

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

  return (
    <section id="proyectos" className="py-24 sm:py-32 relative bg-[#010736] overflow-hidden">
      {/* Background gradients */}
      <div 
        className="absolute top-1/3 -left-40 w-96 h-96 rounded-full bg-[#2252CC]/15 blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#9334E5]/15 blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-3">
              Portafolio Creativo
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight">
              CREATIVIDAD QUE SE VE.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#D7DDF2]/80 max-w-md font-sans">
            Muestras de diseño editorial, composiciones para redes sociales y piezas dinámicas pensadas para conectar.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-accent font-semibold whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E] ${
                  isActive
                    ? 'bg-[#2252CC] text-white border border-[#7AE63E]/40 shadow-sm'
                    : 'text-[#D7DDF2]/70 hover:text-white hover:bg-[#0D1747]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => {
            const isFeatured = index === 0;
            return (
              <div
                key={project.id}
                onClick={() => setActiveProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Ver detalles del proyecto: ${project.title}`}
                className={`group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E] rounded-2xl bg-[#0D1747]/80 border border-[#2252CC]/30 hover:border-[#7AE63E]/60 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#010736]/70 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Visual Preview Container */}
                <div className="relative rounded-xl overflow-hidden bg-[#010736] mb-5 aspect-[16/10] sm:aspect-[16/9]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010736]/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  
                  {/* Category Chip Inside Image */}
                  <div className="absolute top-3 left-3 bg-[#010736]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-accent text-white border border-[#2252CC]/40">
                    {project.categoryLabel}
                  </div>

                  {/* Hover icon */}
                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#7AE63E] text-[#010736] flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Metadata & Title */}
                <div>
                  <div className="flex items-center justify-between text-xs font-accent text-[#D7DDF2]/60 mb-2">
                    <span className="text-[#7AE63E] font-medium">{project.niche}</span>
                    <span className="text-[#D7DDF2]/50 text-[11px] uppercase tracking-wider font-mono">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display text-white group-hover:text-[#7AE63E] transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#D7DDF2]/80 line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparent Note on Real Projects */}
        <div className="mt-12 p-4 rounded-xl bg-[#0D1747]/60 border border-[#2252CC]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-accent text-[#D7DDF2]/80">
          <div className="flex items-center gap-3">
            <FolderGit2 className="w-5 h-5 text-[#7AE63E] shrink-0" />
            <span>
              Las imágenes y casos visibles son muestras conceptuales para mostrar dirección creativa. No representan clientes contratados ni resultados comerciales.
            </span>
          </div>
          <span className="text-[#7AE63E] font-semibold shrink-0">
            MUESTRAS CONCEPTUALES
          </span>
        </div>

      </div>

      {/* Detail Project Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onConsult={onConsultProject}
      />
    </section>
  );
};
