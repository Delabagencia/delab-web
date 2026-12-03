import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Sparkles, MapPin, Coffee } from 'lucide-react';
import { editorialEase, editorialFadeUp, staggerContainer, cardEntrance } from './AnimatedSection';

export const AboutSection: React.FC = () => {
  return (
    <motion.section
      id="sobre-delab"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={staggerContainer}
      className="py-24 sm:py-32 relative bg-gradient-to-b from-[#010736] via-[#0D1747]/50 to-[#010736] overflow-hidden"
    >
      {/* Background ambient accents */}
      <div 
        className="absolute top-1/4 -right-36 w-96 h-96 rounded-full bg-[#2252CC]/15 blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 left-[-5%] w-80 h-80 rounded-full bg-[#9334E5]/15 blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Grid: Portrait on Left, Story on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Column: Creative Director Portrait & Editorial Elements */}
          <motion.div variants={cardEntrance} className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Photo Frame */}
              <div className="rounded-2xl overflow-hidden border border-[#2252CC]/40 bg-[#0D1747] shadow-2xl relative aspect-[3/4]">
                <img
                  src="/src/assets/images/delab_creative_director_1794444649611.jpg"
                  alt="Dirección creativa detrás de DELAB en Quito, Ecuador"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#010736]/90 via-transparent to-transparent pointer-events-none" />

                {/* Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#010736]/90 backdrop-blur-md border border-[#7AE63E]/40">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src="/logo-delab.png"
                        alt="DELAB Logo"
                        className="h-10 w-auto object-contain"
                      />
                      <div>
                        <div className="text-sm font-display text-white">DELAB</div>
                        <div className="text-[11px] font-accent text-[#7AE63E]">Dirección & Diseño Freelance</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#D7DDF2]/70 font-accent">
                      <MapPin className="w-3.5 h-3.5 text-[#7AE63E]" />
                      <span>Quito, EC</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Geometric Accent Card */}
              <div className="absolute -top-5 -left-5 bg-[#0D1747] border border-[#9334E5]/50 p-3 rounded-xl shadow-lg hidden sm:flex items-center gap-2 text-xs font-accent text-white">
                <Sparkles className="w-4 h-4 text-[#7AE63E]" />
                <span>100% Freelance & Personal</span>
              </div>
            </div>
          </motion.div>

          {/* Text Column: Brand Story and Independent Philosophy */}
          <motion.div variants={editorialFadeUp} className="lg:col-span-7">
            <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-3">
              Sobre DELAB
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white leading-[1.1] tracking-tight mb-8 text-balance">
              DETRÁS DE DELAB HAY UNA IDEA: HACER QUE LAS MARCAS COMUNIQUEN MEJOR.
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-[#D7DDF2]/90 font-normal leading-relaxed">
              <p>
                DELAB nace de la combinación entre creatividad, comunicación y marketing. Es un proyecto independiente enfocado en desarrollar contenido digital que conecta la personalidad de cada marca con las personas a las que quiere llegar.
              </p>
              <p>
                Cada diseño, cada video y cada estrategia parte de una intención: comunicar con claridad, personalidad y coherencia.
              </p>
              <p className="text-white font-medium">
                Porque estar en redes sociales no es suficiente. Lo importante es tener algo que decir y encontrar la mejor manera de hacerlo.
              </p>
            </div>

            {/* Core Freelance Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 pt-8 border-t border-[#2252CC]/30 font-accent">
              <motion.div
                variants={cardEntrance}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: editorialEase } }}
                className="p-4 rounded-xl bg-[#0D1747]/60 border border-[#2252CC]/20 flex items-start gap-3"
              >
                <UserCheck className="w-5 h-5 text-[#7AE63E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">Trato Directo</h4>
                  <p className="text-xs text-[#D7DDF2]/70 leading-normal">
                    Hablas directamente con quien diseña y edita tu contenido. Sin ejecutivos de cuenta ni demoras en la comunicación.
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={cardEntrance}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: editorialEase } }}
                className="p-4 rounded-xl bg-[#0D1747]/60 border border-[#9334E5]/20 flex items-start gap-3"
              >
                <Coffee className="w-5 h-5 text-[#7AE63E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">Criterio Local</h4>
                  <p className="text-xs text-[#D7DDF2]/70 leading-normal">
                    Entendimiento profundo del consumidor, dinámicas y cultura comercial en Quito y el Valle de Los Chillos.
                  </p>
                </div>
              </motion.div>
            </div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
};
