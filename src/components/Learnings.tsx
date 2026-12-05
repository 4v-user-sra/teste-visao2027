import { learningsColumns } from '../data';
import { FadeIn } from './FadeIn';
import { Check, ArrowUpRight } from 'lucide-react';

export function Learnings() {
  return (
    <section
      id="aprendizados"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-black text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            04 · Aprendizados 2026
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
            O que os dados ensinaram
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-14">
            Clareza do que escala vendas com margem saudável e dos pontos que entram ajustados no ciclo de 2027.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: O que funcionou */}
          <FadeIn
            delay={0.05}
            className="bg-brand-surface border border-brand-gold/30 rounded-[14px] p-7 md:p-9"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-brand-gold/20">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold">
                  Escalar e Repetir
                </span>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-brand-gold-light mt-1">
                  O que funcionou
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-brand-gold tabular-nums">
                {learningsColumns.worked.length} pontos
              </span>
            </div>

            <ul className="space-y-4">
              {learningsColumns.worked.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-[6px] bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-brand-gold-light" />
                  </span>
                  <span className="text-sm md:text-base text-brand-ivory/90 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Column 2: O que vamos evoluir */}
          <FadeIn
            delay={0.14}
            className="bg-brand-surface border border-v4-red/35 rounded-[14px] p-7 md:p-9"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-v4-red/25">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-v4-red">
                  Ajustes &amp; Oportunidades
                </span>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-brand-ivory mt-1">
                  O que vamos evoluir
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-v4-red tabular-nums">
                {learningsColumns.evolve.length} pontos
              </span>
            </div>

            <ul className="space-y-4">
              {learningsColumns.evolve.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-[6px] bg-v4-red/15 border border-v4-red/40 flex items-center justify-center shrink-0 mt-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5 text-v4-red" />
                  </span>
                  <span className="text-sm md:text-base text-brand-ivory/90 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
