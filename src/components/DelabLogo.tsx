import React from 'react';

interface DelabLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'hero-xl';
  showSubtitle?: boolean;
  variant?: 'full' | 'inline';
}

/**
 * DELAB Official Logo Component
 * Renderiza el logotipo oficial con letras blancas y borde verde sobre fondo transparente.
 */
export const DelabLogo: React.FC<DelabLogoProps> = ({ 
  className = '', 
  size = 'md',
  showSubtitle = false,
  variant = 'full'
}) => {
  const sizeClasses = {
    sm: 'h-9 w-auto',
    md: 'h-12 w-auto',
    lg: 'h-20 sm:h-24 w-auto',
    hero: 'h-28 sm:h-36 md:h-44 w-auto',
    'hero-xl': 'h-36 sm:h-48 md:h-56 lg:h-64 w-auto'
  };

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="inline-flex items-center gap-2 group">
        <img
          src="/logo-delab.png"
          alt="DELAB - Logotipo Oficial"
          className={`${sizeClasses[size]} object-contain drop-shadow-[0_8px_30px_rgba(122,230,62,0.4)] transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_12px_40px_rgba(122,230,62,0.6)]`}
          loading="eager"
        />
        {variant === 'inline' && (
          <span className="font-display font-black text-white text-xl sm:text-2xl tracking-tighter">
            DELAB
          </span>
        )}
      </div>
      {showSubtitle && (
        <span className="text-[11px] sm:text-xs font-accent tracking-widest uppercase text-[#7AE63E] font-bold mt-2">
          Ideas que conectan • Contenido que comunica
        </span>
      )}
    </div>
  );
};

