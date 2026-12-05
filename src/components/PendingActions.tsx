import { q1MonthlyRoadmap, nextStepsAndIdeas } from '../data';
import { FadeIn } from './FadeIn';
import { CheckCircle2, ClipboardList, AlertTriangle, TrendingUp, Lightbulb } from 'lucide-react';

export function PendingActions() {
  return (
    <section
      id="roadmap"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-black text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            08 · Roadmap, Próximos Passos &amp; Governança Q1
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
            Roadmap Jan–Mar/2027 &amp; Próximos Passos
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            Entregas, premissas, riscos e resultados esperados separados por mês — integrando as novas ideias e pontos de atenção de cada frente.
          </p>
        </FadeIn>

        {/* Unified Monthly Roadmap Blocks (Janeiro, Fevereiro, Março) */}
        <div className="space-y-10 mb-14">
          {q1MonthlyRoadmap.map((item, idx) => (
            <FadeIn
              key={item.month}
              delay={idx * 0.08}
              className="bg-brand-surface border border-brand-gold/25 rounded-[16px] overflow-hidden"
            >
              {/* Month Header Bar */}
              <div className="px-6 md:px-8 py-5 bg-brand-black/60 border-b border-brand-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-gold tabular-nums">
                    {item.index} · 2027
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-gold-light">
                    {item.month}
                  </h3>
                </div>
                <span className="text-xs md:text-sm font-medium text-brand-ivory/80">
                  Campanhas: <strong className="text-brand-ivory">{item.campaignsCovered}</strong>
                </span>
              </div>

              {/* 4-Part Monthly Breakdown: Entregas | Premissas | Riscos & Atenção | Resultados */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 1. Entregas */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-3 pb-2 border-b border-brand-gold/15">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Entregas V4 &amp; Ações</span>
                  </div>
                  <ul className="space-y-2.5">
                    {item.deliverables.map((deliv, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5 text-sm text-brand-ivory/90 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Premissas & Dependências */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold-light mb-3 pb-2 border-b border-brand-gold/15">
                    <ClipboardList className="w-4 h-4 shrink-0" />
                    <span>Premissas &amp; Dependências do Recanto</span>
                  </div>
                  <ul className="space-y-2.5">
                    {item.premises.map((prem, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-sm text-brand-ivory/85 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-gold-light shrink-0" />
                        <span>{prem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Riscos & Pontos de Atenção */}
                <div className="pt-4 md:pt-2 border-t border-brand-gold/10 md:border-t-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-v4-red mb-3 pb-2 border-b border-v4-red/25">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Riscos &amp; Pontos de Atenção</span>
                  </div>
                  <ul className="space-y-2.5">
                    {item.risksAndAttention.map((risk, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm text-brand-ivory/85 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-v4-red shrink-0" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Resultados Esperados */}
                <div className="pt-4 md:pt-2 border-t border-brand-gold/10 md:border-t-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-3 pb-2 border-b border-brand-gold/15">
                    <TrendingUp className="w-4 h-4 shrink-0" />
                    <span>Resultados Esperados</span>
                  </div>
                  <ul className="space-y-2.5">
                    {item.expectedResults.map((res, resIdx) => (
                      <li key={resIdx} className="flex items-start gap-2.5 text-sm text-brand-ivory/95 leading-relaxed font-medium">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Integrated Monthly New Ideas Strip */}
              <div className="px-6 md:px-8 py-4 bg-brand-black/45 border-t border-brand-gold/15 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 text-xs md:text-sm">
                <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-brand-gold shrink-0 pt-0.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Novas Ideias:
                </span>
                <span className="text-brand-ivory/80 leading-relaxed">
                  {item.newIdeasApplied.join(' · ')}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Consolidated Próximos Passos & Pré-requisitos Footer Grid */}
        <FadeIn delay={0.18}>
          <div className="pt-10 border-t border-brand-gold/15 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-heading font-bold text-brand-gold-light mb-4">
                Banco de Ideias Novas (2027)
              </h3>
              <ul className="space-y-3">
                {nextStepsAndIdeas.newIdeas.map((idea, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-brand-ivory/85 leading-relaxed">
                    <span className="font-mono text-xs font-bold text-brand-gold mt-1 shrink-0 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-heading font-bold text-brand-ivory mb-4">
                Regras Gerais de Atenção
              </h3>
              <ul className="space-y-3">
                {nextStepsAndIdeas.attentionPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-brand-ivory/85 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-v4-red shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
