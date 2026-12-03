import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DELAB_CONFIG } from '../data/config';
import { Send, MessageSquare, Instagram, Mail, CheckCircle2, ArrowRight, Copy, Check } from 'lucide-react';
import { editorialEase, editorialFadeUp, staggerContainer, cardEntrance } from './AnimatedSection';

interface ContactSectionProps {
  preselectedPackage?: string;
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedPackage,
  preselectedService
}) => {
  const [formData, setFormData] = useState({
    name: '',
    brandName: '',
    email: '',
    whatsapp: '',
    businessCategory: 'Gastronomía y Cafeterías',
    service: 'Monthly Package',
    package: 'Creator',
    description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);

  // Sync with props when user clicks package or service buttons elsewhere
  useEffect(() => {
    if (preselectedPackage) {
      const packageMap: Record<string, string> = {
        essential: 'Essential',
        creator: 'Creator',
        growth: 'Growth',
        custom: 'Custom'
      };
      setFormData((prev) => ({
        ...prev,
        package: packageMap[preselectedPackage] || prev.package,
        service: 'Monthly Package'
      }));
    }
  }, [preselectedPackage]);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService
      }));
    }
  }, [preselectedService]);

  const copyToClipboard = (text: string, type: 'email' | 'whatsapp') => {
    navigator.clipboard.writeText(text);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Por favor ingresa tu nombre completo.';
    if (!formData.brandName.trim()) errs.brandName = 'Indica el nombre de tu marca o negocio.';
    if (!formData.email.trim()) {
      errs.email = 'El correo electrónico es requerido.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Ingresa un correo electrónico con formato válido.';
    }
    if (!formData.whatsapp.trim()) {
      errs.whatsapp = 'Ingresa tu número de WhatsApp para poder contactarte.';
    }
    if (!formData.description.trim() || formData.description.length < 10) {
      errs.description = 'Cuéntame brevemente qué necesitas para tu marca (mínimo 10 caracteres).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const generateWhatsAppUrl = (customText?: string) => {
    const cleanNumber = DELAB_CONFIG.brand.whatsappNumber.replace(/[^0-9]/g, '');
    const message = customText || `¡Hola DELAB! Mi nombre es ${formData.name || 'un cliente'} de la marca "${formData.brandName || 'mi negocio'}" en Quito/Valle de los Chillos. Me interesa el servicio de ${formData.service} (Paquete: ${formData.package}). Breve resumen: ${formData.description || 'Quiero información para mi marca'}.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  return (
    <motion.section
      id="contacto"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={staggerContainer}
      className="py-24 sm:py-32 relative bg-[#010736] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/3 -left-48 w-96 h-96 rounded-full bg-[#2252CC]/20 blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#9334E5]/20 blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div variants={editorialFadeUp} className="max-w-3xl mb-16">
          <div className="text-xs font-accent uppercase tracking-widest text-[#7AE63E] mb-3 font-bold">
            Hablemos de tu Proyecto
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight mb-4 text-balance">
            CUÉNTAME QUÉ TIENES EN MENTE.
          </h2>
          <p className="text-base sm:text-lg text-[#D7DDF2]/85">
            Cada marca tiene algo diferente que comunicar. Cuéntame sobre tu negocio y encontremos el contenido que necesita.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form / Success State */}
          <motion.div variants={cardEntrance} className="lg:col-span-8 p-6 sm:p-10 rounded-2xl bg-[#0D1747]/90 border border-[#2252CC]/40 backdrop-blur-xl shadow-2xl">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Tu Nombre *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="Ej. Camila Morales"
                      className={`w-full px-4 py-3 rounded-lg bg-[#010736] border text-sm text-white placeholder-[#D7DDF2]/40 focus:outline-none focus:ring-2 focus:ring-[#7AE63E] transition-colors ${
                        errors.name ? 'border-rose-500' : 'border-[#2252CC]/40'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                  </div>

                  {/* Brand Name */}
                  <div>
                    <label htmlFor="brandName" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Nombre de tu Marca o Negocio *
                    </label>
                    <input
                      type="text"
                      id="brandName"
                      value={formData.brandName}
                      onChange={(e) => {
                        setFormData({ ...formData, brandName: e.target.value });
                        if (errors.brandName) setErrors({ ...errors, brandName: '' });
                      }}
                      placeholder="Ej. Café Altura / Estudio Aura"
                      className={`w-full px-4 py-3 rounded-lg bg-[#010736] border text-sm text-white placeholder-[#D7DDF2]/40 focus:outline-none focus:ring-2 focus:ring-[#7AE63E] transition-colors ${
                        errors.brandName ? 'border-rose-500' : 'border-[#2252CC]/40'
                      }`}
                    />
                    {errors.brandName && <p className="text-xs text-rose-400 mt-1">{errors.brandName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="nombre@tuempresa.com"
                      className={`w-full px-4 py-3 rounded-lg bg-[#010736] border text-sm text-white placeholder-[#D7DDF2]/40 focus:outline-none focus:ring-2 focus:ring-[#7AE63E] transition-colors ${
                        errors.email ? 'border-rose-500' : 'border-[#2252CC]/40'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label htmlFor="whatsapp" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Número de WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      value={formData.whatsapp}
                      onChange={(e) => {
                        setFormData({ ...formData, whatsapp: e.target.value });
                        if (errors.whatsapp) setErrors({ ...errors, whatsapp: '' });
                      }}
                      placeholder="Ej. 099 123 4567"
                      className={`w-full px-4 py-3 rounded-lg bg-[#010736] border text-sm text-white placeholder-[#D7DDF2]/40 focus:outline-none focus:ring-2 focus:ring-[#7AE63E] transition-colors ${
                        errors.whatsapp ? 'border-rose-500' : 'border-[#2252CC]/40'
                      }`}
                    />
                    {errors.whatsapp && <p className="text-xs text-rose-400 mt-1">{errors.whatsapp}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Business Category */}
                  <div>
                    <label htmlFor="businessCategory" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Rubro o Categoría
                    </label>
                    <select
                      id="businessCategory"
                      value={formData.businessCategory}
                      onChange={(e) => setFormData({ ...formData, businessCategory: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#010736] border border-[#2252CC]/40 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#7AE63E]"
                    >
                      <option value="Gastronomía y Cafeterías">Gastronomía y Cafeterías</option>
                      <option value="Belleza y Estética">Belleza y Estética</option>
                      <option value="Moda y Accesorios">Moda y Accesorios</option>
                      <option value="Comercio Local">Comercio Local</option>
                      <option value="Profesional Independiente">Profesional Independiente</option>
                      <option value="Marca Personal">Marca Personal</option>
                      <option value="Emprendimiento / Startup">Emprendimiento / Startup</option>
                      <option value="Otro">Otro Rubro</option>
                    </select>
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="service" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Servicio de Interés
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#010736] border border-[#2252CC]/40 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#7AE63E]"
                    >
                      <option value="Content Design">Content Design</option>
                      <option value="Video Content">Video Content</option>
                      <option value="Digital Strategy">Digital Strategy</option>
                      <option value="Monthly Package">Paquete Mensual</option>
                      <option value="Custom Project">Proyecto Personalizado</option>
                    </select>
                  </div>

                  {/* Preferred Package */}
                  <div>
                    <label htmlFor="package" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                      Paquete Preferido
                    </label>
                    <select
                      id="package"
                      value={formData.package}
                      onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#010736] border border-[#2252CC]/40 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#7AE63E]"
                    >
                      <option value="Essential">Essential ($55/mes)</option>
                      <option value="Creator">Creator ($110/mes)</option>
                      <option value="Growth">Growth ($165/mes)</option>
                      <option value="Custom">Personalizado</option>
                      <option value="Not sure yet">Aún no lo sé</option>
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label htmlFor="description" className="block text-xs font-accent font-semibold text-white uppercase tracking-wider mb-2">
                    Cuéntame sobre tu proyecto o necesidad *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => {
                      setFormData({ ...formData, description: e.target.value });
                      if (errors.description) setErrors({ ...errors, description: '' });
                    }}
                    placeholder="¿Qué objetivo tienes? ¿Cuentas con fotografías y videos propios? ¿Para qué fecha quisieras empezar?"
                    className={`w-full px-4 py-3 rounded-lg bg-[#010736] border text-sm text-white placeholder-[#D7DDF2]/40 focus:outline-none focus:ring-2 focus:ring-[#7AE63E] transition-colors ${
                      errors.description ? 'border-rose-500' : 'border-[#2252CC]/40'
                    }`}
                  />
                  {errors.description && <p className="text-xs text-rose-400 mt-1">{errors.description}</p>}
                </div>

                {/* Live Message Preview (UX Transparency) */}
                {formData.description.length > 5 && (
                  <div className="p-3.5 rounded-xl bg-[#010736]/70 border border-[#2252CC]/30 text-xs font-accent">
                    <span className="text-[#7AE63E] font-bold block mb-1">
                      Vista previa de tu mensaje de WhatsApp:
                    </span>
                    <p className="text-[#D7DDF2]/80 italic line-clamp-2">
                      "{`¡Hola DELAB! Mi nombre es ${formData.name || '...'} de la marca "${formData.brandName || '...'}" (${formData.package}): ${formData.description}`}"
                    </p>
                  </div>
                )}

                {/* Submit Action */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs sm:text-sm font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] rounded-md hover:bg-[#8ef052] hover:shadow-[0_0_20px_rgba(122,230,62,0.4)] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
                  >
                    <span>ENVIAR MI CONSULTA</span>
                    <Send className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[#D7DDF2]/70 font-accent">
                    Respuesta directa por diseñador freelance en menos de 24 horas.
                  </span>
                </div>

              </form>
            ) : (
              /* Legitimate submission delivery screen */
              <div className="py-6 text-center sm:text-left space-y-6 animate-in fade-in duration-300">
                <div className="flex items-center gap-3 text-[#7AE63E]">
                  <CheckCircle2 className="w-8 h-8 shrink-0" />
                  <h3 className="text-2xl font-display text-white">
                    ¡Consulta registrada con éxito!
                  </h3>
                </div>

                <p className="text-sm text-[#D7DDF2] leading-relaxed">
                  Gracias, <span className="font-bold text-white">{formData.name}</span>. Tu consulta para la marca <span className="font-bold text-white">{formData.brandName}</span> ({formData.package}) está lista para ser despachada.
                </p>

                <div className="p-4 rounded-xl bg-[#010736] border border-[#2252CC]/40 text-xs font-accent space-y-2 text-left">
                  <div className="text-[#7AE63E] font-bold uppercase tracking-wider">
                    Resumen de tu mensaje:
                  </div>
                  <div className="text-[#D7DDF2]">
                    <strong>Servicio:</strong> {formData.service} | <strong>Paquete:</strong> {formData.package}
                  </div>
                  <div className="text-[#D7DDF2]/80">
                    <strong>Detalle:</strong> {formData.description}
                  </div>
                </div>

                {/* Direct Action Delivery Options */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs font-accent font-bold uppercase tracking-wider text-[#010736] bg-[#7AE63E] hover:bg-[#8ef052] transition-colors shadow-lg shadow-[#7AE63E]/20"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Abrir en WhatsApp ahora</span>
                  </a>

                  <a
                    href={`mailto:${DELAB_CONFIG.brand.email}?subject=Consulta DELAB: ${encodeURIComponent(formData.brandName)}&body=${encodeURIComponent(`Hola DELAB,\n\nMi nombre es ${formData.name} de ${formData.brandName}.\nWhatsApp: ${formData.whatsapp}\nServicio: ${formData.service}\nPaquete: ${formData.package}\n\nDetalle:\n${formData.description}`)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs font-accent font-medium text-white bg-[#010736] border border-[#2252CC] hover:bg-[#2252CC]/20 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Enviar por Correo Electrónico</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-4 py-3 text-xs font-accent text-[#D7DDF2]/60 hover:text-white transition-colors"
                  >
                    Editar datos
                  </button>
                </div>
              </div>
            )}

          </motion.div>

          {/* Right Column: Direct Contact Channels & Location */}
          <motion.div variants={staggerContainer} className="lg:col-span-4 flex flex-col gap-6">
            
            {/* WhatsApp Direct Box */}
            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: editorialEase } }}
              className="p-6 rounded-2xl bg-[#0D1747]/70 border border-[#7AE63E]/40 backdrop-blur-md"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#7AE63E]/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-[#7AE63E]" />
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(DELAB_CONFIG.brand.whatsappNumber, 'whatsapp')}
                  className="flex items-center gap-1 text-[11px] font-accent text-[#D7DDF2]/70 hover:text-white"
                  title="Copiar número"
                >
                  {copiedField === 'whatsapp' ? <Check className="w-3.5 h-3.5 text-[#7AE63E]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedField === 'whatsapp' ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
              <h3 className="text-lg font-display text-white mb-1">WhatsApp Directo</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed mb-4 font-sans">
                ¿Prefieres escribir directamente sin llenar el formulario? Conversemos por WhatsApp para resolver dudas rápidas.
              </p>
              <a
                href={generateWhatsAppUrl("¡Hola DELAB! Me gustaría consultar sobre tus servicios de contenido y paquetes.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-accent font-bold text-[#7AE63E] hover:underline"
              >
                <span>{DELAB_CONFIG.brand.whatsappDisplay}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>

            {/* Instagram Official */}
            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: editorialEase } }}
              className="p-6 rounded-2xl bg-[#0D1747]/70 border border-[#9334E5]/40 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-lg bg-[#9334E5]/20 flex items-center justify-center mb-4">
                <Instagram className="w-5 h-5 text-[#9334E5]" />
              </div>
              <h3 className="text-lg font-display text-white mb-1">Instagram</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed mb-4 font-sans">
                Sigue el contenido, piezas recientes y novedades en nuestra cuenta oficial.
              </p>
              <a
                href={DELAB_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-accent font-bold text-white hover:text-[#7AE63E] transition-colors"
              >
                <span>{DELAB_CONFIG.brand.instagramHandle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>

            {/* Email Official */}
            <motion.div
              variants={cardEntrance}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: editorialEase } }}
              className="p-6 rounded-2xl bg-[#0D1747]/70 border border-[#2252CC]/40 backdrop-blur-md"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#2252CC]/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#2252CC]" />
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(DELAB_CONFIG.brand.email, 'email')}
                  className="flex items-center gap-1 text-[11px] font-accent text-[#D7DDF2]/70 hover:text-white"
                  title="Copiar correo"
                >
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-[#7AE63E]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedField === 'email' ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
              <h3 className="text-lg font-display text-white mb-1">Correo Electrónico</h3>
              <p className="text-xs text-[#D7DDF2]/80 leading-relaxed mb-4 font-sans">
                Para briefs detallados, propuestas y requerimientos específicos de marcas.
              </p>
              <a
                href={`mailto:${DELAB_CONFIG.brand.email}`}
                className="text-xs font-accent font-bold text-[#D7DDF2] hover:text-white hover:underline"
              >
                {DELAB_CONFIG.brand.email}
              </a>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
};
