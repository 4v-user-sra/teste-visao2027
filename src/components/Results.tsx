import { resultsCounters, resultsTableRows, resultsMilestones } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import { CheckCircle2 } from 'lucide-react';

export function Results() {
  return (
    <section
      id="resultados"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            03 · Resultados 2026
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
            Números que comprovam a virada
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-14">
            Crescimento no canal próprio (Anota AI), redução de custo por venda e eficiência em escala entre agosto e novembro de 2026.
          </p>
        </FadeIn>

        {/* Big Animated Counter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {resultsCounters.map((kpi, idx) => (
            <FadeIn
              key={kpi.label}
              delay={idx * 0.08}
              className="bg-brand-black border border-brand-gold/25 rounded-[14px] p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-gold/85 mb-4">
                  {kpi.label}
                </div>
                <div className="text-3xl sm:text-4xl font-heading font-bold text-brand-gold-light tracking-tight mb-4">
                  <AnimatedCounter
                    value={kpi.value}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                    decimals={kpi.decimals}
                  />
                </div>
              </div>
              <p className="text-xs md:text-sm text-brand-ivory/75 leading-relaxed pt-4 border-t border-brand-gold/15">
                {kpi.detail}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* Consolidated Results Table */}
        <FadeIn delay={0.14} className="mb-14">
          <div className="bg-brand-black border border-brand-gold/20 rounded-[14px] overflow-hidden">
            <div className="px-6 md:px-8 py-5 border-b border-brand-gold/15 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-ivory">
                Consolidado de Performance (Canal Próprio)
              </h3>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Ago–Nov · 2026
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-gold/15 text-[11px] uppercase tracking-[0.16em] text-brand-gold/80 bg-brand-surface/70">
                    <th className="py-4 px-6 font-bold">Período</th>
                    <th className="py-4 px-6 font-bold">Investimento</th>
                    <th className="py-4 px-6 font-bold">Receita</th>
                    <th className="py-4 px-6 font-bold">Vendas</th>
                    <th className="py-4 px-6 font-bold">Indicador</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/10 text-sm md:text-[15px] tabular-nums">
                  {resultsTableRows.map((row) => (
                    <tr
                      key={row.period}
                      className="hover:bg-brand-gold/[0.04] transition-colors"
                    >
                      <td className="py-4 px-6 font-bold text-brand-ivory whitespace-nowrap">
                        {row.period}
                      </td>
                      <td className="py-4 px-6 text-brand-ivory/85 whitespace-nowrap">
                        {row.investment}
                      </td>
                      <td className="py-4 px-6 font-semibold text-brand-gold-light whitespace-nowrap">
                        {row.revenue}
                      </td>
                      <td className="py-4 px-6 font-semibold text-brand-ivory whitespace-nowrap">
                        {row.sales}
                      </td>
                      <td className="py-4 px-6 text-brand-ivory/80 leading-relaxed">
                        {row.indicator}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        {/* Key Milestones */}
        <FadeIn delay={0.2}>
          <div className="pt-8 border-t border-brand-gold/15">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-gold-light mb-6">
              Marcos de Estrutura &amp; Criativos Campeões
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {resultsMilestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 bg-brand-black/60 border border-brand-gold/15 rounded-[12px] p-5"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base text-brand-ivory/90 leading-relaxed font-medium">
                    {milestone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
