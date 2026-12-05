import { roadmapTableRows, nextStepsAndIdeas } from '../data';
import { FadeIn } from './FadeIn';
import { Lightbulb, AlertTriangle } from 'lucide-react';

export function PendingActions() {
  return (
    <section
      id="roadmap"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-black text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            08 · Roadmap do Trimestre &amp; Próximos Passos
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
            Roadmap Jan–Mar/2027 &amp; Próximos Passos
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-14">
            Entregas planejadas pela V4 e dependências do Recanto da Pizza para destravar o primeiro trimestre.
          </p>
        </FadeIn>

        {/* Simple Q1 Roadmap Table */}
        <FadeIn delay={0.08} className="mb-14">
          <div className="bg-brand-surface border border-brand-gold/25 rounded-[14px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-gold/20 bg-brand-black/60 text-[11px] uppercase tracking-[0.18em] text-brand-gold">
                    <th className="py-4 px-6 font-bold w-36">Mês</th>
                    <th className="py-4 px-6 font-bold">Entregas V4</th>
                    <th className="py-4 px-6 font-bold">Dependências do Recanto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/15 text-sm md:text-[15px]">
                  {roadmapTableRows.map((row) => (
                    <tr
                      key={row.month}
                      className="hover:bg-brand-gold/[0.03] transition-colors align-top"
                    >
                      <td className="py-5 px-6 font-heading text-lg font-bold text-brand-gold-light whitespace-nowrap">
                        {row.month}
                      </td>
                      <td className="py-5 px-6 text-brand-ivory/90 leading-relaxed">
                        {row.v4Deliverables}
                      </td>
                      <td className="py-5 px-6 text-brand-ivory/80 leading-relaxed">
                        {row.recantoDependencies}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        {/* Next Steps: New Ideas & Attention Points */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ideias Novas */}
          <FadeIn
            delay={0.14}
            className="bg-brand-surface border border-brand-gold/25 rounded-[14px] p-7 md:p-8"
          >
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-brand-gold/15">
              <Lightbulb className="w-5 h-5 text-brand-gold shrink-0" />
              <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-gold-light">
                Ideias Novas para 2027
              </h3>
            </div>
            <ul className="space-y-3.5">
              {nextStepsAndIdeas.newIdeas.map((idea, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm md:text-base text-brand-ivory/90 leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-brand-gold mt-1 shrink-0 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{idea}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Pontos de Atenção */}
          <FadeIn
            delay={0.2}
            className="bg-brand-surface border border-v4-red/35 rounded-[14px] p-7 md:p-8"
          >
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-v4-red/20">
              <AlertTriangle className="w-5 h-5 text-v4-red shrink-0" />
              <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-ivory">
                Pontos de Atenção (Pré-requisitos)
              </h3>
            </div>
            <ul className="space-y-4">
              {nextStepsAndIdeas.attentionPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm md:text-base text-brand-ivory/90 leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-v4-red shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
