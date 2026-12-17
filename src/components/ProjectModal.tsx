import React, { useEffect } from 'react';
import { PortfolioItem } from '../data/config';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onConsult: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onConsult }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#010736]/90 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1747] border border-[#2252CC]/50 shadow-2xl p-6 sm:p-8 text-[#D7DDF2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-[#010736]/80 text-[#D7DDF2] hover:text-white hover:bg-[#2252CC] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E]"
          aria-label="Cerrar modal"
          autoFocus
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Year Header */}
        <div className="flex items-center gap-3 text-xs font-accent text-[#7AE63E] uppercase tracking-wider mb-2">
          <span>{project.categoryLabel}</span>
          <span className="text-[#D7DDF2]/30" aria-hidden="true">•</span>
          <span>{project.year}</span>
        </div>

        {/* Project Title */}
        <h2 id="modal-project-title" className="text-2xl sm:text-3xl md:text-4xl font-display text-white mb-6 pr-10">
          {project.title}
        </h2>

        {/* Hero Visual */}
        <div className="rounded-xl overflow-hidden border border-[#2252CC]/40 bg-[#010736] mb-8 max-h-[460px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Placeholder notice if present */}
        {project.isPlaceholderNote && (
          <div className="mb-6 p-3 rounded-lg bg-[#010736]/80 border border-[#9334E5]/40 text-xs font-accent text-[#D7DDF2]/80">
            <span className="text-[#7AE63E] font-bold block mb-0.5">Muestra conceptual:</span>
            {project.isPlaceholderNote}
          </div>
        )}

        {/* Detailed Context & Creative Objective */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-[#2252CC]/30">
          <div>
            <h3 className="text-xs font-accent uppercase tracking-wider text-white font-bold mb-2">
              Contexto del Proyecto
            </h3>
            <p className="text-sm text-[#D7DDF2]/90 leading-relaxed font-sans">
              {project.clientContext}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-accent uppercase tracking-wider text-white font-bold mb-2">
              Objetivo Creativo & Solución
            </h3>
            <p className="text-sm text-[#D7DDF2]/90 leading-relaxed font-sans">
              {project.creativeObjective}
            </p>
          </div>
        </div>

        {/* Deliverables Section */}
        <div className="mb-8">
          <h3 className="text-xs font-accent uppercase tracking-wider text-white font-bold mb-3">
            Entregables de la propuesta
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-[#D7DDF2] bg-[#010736]/60 p-3 rounded-lg border border-[#2252CC]/20">
                <CheckCircle2 className="w-4 h-4 text-[#7AE63E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-[#2252CC]/30">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded text-xs font-accent font-medium text-[#D7DDF2] hover:text-white hover:bg-[#010736] transition-colors"
          >
            Volver a Proyectos
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onConsult(project.title);
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-xs font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] hover:bg-[#8ef052] transition-colors"
          >
            <span>Quiero un proyecto similar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
