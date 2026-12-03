import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCtaProps {
  onContactClick: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onContactClick }) => {
  return (
    <section className="py-20 sm:py-28 relative bg-gradient-to-r from-[#0D1747] via-[#010736] to-[#0D1747] border-y border-[#2252CC]/30 overflow-hidden">
      {/* Background radial lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#9334E5]/20 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Comencemos hoy</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-white tracking-tight mb-6 text-balance">
          ¿LE DAMOS OTRA PERSPECTIVA A TU MARCA?
        </h2>

        <p className="text-base sm:text-lg text-[#D7DDF2]/90 max-w-xl mx-auto mb-8 font-sans">
          Cuéntame qué necesitas y encontremos la mejor forma de comunicarlo.
        </p>

        <button
          type="button"
          onClick={onContactClick}
          className="inline-flex items-center gap-3 px-8 py-4 text-sm font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] rounded-md hover:bg-[#8ef052] hover:shadow-[0_0_30px_rgba(122,230,62,0.4)] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>HABLEMOS DE TU PROYECTO</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </section>
  );
};
