import React, { useState } from 'react';
import { DELAB_CONFIG } from '../data/config';
import { Check, Video, PenTool, TrendingUp, Info, ArrowRight, Clock, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeTab, setActiveTab] = useState<string>('content-design');

  const services = DELAB_CONFIG.services;
  const currentService = services.find((s) => s.id === activeTab) || services[0];
  const workflow = DELAB_CONFIG.workflow;

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'content-design':
        return <PenTool className="w-5 h-5 text-[#7AE63E]" />;
      case 'video-content':
        return <Video className="w-5 h-5 text-[#7AE63E]" />;
      case 'digital-strategy':
        return <TrendingUp className="w-5 h-5 text-[#7AE63E]" />;
      default:
        return <PenTool className="w-5 h-5 text-[#7AE63E]" />;
    }
  };

  return (
    <section id="servicios" className="py-24 sm:py-32 relative bg-[#010736] overflow-hidden">
      {/* Background visual accents */}
      <div 
        className="absolute top-1/2 -right-48 w-96 h-96 rounded-full bg-[#9334E5]/15 blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-[#2252CC]/15 blur-[100px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Servicios Especializados</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight text-balance">
            LO QUE TU MARCA NECESITA PARA DECIR MÁS.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D7DDF2]/80 font-sans">
            Soluciones visuales y estratégicas diseñadas para negocios que buscan coherencia gráfica, dinamismo en video y mensajes con intención.
          </p>
        </div>

        {/* Interactive Segmented Selector Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-3 p-1.5 bg-[#0D1747]/90 rounded-xl border border-[#2252CC]/30 mb-12 max-w-2xl">
          {services.map((service) => {
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveTab(service.id)}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2.5 px-4 py-3 rounded-lg text-xs sm:text-sm font-accent font-semibold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE63E] ${
                  isActive
                    ? 'bg-[#2252CC] text-white shadow-lg shadow-[#2252CC]/30 border border-[#7AE63E]/40'
                    : 'text-[#D7DDF2]/70 hover:text-white hover:bg-[#010736]/60'
                }`}
              >
                <span>{service.number}.</span>
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Service Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Service Details & Deliverables */}
          <div className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 rounded-2xl bg-[#0D1747]/75 border border-[#2252CC]/40 backdrop-blur-xl">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-lg bg-[#2252CC]/30 border border-[#2252CC] flex items-center justify-center">
                  {getServiceIcon(currentService.id)}
                </span>
                <span className="text-xs font-accent text-[#7AE63E] uppercase tracking-wider font-bold">
                  {currentService.subtitle}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display text-white mb-4">
                {currentService.title}
              </h3>

              <p className="text-base text-[#D7DDF2] leading-relaxed mb-8">
                {currentService.description}
              </p>

              {/* Deliverables List */}
              <div className="space-y-3.5 mb-8">
                <div className="text-xs font-accent uppercase tracking-wider text-white/90 font-bold mb-2">
                  Entregables y formatos incluidos:
                </div>
                {currentService.deliverables.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 text-xs sm:text-sm text-[#D7DDF2]">
                    <div className="w-5 h-5 rounded-full bg-[#7AE63E]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#7AE63E]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Remote Production Notice for Video */}
              {currentService.remoteNotice && (
                <div className="p-4 rounded-xl bg-[#010736]/90 border border-[#9334E5]/50 flex items-start gap-3.5 mb-8">
                  <Info className="w-5 h-5 text-[#7AE63E] shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed text-[#D7DDF2]/90">
                    <span className="font-bold text-white block mb-0.5 font-accent">
                      Modalidad de trabajo ágil y remota:
                    </span>
                    {currentService.remoteNotice}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-[#2252CC]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs font-accent text-[#D7DDF2]/60">
                {currentService.tagline}
              </span>
              <button
                type="button"
                onClick={() => onSelectService(currentService.title)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] rounded-md hover:bg-[#8ef052] transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Cotizar este servicio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Mockup Art Direction for the Service */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {activeTab === 'content-design' && (
              <div className="rounded-2xl p-6 bg-[#0D1747]/90 border border-[#9334E5]/40 shadow-xl relative overflow-hidden">
                <div className="text-xs font-accent text-[#7AE63E] uppercase tracking-wider mb-3 font-bold">
                  Diseño de Piezas de Alto Impacto
                </div>
                <div className="rounded-xl overflow-hidden border border-[#2252CC]/50 mb-4 aspect-[4/3]">
                  <img
                    src="/src/assets/images/delab_cafe_culinary_1794444649045.jpg"
                    alt="Mockup de diseño de contenido gastronómico por DELAB"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-2 text-xs text-[#D7DDF2]/80 font-accent">
                  <div className="flex justify-between py-1 border-b border-[#2252CC]/20">
                    <span>Formatos de entrega</span>
                    <span className="text-white font-semibold">Feed 1:1, 4:5 + Stories 9:16</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#2252CC]/20">
                    <span>Estilo visual</span>
                    <span className="text-white font-semibold">Editorial, limpio, tipográfico</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Exportación</span>
                    <span className="text-[#7AE63E] font-semibold">Archivos JPG / PNG de alta nitidez</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'video-content' && (
              <div className="rounded-2xl p-6 bg-[#0D1747]/90 border border-[#2252CC]/40 shadow-xl relative overflow-hidden">
                <div className="text-xs font-accent text-[#7AE63E] uppercase tracking-wider mb-3 font-bold">
                  Edición Vertical Especializada en Retención
                </div>
                <div className="rounded-xl overflow-hidden border border-[#9334E5]/50 mb-4 aspect-[4/3] relative">
                  <img
                    src="/src/assets/images/delab_editorial_streetwear_1794444649396.jpg"
                    alt="Edición vertical de Reels y TikTok por DELAB"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#7AE63E] flex items-center justify-center text-[#010736] shadow-xl">
                      <Video className="w-7 h-7" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-xs text-[#D7DDF2]/80 font-accent">
                  <div className="flex justify-between py-1 border-b border-[#2252CC]/20">
                    <span>Ritmo de edición</span>
                    <span className="text-white font-semibold">Ganchos en los primeros 3s</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#2252CC]/20">
                    <span>Tipografía cinética</span>
                    <span className="text-white font-semibold">Subtítulos sincronizados</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Material base</span>
                    <span className="text-[#7AE63E] font-semibold">Tus fotos & videos de smartphone</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'digital-strategy' && (
              <div className="rounded-2xl p-6 bg-[#0D1747]/90 border border-[#9334E5]/40 shadow-xl relative overflow-hidden">
                <div className="text-xs font-accent text-[#7AE63E] uppercase tracking-wider mb-3 font-bold">
                  Organización & Calendario de Contenido
                </div>
                <div className="rounded-xl overflow-hidden border border-[#2252CC]/50 mb-4 aspect-[4/3] bg-[#010736] p-4 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-display text-white mb-2">4 Pilares de Contenido Estratégico</div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-accent">
                      <div className="p-2 rounded bg-[#0D1747] border border-[#2252CC]/40 text-[#D7DDF2]">
                        <span className="text-[#7AE63E] font-bold block">01. Conexión</span>
                        Historia y valores de marca
                      </div>
                      <div className="p-2 rounded bg-[#0D1747] border border-[#9334E5]/40 text-[#D7DDF2]">
                        <span className="text-[#7AE63E] font-bold block">02. Valor</span>
                        Consejos y resolución de dudas
                      </div>
                      <div className="p-2 rounded bg-[#0D1747] border border-[#9334E5]/40 text-[#D7DDF2]">
                        <span className="text-[#7AE63E] font-bold block">03. Demostración</span>
                        Producto y experiencia real
                      </div>
                      <div className="p-2 rounded bg-[#0D1747] border border-[#2252CC]/40 text-[#D7DDF2]">
                        <span className="text-[#7AE63E] font-bold block">04. Acción</span>
                        Llamados a WhatsApp o compra
                      </div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#0D1747] text-[11px] text-[#D7DDF2]/70 font-accent">
                    Evita la improvisación: publicaciones planificadas y sincronizadas.
                  </div>
                </div>
                <div className="space-y-2 text-xs text-[#D7DDF2]/80 font-accent">
                  <div className="flex justify-between py-1 border-b border-[#2252CC]/20">
                    <span>Planificación</span>
                    <span className="text-white font-semibold">Calendario mensual 30 días</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#2252CC]/20">
                    <span>Enfoque local</span>
                    <span className="text-white font-semibold">Quito & Valle de Los Chillos</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Propósito</span>
                    <span className="text-[#7AE63E] font-semibold">Claridad y consistencia comercial</span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* WORKFLOW SECTION: Cómo trabajamos juntos (UX Transparency) */}
        <div className="pt-12 border-t border-[#2252CC]/30">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-2 font-bold">
              Proceso Transparente
            </div>
            <h3 className="text-2xl sm:text-3xl font-display text-white">
              CÓMO TRABAJAMOS JUNTOS
            </h3>
            <p className="text-xs sm:text-sm text-[#D7DDF2]/80 mt-2 font-sans">
              Un flujo de trabajo simple, ordenado y sin fricción de inicio a fin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflow.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-[#0D1747]/60 border border-[#2252CC]/30 hover:border-[#7AE63E]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-display font-black text-[#7AE63E]">
                      {item.step}
                    </span>
                    <div className="flex items-center gap-1.5 text-[10px] font-accent text-[#D7DDF2]/60">
                      <Clock className="w-3 h-3 text-[#2252CC]" />
                      <span>{item.timeframe}</span>
                    </div>
                  </div>

                  <h4 className="text-base font-display text-white mb-2">
                    {item.title}
                  </h4>

                  <p className="text-xs text-[#D7DDF2]/80 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
