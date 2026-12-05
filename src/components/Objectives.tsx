import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { vision2027Data, seasonalityStrip, q1CampaignPlanByMonth } from '../data';
import { FadeIn } from './FadeIn';
import { Target, CalendarDays } from 'lucide-react';

export function Objectives() {
  const visionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: visionScroll } = useScroll({
    target: visionRef,
    offset: ['start end', 'end start'],
  });
  const decorY = useTransform(visionScroll, [0, 1], [-30, 45]);

  // Zig-zag scroll track for Q1 Campaign Plan
  const campaignTrackRef = useRef<HTMLDivElement>(null);
  const [trackHeight, setTrackHeight] = useState(1100);

  useEffect(() => {
    const el = campaignTrackRef.current;
    if (!el) return;

    const updateHeight = () => setTrackHeight(el.offsetHeight);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress: campaignScroll } = useScroll({
    target: campaignTrackRef,
    offset: ['start center', 'end center'],
  });

  const smoothCampaignProgress = useSpring(campaignScroll, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const orbY = useTransform(
    smoothCampaignProgress,
    [0, 1],
    [0, Math.max(0, trackHeight - 24)],
  );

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

      {/* SECTION 7: CALENDÁRIO DE SAZONALIDADE JAN–MAR (3 LADO A LADO ELABORADO) */}
      <section
        id="sazonalidade"
        className="py-24 md:py-32 px-6 md:px-14 bg-brand-black text-brand-ivory border-b border-brand-gold/15"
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
            <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-14">
              Leitura detalhada de datas-chave, comportamento de consumo e alavancas comerciais de cada mês do primeiro trimestre.
            </p>
          </FadeIn>

          {/* Horizontal 3-Column Connected Calendar */}
          <FadeIn delay={0.1}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-6 left-10 right-10 h-[2px] bg-gradient-to-r from-brand-gold via-brand-gold-light to-v4-red/85"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10 items-stretch">
                {seasonalityStrip.map((item) => (
                  <div
                    key={item.month}
                    className="bg-brand-surface border border-brand-gold/25 hover:border-brand-gold/50 transition-colors rounded-[14px] p-6 md:p-7 flex flex-col justify-between"
                  >
                    <div>
                      {/* Month Header + Node */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <span className="w-4 h-4 rounded-full bg-brand-gold border-4 border-brand-black shrink-0" />
                          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold tabular-nums">
                            {item.index} · 2027
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-ivory/60">
                          Q1
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-brand-ivory mb-1">
                        {item.month}
                      </h3>
                      <p className="text-sm font-semibold text-brand-gold-light mb-6 pb-4 border-b border-brand-gold/15">
                        {item.theme}
                      </p>

                      {/* Key Dates */}
                      <div className="mb-5">
                        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-gold mb-2.5">
                          Datas-chave
                        </div>
                        <ul className="space-y-1.5">
                          {item.dates.map((dateStr) => (
                            <li
                              key={dateStr}
                              className="flex items-start gap-2.5 text-sm font-medium text-brand-ivory"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-v4-red shrink-0" />
                              <span>{dateStr}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Consumer Behavior */}
                      <div className="mb-5 pt-4 border-t border-brand-gold/10">
                        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-gold/80 mb-1.5">
                          Comportamento
                        </div>
                        <p className="text-sm text-brand-ivory/80 leading-relaxed">
                          {item.behavior}
                        </p>
                      </div>

                      {/* Strategic Focus */}
                      <div className="mb-5 pt-4 border-t border-brand-gold/10">
                        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-gold/80 mb-1.5">
                          Direcionamento
                        </div>
                        <p className="text-sm text-brand-ivory/90 leading-relaxed font-medium">
                          {item.focus}
                        </p>
                      </div>
                    </div>

                    {/* Footer Channel Note */}
                    <div className="pt-4 border-t border-brand-gold/15 text-xs text-brand-ivory/65 font-medium">
                      <span className="text-brand-gold font-bold">Canais: </span>
                      {item.channels}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 8: PLANO DE CAMPANHAS JAN–MAR (ZIGUE-ZAGUE COM LINHA DE SCROLL) */}
      <section
        id="campanhas"
        className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface text-brand-ivory relative overflow-hidden border-b border-brand-gold/15"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
              07 · Plano de Campanhas Q1 2027
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
              Foco Mensal de Campanhas (Jan–Mar)
            </h2>
            <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-16 md:mb-20">
              Para respeitar o orçamento e evitar dispersão em testes simultâneos, cada mês concentra verba em no máximo 1 a 2 campanhas sazonais e específicas.
            </p>
          </FadeIn>

          {/* Alternating Zig-Zag Track */}
          <div ref={campaignTrackRef} className="relative pb-6">
            {/* Base Line (left on mobile, center on desktop) */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 md:left-1/2 w-[2px] -translate-x-1/2 bg-brand-gold/15"
            />

            {/* Luminous Scroll Fill Line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothCampaignProgress }}
              className="origin-top absolute top-0 bottom-0 left-4 md:left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-brand-gold via-brand-gold-light to-v4-red"
            />

            {/* Descending Glowing Orb */}
            <motion.div
              aria-hidden="true"
              style={{ y: orbY }}
              className="pointer-events-none absolute top-0 left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-6 h-6"
            >
              <span className="w-6 h-6 rounded-full bg-brand-gold/30 blur-[5px] absolute" />
              <span className="w-3.5 h-3.5 rounded-full bg-brand-gold-light border-2 border-brand-black shadow-[0_0_16px_rgba(252,226,124,0.95)] relative" />
            </motion.div>

            {/* Stacked Month Quadrants Alternating Sides */}
            <div className="space-y-16 md:space-y-24">
              {q1CampaignPlanByMonth.map((block, idx) => {
                const monthOnLeft = idx % 2 === 0;

                return (
                  <div
                    key={block.month}
                    className="relative grid grid-cols-1 md:grid-cols-2 items-start gap-y-6"
                  >
                    {/* Node Marker on Track */}
                    <div
                      aria-hidden="true"
                      className="absolute top-7 left-4 md:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-brand-gold border-2 border-brand-black z-10"
                    />

                    {/* Quadrant 1: Month Anchor & Strategy Summary */}
                    <div
                      className={`pl-12 md:pl-0 md:row-start-1 ${
                        monthOnLeft
                          ? 'md:col-start-1 md:pr-12'
                          : 'md:col-start-2 md:pl-12'
                      }`}
                    >
                      <FadeIn yOffset={28}>
                        <div className="bg-brand-black border border-brand-gold/40 rounded-[14px] p-7 md:p-8">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-gold mb-3 tabular-nums">
                            <span>
                              Mês {block.index} · {block.year}
                            </span>
                            <span className="text-v4-red font-body tracking-wider">
                              {block.campaigns.length} frentes
                            </span>
                          </div>

                          <h3 className="text-3xl sm:text-4xl font-heading font-bold text-brand-gold-light mb-3">
                            {block.month}
                          </h3>

                          <p className="text-lg font-heading font-semibold text-brand-ivory mb-4">
                            {block.headline}
                          </p>

                          <div className="pt-4 border-t border-brand-gold/15 space-y-3">
                            <div className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                              {block.budgetFocus}
                            </div>
                            <p className="text-sm text-brand-ivory/80 leading-relaxed">
                              {block.keyContext}
                            </p>
                          </div>
                        </div>
                      </FadeIn>
                    </div>

                    {/* Quadrant 2: Stacked Campaign Summaries (1 to 2 per month) */}
                    <div
                      className={`pl-12 md:pl-0 md:row-start-1 space-y-5 ${
                        monthOnLeft
                          ? 'md:col-start-2 md:pl-12'
                          : 'md:col-start-1 md:pr-12'
                      }`}
                    >
                      {block.campaigns.map((camp, cIdx) => (
                        <FadeIn
                          key={camp.name}
                          delay={0.06 + cIdx * 0.08}
                          yOffset={24}
                          className="bg-brand-black/90 border border-brand-gold/20 hover:border-brand-gold/45 transition-colors rounded-[14px] p-6 md:p-7"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-brand-gold/15 text-xs">
                            <span className="font-bold uppercase tracking-[0.16em] text-v4-red">
                              {camp.tag}
                            </span>
                            <span className="font-semibold text-brand-gold">
                              {camp.period}
                            </span>
                          </div>

                          <h4 className="text-xl sm:text-2xl font-heading font-bold text-brand-ivory mb-2.5">
                            {camp.name}
                          </h4>

                          <p className="text-sm md:text-[15px] text-brand-ivory/90 leading-relaxed mb-5">
                            {camp.summary}
                          </p>

                          <dl className="space-y-3 text-sm pt-4 border-t border-brand-gold/10">
                            <div>
                              <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/80">
                                Oferta
                              </dt>
                              <dd className="text-brand-ivory/85 leading-relaxed">
                                {camp.offer}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/80">
                                Canal &amp; Segmentação
                              </dt>
                              <dd className="text-brand-ivory/85 leading-relaxed">
                                {camp.channelAndTarget}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/80">
                                Criativo
                              </dt>
                              <dd className="text-brand-ivory/85 leading-relaxed">
                                {camp.creative}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/80">
                                Resultado Esperado
                              </dt>
                              <dd className="text-brand-gold-light font-medium leading-relaxed">
                                {camp.expectedOutcome}
                              </dd>
                            </div>
                          </dl>
                        </FadeIn>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
