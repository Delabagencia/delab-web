import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DELAB_CONFIG, PackageItem } from '../data/config';
import { Check, ArrowRight, Sparkles, HelpCircle, Table, CheckCircle2, X } from 'lucide-react';
import { editorialEase, editorialFadeUp, staggerContainer, cardEntrance } from './AnimatedSection';

interface PackagesSectionProps {
  onSelectPackage: (packageId: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  const [showComparison, setShowComparison] = useState<boolean>(false);
  const [quizAnswer, setQuizAnswer] = useState<'photos-only' | 'have-video' | 'full-growth' | null>(null);

  const packages = DELAB_CONFIG.packages;
  const standardPackages = packages.filter((p) => p.id !== 'custom');
  const customPackage = packages.find((p) => p.id === 'custom');

  const getRecommendedPackageId = () => {
    if (quizAnswer === 'photos-only') return 'essential';
    if (quizAnswer === 'have-video') return 'creator';
    if (quizAnswer === 'full-growth') return 'growth';
    return null;
  };

  const recommendedId = getRecommendedPackageId();

  return (
    <motion.section
      id="paquetes"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.08 }}
      variants={staggerContainer}
      className="py-24 sm:py-32 relative bg-[#010736] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2252CC]/15 rounded-full blur-[160px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div variants={editorialFadeUp} className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-3 font-bold">
            Tarifas Mensuales Transparentes
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight mb-4 text-balance">
            CONTENIDO PARA CADA ETAPA DE TU MARCA.
          </h2>
          <p className="text-base sm:text-lg text-[#D7DDF2]/85">
            Elige el paquete que mejor se adapte a tus necesidades y mantén tus redes sociales activas con contenido creativo.
          </p>
          <div className="mt-3 text-xs font-accent text-[#D7DDF2]/60">
            Precios en dólares americanos (USD) • Sin contratos de permanencia forzosa
          </div>
        </motion.div>

