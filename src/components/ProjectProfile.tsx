import { projectProfileCards, businessContextCards } from '../data';
import { FadeIn } from './FadeIn';

export function ProjectProfile() {
  return (
    <section
      id="ficha"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            01 · Ficha do Projeto
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
            A base construída em Jundiaí
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-14">
            Estrutura própria, escopo completo de aquisição e squad dedicado desde a entrada do projeto em maio de 2026.
          </p>
        </FadeIn>

        {/* 3 Main Profile Cards: Cliente & Estrutura | Contrato & Escopo | Time V4 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-14">
          {projectProfileCards.map((card, idx) => (
            <FadeIn
              key={card.category}
              delay={idx * 0.08}
              className="bg-brand-black border border-brand-gold/20 rounded-[14px] p-7 md:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-brand-gold/15">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                    {card.category}
                  </span>
                </div>

                <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-6">
                  {card.title}
                </h3>

                <dl className="space-y-4">
                  {card.items.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] uppercase tracking-wider font-bold text-brand-gold/80 mb-0.5">
                        {item.label}
                      </dt>
                      <dd className="text-sm text-brand-ivory/85 leading-relaxed">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Business Context: Product, Room & Personas */}
        <FadeIn delay={0.18}>
          <div className="pt-10 border-t border-brand-gold/15">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-gold-light mb-6">
              Contexto do Negócio &amp; Público
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {businessContextCards.map((ctx) => (
                <div
                  key={ctx.label}
                  className="bg-brand-black/60 border border-brand-gold/15 rounded-[12px] p-6"
                >
                  <div className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-3">
                    {ctx.label}
                  </div>
                  <p className="text-sm text-brand-ivory/85 leading-relaxed">
                    {ctx.value}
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
