'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useRef} from 'react';
import {JOURNEY} from '@/lib/journey';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MUTED = 'stroke-[#D8D2C2]';
const BUILT = '[&.is-built]:stroke-[#F9AB10]';
const MUTED_FILL = 'fill-[#D8D2C2]';
const BUILT_FILL = '[&.is-built]:fill-[#F9AB10]';

export function ConstructionJourney() {
  const container = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<Array<SVGGElement | null>>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const stageEls = Array.from(container.current?.querySelectorAll('[data-stage]') ?? []);
        const triggers: ScrollTrigger[] = [];
        const lastStage = stageEls[stageEls.length - 1];

        groupRefs.current.forEach((group, index) => {
          const stageEl = stageEls[index];
          if (!group || !stageEl || !lastStage) return;
          triggers.push(
            ScrollTrigger.create({
              trigger: stageEl,
              start: 'top 65%',
              endTrigger: lastStage,
              end: 'bottom 55%',
              toggleClass: {targets: group, className: 'is-built'},
            }),
          );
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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[340px_1fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <svg viewBox="0 0 240 640" width="100%" aria-hidden="true" className="block max-h-[640px]">
                {/* Foundation — footing slab + hatch */}
                <g
                  ref={(el) => {
                    groupRefs.current[0] = el;
                  }}
                  className={`${MUTED} ${BUILT} transition-colors duration-500`}
                  fill="none"
                  strokeWidth="3"
                >
                  <rect x="30" y="600" width="180" height="18" />
                  <line x1="45" y1="618" x2="35" y2="636" />
                  <line x1="85" y1="618" x2="75" y2="636" />
                  <line x1="125" y1="618" x2="115" y2="636" />
                  <line x1="165" y1="618" x2="155" y2="636" />
                  <line x1="205" y1="618" x2="195" y2="636" />
                </g>

                {/* Structure — columns + floor beams */}
                <g
                  ref={(el) => {
                    groupRefs.current[1] = el;
                  }}
                  className={`${MUTED} ${BUILT} transition-colors duration-500`}
                  fill="none"
                  strokeWidth="3"
                >
                  <line x1="50" y1="600" x2="50" y2="200" />
                  <line x1="120" y1="600" x2="120" y2="200" />
                  <line x1="190" y1="600" x2="190" y2="200" />
                  <line x1="35" y1="470" x2="205" y2="470" />
                  <line x1="35" y1="335" x2="205" y2="335" />
                </g>

                {/* Walls — building envelope */}
                <g
                  ref={(el) => {
                    groupRefs.current[2] = el;
                  }}
                  className={`${MUTED} ${BUILT} transition-colors duration-500`}
                  fill="none"
                  strokeWidth="3"
                >
                  <rect x="30" y="200" width="180" height="400" />
                </g>

                {/* Surfaces — openings */}
                <g
                  ref={(el) => {
                    groupRefs.current[3] = el;
                  }}
                  className={`${MUTED} ${BUILT} transition-colors duration-500`}
                  fill="none"
                  strokeWidth="2.5"
                >
                  <rect x="52" y="230" width="30" height="36" />
                  <rect x="158" y="230" width="30" height="36" />
                  <rect x="52" y="365" width="30" height="36" />
                  <rect x="158" y="365" width="30" height="36" />
                  <rect x="100" y="520" width="40" height="80" />
                </g>

                {/* Finishing — roof + chimney */}
                <g
                  ref={(el) => {
                    groupRefs.current[4] = el;
                  }}
                  className={`${MUTED} ${BUILT} transition-colors duration-500`}
                  fill="none"
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  <path d="M 20 200 L 120 110 L 220 200" />
                  <rect x="168" y="130" width="16" height="40" className={`${MUTED_FILL} ${BUILT_FILL}`} stroke="none" />
                </g>
              </svg>
            </div>
          </div>

          <ol className="flex flex-col gap-16">
            {JOURNEY.map((item, index) => (
              <li key={item.stage} data-stage className="flex gap-6">
                <span className="mt-1.5 hidden h-3 w-3 shrink-0 rounded-full border-2 border-[#E7E1D4] lg:block" aria-hidden="true" />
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
