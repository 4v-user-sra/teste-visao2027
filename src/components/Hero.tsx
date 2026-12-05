import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { presentationMeta } from '../data';
import { RecantoLogo } from './BrandLogos';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const shapeSlowY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const shapeReverseY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const scrollToProfile = () => {
    document.getElementById('ficha')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-brand-black text-brand-ivory overflow-hidden flex flex-col justify-between px-6 py-10 md:px-14 md:py-12 border-b border-brand-gold/20"
    >
      {/* Subtle scroll-parallax geometric collage shapes */}
      <motion.div
        style={{ y: shapeSlowY }}
        className="absolute -top-24 -right-24 w-[420px] h-[420px] md:w-[620px] md:h-[620px] bg-brand-gold/12 rounded-bl-[180px] border-l border-b border-brand-gold/20 pointer-events-none"
      />
      <motion.div
        style={{ y: shapeReverseY }}
        className="absolute bottom-[-120px] -left-24 w-[340px] h-[340px] md:w-[500px] md:h-[500px] bg-v4-red/12 rounded-tr-[160px] border-t border-r border-v4-red/25 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,178,59,0.08),transparent_55%)] pointer-events-none" />

      {/* Top Bar: Client Logo */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-6xl mx-auto w-full relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-brand-gold/15"
      >
        <RecantoLogo />
      </motion.header>

      {/* Main Title Centerpiece */}
      <div className="max-w-6xl mx-auto w-full relative z-10 my-auto py-16 md:py-24">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="text-xs md:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold mb-6"
        >
          {presentationMeta.clientTagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-heading font-bold tracking-tight leading-[1.02] text-brand-ivory max-w-5xl text-balance"
        >
          Retrospectiva{' '}
          <span className="text-brand-gold">2026</span>
          <span className="block sm:inline text-v4-red font-normal sm:mx-3">&amp;</span>
          Planejamento{' '}
          <span className="text-brand-gold-light">2027</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
          className="mt-8 text-xl sm:text-2xl md:text-3xl font-heading font-normal text-brand-ivory/85 max-w-3xl leading-snug"
        >
          {presentationMeta.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: 'easeOut' }}
          className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6"
        >
          <button
            onClick={scrollToProfile}
            className="inline-flex items-center justify-center gap-3 bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold px-7 py-4 rounded-[10px] text-sm uppercase tracking-wider transition-colors cursor-pointer"
          >
            Iniciar Apresentação
            <ArrowDown className="w-4 h-4" />
          </button>

          <span className="text-xs md:text-sm text-brand-ivory/60 font-medium">
            {presentationMeta.address}
          </span>
        </motion.div>
      </div>

      {/* Bottom Minimal Navigation Strip */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.42, ease: 'easeOut' }}
        aria-label="Navegação da apresentação"
        className="max-w-6xl mx-auto w-full relative z-10 pt-6 border-t border-brand-gold/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-widest text-brand-ivory/60"
      >
        <a href="#ficha" className="hover:text-brand-gold transition-colors">01. Ficha</a>
        <span className="text-brand-gold/30">·</span>
        <a href="#timeline" className="hover:text-brand-gold transition-colors">02. Timeline 2026</a>
        <span className="text-brand-gold/30">·</span>
        <a href="#resultados" className="hover:text-brand-gold transition-colors">03. Resultados</a>
        <span className="text-brand-gold/30">·</span>
        <a href="#aprendizados" className="hover:text-brand-gold transition-colors">04. Aprendizados</a>
        <span className="text-brand-gold/30">·</span>
        <a href="#visao-2027" className="hover:text-brand-gold transition-colors">05. Visão 2027</a>
        <span className="text-brand-gold/30">·</span>
        <a href="#campanhas" className="hover:text-brand-gold transition-colors">06. Campanhas Q1</a>
        <span className="text-brand-gold/30">·</span>
        <a href="#roadmap" className="hover:text-brand-gold transition-colors">07. Roadmap</a>
      </motion.nav>
    </section>
  );
}
