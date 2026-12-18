'use client';

import {useGSAP} from '@gsap/react';
import {Carousel, type CarouselHandle} from '@astryxdesign/core/Carousel';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Image from 'next/image';
import {useEffect, useRef} from 'react';
import {APPLICATIONS} from '@/lib/applications';
import {usePrefersReducedMotion} from '@/lib/usePrefersReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AUTOPLAY_INTERVAL_MS = 2000;

export function ProjectApplications() {
  const section = useRef<HTMLDivElement>(null);
  const carousel = useRef<CarouselHandle>(null);
  const isPaused = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // y-only: cards stay fully opaque/visible throughout — never gated on
        // scroll firing, per the hero bug fix (see DESIGN.md Motion rules).
        const figures = gsap.utils.toArray<HTMLElement>('[data-application-card]', section.current);
        figures.forEach((figure) => {
          gsap.from(figure, {
            y: 24,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {trigger: figure, start: 'top 90%'},
          });
        });
      });

      return () => mm.revert();
    },
    {scope: section},
  );

  useEffect(() => {
    if (reducedMotion) return undefined;
    let index = 0;
    const id = window.setInterval(() => {
      if (isPaused.current) return;
      index = (index + 1) % APPLICATIONS.length;
      carousel.current?.scrollTo(index);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <section id="applications" ref={section} className="bg-[#01295B] py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-10 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-white">
            Where Our Materials Go
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-white/60">08 — Applications</span>
        </div>
      </div>

      <div
        onMouseEnter={() => (isPaused.current = true)}
        onMouseLeave={() => (isPaused.current = false)}
        onFocus={() => (isPaused.current = true)}
        onBlur={() => (isPaused.current = false)}
        className="px-6 md:px-12"
      >
        <Carousel gap={1.5} hasSnap hasLoop handleRef={carousel} label="Where our materials go">
          {APPLICATIONS.map((application) => (
            <figure
              key={application.image}
              data-application-card
              className="relative aspect-[4/5] w-[78vw] shrink-0 overflow-hidden bg-[#0E2440] sm:w-[48vw] lg:w-[30vw]"
            >
              <Image
                src={application.image}
                alt={`Illustrative photograph — ${application.caption}`}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 78vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-sm text-white/90">
                {application.caption}
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
