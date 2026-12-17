import React, { useState } from 'react';
import { DELAB_CONFIG } from '../data/config';
import { ChevronDown, ShieldCheck, CheckCheck } from 'lucide-react';

export const ContractingConditions: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2]); // Initial open
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const conditions = DELAB_CONFIG.conditions;
  const categories = ['Todas', 'Precios & Pagos', 'Material & Grabación', 'Alcance & Revisiones', 'Límites del Servicio'];

  const filteredConditions = selectedCategory === 'Todas'
    ? conditions
    : conditions.filter((c) => c.category === selectedCategory);

  const toggleIndex = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  const handleExpandAll = () => {
    if (openIndices.length === conditions.length) {
      setOpenIndices([]);
    } else {
      setOpenIndices(conditions.map((_, i) => i));
    }
  };

  return (
    <section className="py-20 sm:py-28 relative bg-[#010736] border-t border-[#2252CC]/20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-3 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Condiciones de Contratación</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight mb-4">
            ANTES DE EMPEZAR
          </h2>
          <p className="text-sm sm:text-base text-[#D7DDF2]/80 max-w-xl mx-auto font-sans">
            La claridad y la transparencia hacen que los proyectos fluyan sin fricción. Aquí tienes los puntos clave del acuerdo de trabajo.
          </p>
        </div>

        {/* Category Filter Pills & Expand All Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-accent font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#2252CC] text-white border border-[#7AE63E]'
                    : 'bg-[#0D1747]/80 text-[#D7DDF2]/70 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExpandAll}
            className="text-xs font-accent text-[#7AE63E] hover:underline whitespace-nowrap"
          >
            {openIndices.length === conditions.length ? 'Colapsar todas' : 'Expandir todas'}
          </button>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredConditions.map((item, index) => {
            const originalIndex = conditions.indexOf(item);
            const isOpen = openIndices.includes(originalIndex);
            return (
              <div
                key={originalIndex}
                className="rounded-xl bg-[#0D1747]/70 border border-[#2252CC]/30 overflow-hidden transition-all duration-200 hover:border-[#2252CC]"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(originalIndex)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 text-sm font-accent font-semibold text-white hover:text-[#7AE63E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E]"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs text-[#7AE63E] font-mono">0{originalIndex + 1}.</span>
                    <span>{item.title}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#D7DDF2]/50 font-normal hidden sm:inline-block">
                      {item.category}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7AE63E] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#D7DDF2]/85 leading-relaxed font-sans border-t border-[#010736]/40 animate-in fade-in duration-150">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Trust banner */}
        <div className="mt-8 p-4 rounded-xl bg-[#0D1747]/50 border border-[#2252CC]/25 flex items-center gap-3 text-xs text-[#D7DDF2]/80 font-accent">
          <CheckCheck className="w-4 h-4 text-[#7AE63E] shrink-0" />
          <span>
            Cada entrega incluye una ronda de ajustes acordada antes de publicar. La administración de redes, respuestas a mensajes y pauta se contratan por separado.
          </span>
        </div>

      </div>
    </section>
  );
};
