import React from 'react';
import { Compass, Lightbulb, Target } from 'lucide-react';

export const BrandStatement: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#010736] via-[#0D1747]/70 to-[#010736]">
      {/* Background Graphic Accents */}
      <div 
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#2252CC]/15 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bold Oversized Editorial Statement */}
          <div className="lg:col-span-8">
            <div className="inline-block text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-4">
              Manifiesto de Marca
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-white leading-[1.08] tracking-tight mb-8 text-balance">
              NO SE TRATA SOLO DE PUBLICAR.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2252CC] via-[#9334E5] to-[#7AE63E]">
                SE TRATA DE COMUNICAR.
              </span>
            </h2>

            <p className="text-lg sm:text-xl text-[#D7DDF2] leading-relaxed max-w-2xl font-normal">
              Una buena presencia digital necesita intención, coherencia y creatividad. En DELAB transformamos ideas en contenido que representa la personalidad de cada marca.
            </p>
          </div>

          {/* Right Column: Editorial Pillars composition */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            <div className="p-6 rounded-2xl bg-[#010736]/80 border border-[#2252CC]/40 backdrop-blur-md hover:border-[#7AE63E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#2252CC]/25 flex items-center justify-center mb-4">
                <Compass className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-lg font-display text-white mb-1.5">Intención</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                Cada pieza tiene una razón de ser: captar atención, resolver dudas, mostrar beneficios o provocar una acción concreta.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#010736]/80 border border-[#9334E5]/40 backdrop-blur-md hover:border-[#7AE63E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#9334E5]/25 flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-lg font-display text-white mb-1.5">Coherencia</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                La identidad visual y el tono de voz se mantienen sólidos para que tu audiencia te reconozca al instante.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#010736]/80 border border-[#2252CC]/40 backdrop-blur-md hover:border-[#7AE63E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#2252CC]/25 flex items-center justify-center mb-4">
                <Lightbulb className="w-5 h-5 text-[#7AE63E]" />
              </div>
              <h3 className="text-lg font-display text-white mb-1.5">Creatividad</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                Evitamos fórmulas repetitivas para generar piezas que sorprendan, conecten y den ganas de compartir.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
