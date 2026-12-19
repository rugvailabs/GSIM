'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Image from 'next/image';
import {useEffect, useRef, useState} from 'react';
import {CONSTRUCTION_STAGES} from '@/lib/journey';
import {usePrefersReducedMotion} from '@/lib/usePrefersReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ConstructionJourney() {
  const container = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  // The crossfade only ever moves to a stage once its image has actually
  // decoded — otherwise a slow network would fade straight into a blank
  // frame mid-scroll.
  const [displayStage, setDisplayStage] = useState(0);
  const [loadedStages, setLoadedStages] = useState(() => CONSTRUCTION_STAGES.map(() => false));
  // Flips true ~1 viewport before this section is actually visible, so all
  // six frames are already fetched by the time the user scrolls into the
  // sequence instead of racing the crossfade against the network.
  const [shouldPreload, setShouldPreload] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  // Under reduced motion, show the completed building rather than driving
  // activeStage from scroll — see DESIGN.md's static-fallback rule.
  const effectiveStage = reducedMotion ? CONSTRUCTION_STAGES.length - 1 : activeStage;

  useEffect(() => {
    if (loadedStages[effectiveStage]) setDisplayStage(effectiveStage);
  }, [effectiveStage, loadedStages]);

  useEffect(() => {
    const el = container.current;
    // The image panel is hidden below `lg` (see the mobile-hide rule below) —
    // never force-fetch six images on a phone that will never render them.
    if (!el || !window.matchMedia('(min-width: 1024px)').matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && setShouldPreload(true), {
      rootMargin: '800px 0px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function markLoaded(index: number) {
    setLoadedStages((prev) => (prev[index] ? prev : prev.map((loaded, i) => (i === index ? true : loaded))));
  }

  useGSAP(
    () => {
      if (reducedMotion) return undefined;
      const stageEls = Array.from(container.current?.querySelectorAll<HTMLElement>('[data-stage]') ?? []);
      const triggers = stageEls.map((el, index) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 65%',
          end: 'bottom 35%',
          onEnter: () => setActiveStage(index),
          onEnterBack: () => setActiveStage(index),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    },
    {scope: container, dependencies: [reducedMotion]},
  );

  function selectStage(index: number) {
    setActiveStage(index);
    const el = container.current?.querySelectorAll<HTMLElement>('[data-stage]')[index];
    el?.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'center'});
  }

  return (
    <section id="journey" ref={container} className="relative bg-white">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-36">
        <div className="mb-16 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-[#01295B]">
            The Construction Journey
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-primary/50">05 — Sequence</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[58%_1fr] lg:gap-16">
          <div className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <div className="relative aspect-[6/5] overflow-hidden bg-[#F6F3EC]">
              {CONSTRUCTION_STAGES.map((item, index) => (
                <Image
                  key={item.stage}
                  src={item.image ?? ''}
                  alt={`${item.title} stage of the villa build`}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  loading={shouldPreload ? 'eager' : 'lazy'}
                  onLoad={() => markLoaded(index)}
                  className={`object-contain transition-[opacity,transform] duration-[600ms] ease-out ${
                    displayStage === index
                      ? `opacity-100 ${reducedMotion ? '' : 'scale-100'}`
                      : `opacity-0 ${reducedMotion ? '' : 'scale-[1.03]'}`
                  }`}
                />
              ))}
            </div>

            <ol className="mt-6 flex items-center justify-between gap-2">
              {CONSTRUCTION_STAGES.map((item, index) => {
                const isActive = effectiveStage === index;
                return (
                  <li key={item.stage} className="flex-1">
                    <button
                      type="button"
                      onClick={() => selectStage(index)}
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={`Go to stage ${item.stage}: ${item.title}`}
                      className="group flex w-full flex-col items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9AB10]"
                    >
                      <span
                        className={`h-1 w-full rounded-full transition-colors ${
                          isActive ? 'bg-[#F9AB10]' : 'bg-[#E7E1D4] group-hover:bg-[#B5790B]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-heading text-xs tabular-nums transition-colors ${
                          isActive ? 'text-[#01295B]' : 'text-primary/40'
                        }`}
                      >
                        {item.stage}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <ol className="flex flex-col gap-10 lg:gap-0">
            {CONSTRUCTION_STAGES.map((item, index) => {
              const isActive = effectiveStage === index;
              return (
                <li key={item.stage} data-stage className="flex gap-6 lg:min-h-[66vh] lg:items-center">
                  <button
                    type="button"
                    onClick={() => selectStage(index)}
                    aria-current={isActive ? 'true' : undefined}
                    className="group flex gap-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9AB10]"
                  >
                    <span
                      className={`mt-1.5 hidden h-3 w-3 shrink-0 rounded-full border-2 transition-colors lg:block ${
                        isActive ? 'border-[#F9AB10] bg-[#F9AB10]' : 'border-[#E7E1D4] group-hover:border-[#B5790B]'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-heading text-sm tabular-nums transition-colors ${
                            isActive ? 'text-[#F9AB10]' : 'text-primary/40'
                          }`}
                        >
                          {item.stage}
                        </span>
                        <h3
                          className={`font-heading text-2xl tracking-tight transition-colors md:text-3xl ${
                            isActive ? 'text-[#01295B]' : 'text-[#01295B]/70 group-hover:text-[#01295B]'
                          }`}
                        >
                          {item.title}
                        </h3>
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
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
