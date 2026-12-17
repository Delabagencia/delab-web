
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, SearchX } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="min-h-[75vh] flex items-center justify-center relative overflow-hidden bg-[#010736] px-6 py-20">
      <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-[#2252CC]/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-[#9334E5]/10 blur-3xl" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl border border-[#7AE63E]/30 bg-[#7AE63E]/10 flex items-center justify-center">
            <SearchX className="w-8 h-8 text-[#7AE63E]" />
          </div>
        </div>

        <p className="font-mono text-sm tracking-[0.35em] text-[#7AE63E] font-bold mb-4">
          ERROR 404 / DELAB
        </p>

        <h1 className="text-8xl sm:text-9xl font-black font-display text-white tracking-tighter mb-4">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
          Parece que esta página se perdió.
        </h2>

        <p className="text-[#D7DDF2]/70 text-base sm:text-lg leading-relaxed max-w-lg mx-auto mb-10">
          La dirección que buscas no existe o fue modificada.
          Pero todavía podemos ayudarte a encontrar el camino.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#7AE63E] text-[#010736] font-bold text-sm hover:bg-[#8ef052] hover:scale-105 transition-all duration-300"
          >
            <Home className="w-4 h-4" />
            VOLVER AL INICIO
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#D7DDF2]/30 text-[#D7DDF2] font-bold text-sm hover:border-[#7AE63E] hover:text-[#7AE63E] transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            REGRESAR
          </button>
        </div>

        <p className="mt-16 text-xs font-mono tracking-widest text-[#D7DDF2]/40">
          DELAB — IDEAS QUE CONECTAN. CONTENIDO QUE COMUNICA.
        </p>
      </div>
    </section>
  );
};
