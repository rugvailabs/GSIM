'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useRef} from 'react';
import {JOURNEY} from '@/lib/journey';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ConstructionJourney() {
  const container = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const path = pathRef.current;
        const triggers: ScrollTrigger[] = [];

        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, {strokeDasharray: length, strokeDashoffset: length});
          const lineTrigger = ScrollTrigger.create({
            trigger: container.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
            onUpdate: (self) => {
              gsap.set(path, {strokeDashoffset: length * (1 - self.progress)});
            },
          });
          triggers.push(lineTrigger);
        }

        nodeRefs.current.forEach((node, index) => {
          const stageEl = container.current?.querySelectorAll('[data-stage]')[index];
          if (!node || !stageEl) return;
          const trigger = ScrollTrigger.create({
            trigger: stageEl,
            start: 'top 60%',
            end: 'bottom 40%',
            toggleClass: {targets: node, className: 'is-active'},
          });
          triggers.push(trigger);
        });

        return () => triggers.forEach((t) => t.kill());
      });

      return () => mm.revert();
    },
    {scope: container},
  );

  return (
    <section id="journey" ref={container} className="relative bg-white">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-36">
        <div className="mb-16 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-[#01295B]">
            The Construction Journey
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-primary/50">05 — Sequence</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[80px_1fr]">
          <div className="hidden lg:block">
            <div className="sticky top-32 flex justify-center">
              <svg width="2" height="520" viewBox="0 0 2 520" fill="none" aria-hidden="true">
                <line x1="1" y1="0" x2="1" y2="520" stroke="#E7E1D4" strokeWidth="2" />
                <path ref={pathRef} d="M1 0 L1 520" stroke="#F9AB10" strokeWidth="2" />
              </svg>
            </div>
          </div>

          <ol className="flex flex-col gap-16">
            {JOURNEY.map((item, index) => (
              <li key={item.stage} data-stage className="flex gap-6">
                <span
                  ref={(el) => {
                    nodeRefs.current[index] = el;
                  }}
                  className="mt-1.5 hidden h-3 w-3 shrink-0 rounded-full border-2 border-[#E7E1D4] transition-colors duration-300 [&.is-active]:border-[#F9AB10] [&.is-active]:bg-[#F9AB10] lg:block"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-baseline gap-4">
                    <span className="font-heading text-sm tabular-nums text-primary/40">{item.stage}</span>
                    <h3 className="font-heading text-2xl tracking-tight text-[#01295B] md:text-3xl">{item.title}</h3>
                  </div>
                  <p className="mt-3 max-w-xl text-primary/75">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {item.materials.map((material) => (
                      <li key={material} className="text-sm uppercase tracking-[0.1em] text-primary/50">
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
