import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { timeline2026Events } from '../data';
import { FadeIn } from './FadeIn';
import { Award } from 'lucide-react';

export function Timeline2026() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [trackHeight, setTrackHeight] = useState(1200);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateHeight = () => {
      setTrackHeight(el.offsetHeight);
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const orbY = useTransform(smoothProgress, [0, 1], [0, Math.max(0, trackHeight - 24)]);

  return (
    <section
      id="timeline"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-black text-brand-ivory relative overflow-hidden border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            02 · Timeline 2026
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4">
            A jornada mês a mês em 2026
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-2xl leading-relaxed mb-16 md:mb-20">
            Do diagnóstico em maio até os recordes de escala, blindagem do canal próprio e preparação para 2027.
          </p>
        </FadeIn>

        {/* Zig-Zag Timeline Wrapper */}
        <div ref={containerRef} className="relative pb-6">
          {/* Static Base Line (left on mobile, center on md+) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 md:left-1/2 w-[2px] -translate-x-1/2 bg-brand-gold/15"
          />

          {/* Scroll-Animated Luminous Fill Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress }}
            className="origin-top absolute top-0 bottom-0 left-4 md:left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-brand-gold via-brand-gold-light to-v4-red"
          />

          {/* Descending Luminous Point */}
          <motion.div
            aria-hidden="true"
            style={{ y: orbY }}
            className="pointer-events-none absolute top-0 left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-6 h-6"
          >
            <span className="w-6 h-6 rounded-full bg-brand-gold/30 blur-[5px] absolute" />
            <span className="w-3.5 h-3.5 rounded-full bg-brand-gold-light border-2 border-brand-black shadow-[0_0_16px_rgba(252,226,124,0.95)] relative" />
          </motion.div>

          {/* Monthly Cards Alternating Sides on Desktop */}
          <div className="space-y-12 md:space-y-16">
            {timeline2026Events.map((event, index) => {
              const isLeft = index % 2 === 0;
              const isRecord = Boolean(event.badge);

              return (
                <div
                  key={event.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-start"
                >
                  {/* Node marker on the line per month */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-7 left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 z-10 ${
                      isRecord
                        ? 'bg-brand-gold border-brand-black'
                        : 'bg-brand-surface border-brand-gold/60'
                    }`}
                  />

                  {/* Card Slot */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-12'
                        : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <FadeIn
                      delay={0.05}
                      yOffset={28}
                      className={`rounded-[14px] p-6 md:p-8 border transition-colors ${
                        isRecord
                          ? 'bg-brand-surface border-brand-gold/45 shadow-[0_12px_40px_rgba(229,178,59,0.08)]'
                          : 'bg-brand-surface/75 border-brand-gold/18 hover:border-brand-gold/35'
                      }`}
                    >
                      {/* Period + Optional Record Seal */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                          {event.period} · 2026
                        </span>

                        {event.badge && (
                          <span className="inline-flex items-center gap-1.5 bg-brand-gold/15 border border-brand-gold/50 text-brand-gold-light text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[6px]">
                            <Award className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                            {event.badge}
                          </span>
                        )}
                      </div>

                      {/* Highlighted Short Title */}
                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-ivory mb-4 leading-snug">
                        {event.title}
                      </h3>

                      {/* 2 to 4 Bullets */}
                      <ul className="space-y-2.5">
                        {event.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm md:text-[15px] text-brand-ivory/85 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </FadeIn>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
