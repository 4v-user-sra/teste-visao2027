import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { vision2027Data, seasonalityStrip, campaignGroupsByMonth } from '../data';
import { FadeIn } from './FadeIn';
import { Target, CalendarDays } from 'lucide-react';

export function Objectives() {
  const visionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visionRef,
    offset: ['start end', 'end start'],
  });
  const decorY = useTransform(scrollYProgress, [0, 1], [-30, 45]);

  return (
    <>
      {/* SECTION 6: VISÃO 2027 */}
      <section
        id="visao-2027"
        ref={visionRef}
        className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface text-brand-ivory relative overflow-hidden border-b border-brand-gold/15"
      >
        <motion.div
          style={{ y: decorY }}
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[380px] h-[380px] bg-brand-gold/10 rounded-bl-[140px] border-l border-b border-brand-gold/20 pointer-events-none"
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
              05 · Visão 2027
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-10">
              Para onde vamos em 2027
            </h2>
          </FadeIn>

          {/* Highlighted Main Goal */}
          <FadeIn delay={0.08} className="mb-12">
            <div className="bg-brand-black border border-brand-gold/45 rounded-[16px] p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-3">
                    <Target className="w-4 h-4 text-v4-red" />
                    <span>Meta Principal 2027</span>
                  </div>
                  <div className="text-4xl sm:text-6xl md:text-7xl font-heading font-bold text-brand-gold-light tracking-tight leading-none mb-4 tabular-nums">
                    {vision2027Data.mainGoalValue}
                  </div>
                  <p className="text-lg md:text-xl text-brand-ivory/90 font-medium leading-relaxed">
                    {vision2027Data.mainGoalSubtitle}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-brand-gold/20 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-brand-gold/15">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-1">
                      Arranque de Janeiro
                    </div>
                    <p className="text-sm md:text-base text-brand-ivory/90 font-medium leading-relaxed">
                      {vision2027Data.januaryGoal}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-brand-gold/15">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-v4-red mb-1">
                      Alocação de Mídia
                    </div>
                    <p className="text-sm md:text-base text-brand-ivory/85 leading-relaxed">
                      {vision2027Data.mediaAllocation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* 5 Pillars in Cards */}
          <FadeIn delay={0.14}>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-gold-light mb-6">
              Os 5 Pilares de Crescimento
            </h3>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vision2027Data.pillars.map((pillar, idx) => (
              <FadeIn
                key={pillar.number}
                delay={0.1 + idx * 0.06}
                className="bg-brand-black border border-brand-gold/20 hover:border-brand-gold/50 rounded-[14px] p-6 md:p-7 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-heading font-bold text-brand-gold tabular-nums block mb-4">
                    {pillar.number}.
                  </span>
                  <h4 className="text-lg md:text-xl font-heading font-bold text-brand-ivory mb-2.5 leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-brand-ivory/80 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CALENDÁRIO DE SAZONALIDADE JAN–MAR (FAIXA HORIZONTAL) */}
      <section
        id="sazonalidade"
        className="py-24 md:py-28 px-6 md:px-14 bg-brand-black text-brand-ivory border-b border-brand-gold/15"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
              <CalendarDays className="w-4 h-4 text-brand-gold" />
              <span>06 · Sazonalidade Q1 2027</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
              Calendário de Sazonalidade (Jan–Mar)
            </h2>
            <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-12">
              Datas-chave e comportamento de consumo que guiam as ofertas do primeiro trimestre.
            </p>
          </FadeIn>

          {/* Horizontal Connected Strip */}
          <FadeIn delay={0.1}>
            <div className="relative">
              {/* Horizontal connector track on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-6 left-8 right-8 h-[2px] bg-gradient-to-r from-brand-gold via-brand-gold-light to-v4-red/80"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
                {seasonalityStrip.map((item, idx) => (
                  <div
                    key={item.month}
                    className="bg-brand-surface border border-brand-gold/25 rounded-[14px] p-6 md:p-7 flex flex-col"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <span className="w-4 h-4 rounded-full bg-brand-gold border-4 border-brand-black shrink-0" />
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold tabular-nums">
                        Mês 0{idx + 1} · 2027
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-brand-ivory mb-4">
                      {item.month}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-brand-gold/15">
                      {item.dates.map((dateTag) => (
                        <span
                          key={dateTag}
                          className="text-xs font-bold uppercase tracking-wider text-brand-gold-light bg-brand-gold/10 border border-brand-gold/30 px-2.5 py-1 rounded-[6px]"
                        >
                          {dateTag}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-brand-ivory/85 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 8: PLANO DE CAMPANHAS JAN–MAR */}
      <section
        id="campanhas"
        className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface text-brand-ivory border-b border-brand-gold/15"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
              07 · Plano de Campanhas Q1 2027
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
              Plano de Campanhas (Jan–Mar)
            </h2>
            <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-16">
              Todas as frentes estruturadas por mês — com período, objetivo, canal, oferta, criativos e resultado esperado.
            </p>
          </FadeIn>

          <div className="space-y-16">
            {campaignGroupsByMonth.map((group) => (
              <div key={group.monthLabel}>
                <FadeIn>
                  <div className="flex items-center justify-between gap-4 pb-4 mb-8 border-b border-brand-gold/25">
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-gold-light">
                      {group.monthLabel}
                    </h3>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold tabular-nums">
                      {group.campaigns.length}{' '}
                      {group.campaigns.length === 1 ? 'campanha' : 'campanhas'}
                    </span>
                  </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {group.campaigns.map((camp, cIdx) => {
                    const fields = [
                      { label: 'Período', value: camp.period },
                      { label: 'Objetivo', value: camp.objective },
                      { label: 'Canal', value: camp.channel },
                      { label: 'Oferta', value: camp.offer },
                      { label: 'Segmentação', value: camp.segmentation },
                      { label: 'Ideia de Criativo', value: camp.creative },
                      { label: 'O que esperar', value: camp.expectation },
                      { label: 'Implementação', value: camp.implementation },
                    ].filter((f): f is { label: string; value: string } => Boolean(f.value));

                    return (
                      <FadeIn
                        key={camp.number}
                        delay={cIdx * 0.06}
                        className="bg-brand-black border border-brand-gold/25 hover:border-brand-gold/55 rounded-[14px] p-6 md:p-8 flex flex-col justify-between transition-colors"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-brand-gold/15">
                            <span className="text-xs font-bold uppercase tracking-[0.18em] text-v4-red">
                              {camp.number}
                            </span>
                            <span className="text-xs font-semibold text-brand-gold">
                              {camp.period}
                            </span>
                          </div>

                          <h4 className="text-xl sm:text-2xl font-heading font-bold text-brand-ivory mb-6 leading-snug">
                            {camp.name}
                          </h4>

                          <dl className="space-y-3.5">
                            {fields
                              .filter((f) => f.label !== 'Período')
                              .map((field) => (
                                <div key={field.label}>
                                  <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/80 mb-0.5">
                                    {field.label}
                                  </dt>
                                  <dd className="text-sm text-brand-ivory/85 leading-relaxed">
                                    {field.value}
                                  </dd>
                                </div>
                              ))}
                          </dl>
                        </div>
                      </FadeIn>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