        {/* Quick Plan Recommender (UX Helper) */}
        <motion.div variants={editorialFadeUp} className="max-w-2xl mx-auto mb-14 p-4 sm:p-5 rounded-2xl bg-[#0D1747]/80 border border-[#2252CC]/40 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-accent uppercase tracking-wider text-white font-bold mb-3">
            <HelpCircle className="w-4 h-4 text-[#7AE63E]" />
            <span>¿Cuál plan se adapta mejor a tu marca? Haz clic en tu situación:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setQuizAnswer('photos-only')}
              className={`p-3 rounded-xl text-xs font-accent text-left transition-all ${
                quizAnswer === 'photos-only'
                  ? 'bg-[#2252CC] text-white border border-[#7AE63E]'
                  : 'bg-[#010736] text-[#D7DDF2]/80 hover:text-white border border-[#2252CC]/30'
              }`}
            >
              <span className="block font-bold text-white mb-0.5">Solo Fotos</span>
              <span className="text-[11px] text-[#D7DDF2]/70 block">Busco presencia gráfica constante</span>
            </button>

            <button
              type="button"
              onClick={() => setQuizAnswer('have-video')}
              className={`p-3 rounded-xl text-xs font-accent text-left transition-all ${
                quizAnswer === 'have-video'
                  ? 'bg-[#2252CC] text-white border border-[#7AE63E]'
                  : 'bg-[#010736] text-[#D7DDF2]/80 hover:text-white border border-[#2252CC]/30'
              }`}
            >
              <span className="block font-bold text-white mb-0.5">Diseño + Reels</span>
              <span className="text-[11px] text-[#D7DDF2]/70 block">Tengo videos para editar y retener</span>
            </button>

            <button
              type="button"
              onClick={() => setQuizAnswer('full-growth')}
              className={`p-3 rounded-xl text-xs font-accent text-left transition-all ${
                quizAnswer === 'full-growth'
                  ? 'bg-[#2252CC] text-white border border-[#7AE63E]'
                  : 'bg-[#010736] text-[#D7DDF2]/80 hover:text-white border border-[#2252CC]/30'
              }`}
            >
              <span className="block font-bold text-white mb-0.5">Estrategia Completa</span>
              <span className="text-[11px] text-[#D7DDF2]/70 block">Quiero calendario mensual y volumen</span>
            </button>
          </div>
          {recommendedId && (
            <div className="mt-3 pt-3 border-t border-[#2252CC]/30 flex items-center justify-between text-xs font-accent text-[#7AE63E]">
              <span>
                Plan recomendado para ti: <strong>{recommendedId.toUpperCase()}</strong>
              </span>
              <button
                type="button"
                onClick={() => setQuizAnswer(null)}
                className="text-[11px] text-[#D7DDF2]/60 hover:text-white"
              >
                Limpiar selección
              </button>
            </div>
          )}
        </motion.div>

        {/* 3 Prominent Main Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
          {standardPackages.map((pkg: PackageItem) => {
            const isEssential = pkg.id === 'essential';
            const isCreator = pkg.id === 'creator';
            const isGrowth = pkg.id === 'growth';
            const isRecommended = recommendedId === pkg.id;

            return (
              <motion.div
                key={pkg.id}
                variants={cardEntrance}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: editorialEase } }}
                className={`relative rounded-3xl flex flex-col justify-between p-7 sm:p-8 transition-all duration-300 ${
                  isRecommended
                    ? 'ring-4 ring-[#7AE63E] bg-[#0D1747] shadow-[0_0_40px_rgba(122,230,62,0.3)] md:-translate-y-3'
                    : isCreator
                    ? 'bg-[#0D1747] border-2 border-[#7AE63E] shadow-2xl shadow-[#7AE63E]/15 md:-translate-y-2'
                    : isGrowth
                    ? 'bg-[#0D1747]/90 border-2 border-[#9334E5] hover:border-[#7AE63E]'
                    : 'bg-[#0D1747]/90 border-2 border-[#2252CC] hover:border-[#7AE63E]'
                }`}
              >
                {/* Visual Block Identity Header Badge */}
                <div className="mb-4 flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-accent font-black uppercase tracking-wider ${
                    isCreator 
                      ? 'bg-[#7AE63E] text-[#010736]' 
                      : isGrowth 
                      ? 'bg-[#9334E5] text-white' 
                      : 'bg-[#2252CC] text-white'
                  }`}>
                    {isCreator ? 'Bloque Verde • Dinámico' : isGrowth ? 'Bloque Morado • Completo' : 'Bloque Azul • Esencial'}
                  </span>
                  <span className="text-[11px] font-mono text-[#D7DDF2]/60 uppercase">USD / Mes</span>
                </div>

                <div>
                  {/* Package Name */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-display text-white">{pkg.name}</h3>
                    <span className="text-[11px] font-accent uppercase text-[#D7DDF2]/60">Mensual</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-4xl sm:text-5xl font-display font-black text-white">
                      {pkg.price}
                    </span>
                    <span className="text-xs font-accent text-[#7AE63E] font-semibold">
                      {pkg.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#D7DDF2]/85 leading-relaxed min-h-[36px] mb-3">
                    {pkg.description}
                  </p>

                  <div className="text-[11px] font-accent text-[#7AE63E] mb-6 pb-4 border-b border-[#2252CC]/25">
                    <strong>Ideal para:</strong> {pkg.idealFor}
                  </div>

                  {/* Deliverables List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-[11px] font-accent uppercase tracking-wider text-white/90 font-bold">
                      Qué incluye:
                    </div>
                    {pkg.includes.map((inc, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#D7DDF2]">
                        <div className="w-4 h-4 rounded-full bg-[#7AE63E]/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#7AE63E]" />
                        </div>
                        <span className="leading-snug">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`w-full py-3.5 px-4 rounded-lg text-xs font-accent font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isCreator || isRecommended
                      ? 'bg-[#7AE63E] text-[#010736] hover:bg-[#8ef052] shadow-lg shadow-[#7AE63E]/20'
                      : 'bg-[#2252CC] text-white hover:bg-[#1b43aa] border border-[#2252CC]'
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Separate Custom Package Banner */}
        {customPackage && (
          <motion.div
            variants={cardEntrance}
            className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#0D1747] via-[#010736] to-[#0D1747] border border-[#9334E5]/40 flex flex-col lg:flex-row items-center justify-between gap-6 mb-12"
          >
            <div className="max-w-2xl text-center lg:text-left">
              <div className="text-xs font-accent text-[#7AE63E] uppercase tracking-wider font-bold mb-1">
                ¿Necesitas algo a tu medida?
              </div>
              <h3 className="text-2xl font-display text-white mb-2">
                PAQUETE PERSONALIZADO
              </h3>
              <p className="text-xs sm:text-sm text-[#D7DDF2]/80 leading-relaxed font-sans">
                {customPackage.description} Adaptamos el volumen de reels, artes estáticos, guiones o lanzamientos a la medida de tus objetivos.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('custom')}
              className="px-6 py-3.5 rounded-lg text-xs font-accent font-bold uppercase tracking-wider text-white bg-[#9334E5] hover:bg-[#8129cc] transition-all flex items-center gap-2 shrink-0 shadow-lg shadow-[#9334E5]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E]"
            >
              <span>{customPackage.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* Plan Comparison Table Toggle (Enhanced UX) */}
        <motion.div variants={editorialFadeUp} className="text-center">
          <button
            type="button"
            onClick={() => setShowComparison(!showComparison)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D1747] border border-[#2252CC]/40 text-xs font-accent text-[#D7DDF2] hover:text-white hover:border-[#7AE63E] transition-all"
          >
            <Table className="w-4 h-4 text-[#7AE63E]" />
            <span>{showComparison ? 'Ocultar comparativa detallada' : 'Ver tabla comparativa lado a lado'}</span>
          </button>
        </motion.div>

        {/* Expandable Comparison Matrix */}
        <AnimatePresence>
          {showComparison && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.4, ease: editorialEase }}
              className="mt-8 rounded-2xl bg-[#0D1747]/90 border border-[#2252CC]/40 p-6 overflow-x-auto"
            >
              <table className="w-full text-left border-collapse text-xs font-accent">
                <thead>
                  <tr className="border-b border-[#2252CC]/30 text-white">
                    <th className="py-3 px-4 font-display text-sm">Entregable</th>
                    <th className="py-3 px-4 font-display text-sm text-[#D7DDF2]">Essential ($55)</th>
                    <th className="py-3 px-4 font-display text-sm text-[#7AE63E]">Creator ($110)</th>
                    <th className="py-3 px-4 font-display text-sm text-[#9334E5]">Growth ($165)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2252CC]/20 text-[#D7DDF2]/90">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-white">Diseños Estáticos</td>
                    <td className="py-3 px-4">8 diseños</td>
                    <td className="py-3 px-4 text-[#7AE63E] font-bold">8 diseños</td>
                    <td className="py-3 px-4 text-white font-bold">12 diseños</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-white">Reels Editados</td>
                    <td className="py-3 px-4 text-white/40">No incluido</td>
                    <td className="py-3 px-4 text-[#7AE63E] font-bold">4 Reels dinámicos</td>
                    <td className="py-3 px-4 text-white font-bold">6 Reels dinámicos</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-white">Subtítulos & Kinetic Typography</td>
                    <td className="py-3 px-4 text-white/40">No aplica</td>
                    <td className="py-3 px-4 text-[#7AE63E]"><CheckCircle2 className="w-4 h-4" /></td>
                    <td className="py-3 px-4 text-white"><CheckCircle2 className="w-4 h-4" /></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-white">Calendario Mensual & Pilares</td>
                    <td className="py-3 px-4 text-white/40">No incluido</td>
                    <td className="py-3 px-4 text-white/40">No incluido</td>
                    <td className="py-3 px-4 text-white"><CheckCircle2 className="w-4 h-4" /></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-white">Ronda de Revisión</td>
                    <td className="py-3 px-4">1 ronda</td>
                    <td className="py-3 px-4">1 ronda</td>
                    <td className="py-3 px-4">1 ronda</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-white">Edición de tu material (smartphone/cámara)</td>
                    <td className="py-3 px-4 text-white/40">Solo gráfica</td>
                    <td className="py-3 px-4 text-[#7AE63E]"><CheckCircle2 className="w-4 h-4" /></td>
                    <td className="py-3 px-4 text-white"><CheckCircle2 className="w-4 h-4" /></td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.section>
  );
};
