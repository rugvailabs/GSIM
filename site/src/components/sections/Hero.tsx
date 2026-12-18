'use client';

import {Button} from '@astryxdesign/core/Button';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import {useRef} from 'react';
import {QUOTE_HREF} from '@/lib/nav';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLSpanElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const targets = [kickerRef.current, lineOneRef.current, lineTwoRef.current, bodyRef.current].filter(
        (el): el is HTMLElement => Boolean(el),
      );

      // Safety net: whatever happens to the tween below, content is guaranteed
      // visible after 2.5s — a stalled ticker or thrown error must never leave
      // the hero permanently blank.
      const safety = window.setTimeout(() => {
        gsap.set(targets, {clearProps: 'all'});
        if (imageRef.current) gsap.set(imageRef.current, {clearProps: 'all'});
        if (zoomRef.current) gsap.set(zoomRef.current, {clearProps: 'all'});
      }, 2500);

      try {
        const mm = gsap.matchMedia();

        mm.add(
          {
            reduce: '(prefers-reduced-motion: reduce)',
            motion: '(prefers-reduced-motion: no-preference)',
          },
          (context) => {
            const {reduce} = (context.conditions as {reduce: boolean}) ?? {reduce: false};
            if (reduce) {
              gsap.set(targets, {clearProps: 'all'});
              return;
            }

            const tl = gsap.timeline({delay: 0.15, onComplete: () => window.clearTimeout(safety)});
            if (imageRef.current) {
              tl.fromTo(
                imageRef.current,
                {clipPath: 'inset(0 0 100% 0)'},
                {clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power3.inOut'},
              );
            }
            tl.from(
              targets,
              {autoAlpha: 0, y: 28, stagger: 0.12, duration: 0.8, ease: 'power3.out'},
              '-=0.7',
            );

            // Decorative Ken Burns drift + scroll parallax — independent of
            // the clip-path reveal above, never gates text visibility.
            if (zoomRef.current) {
              gsap.fromTo(zoomRef.current, {scale: 1}, {scale: 1.08, duration: 16, ease: 'power1.out'});
              gsap.to(zoomRef.current, {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: {trigger: container.current, start: 'top top', end: 'bottom top', scrub: true},
              });
            }
          },
        );

        return () => {
          mm.revert();
          window.clearTimeout(safety);
        };
      } catch {
        gsap.set(targets, {clearProps: 'all'});
        return undefined;
      }
    },
    {scope: container},
  );

  return (
    <section
      ref={container}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-inverted"
    >
      <div ref={imageRef} className="absolute inset-0 overflow-hidden">
        <div ref={zoomRef} className="absolute -inset-[3%]">
          <Image
            src="/images/gsim7.png"
            alt="GSIM materials yard at dusk — loaded trucks, stacked cement and brick, a crane under construction behind"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/60 to-[#01295B]/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01295B]/45 via-transparent to-transparent" />
      </div>

      {/* Edge index rail — decorative only, CSS-driven, never gated on JS */}
      <div className="pointer-events-none absolute left-3 top-28 z-10 hidden md:block">
        <span
          aria-hidden="true"
          className="text-xs tracking-[0.3em] text-white/40"
          style={{writingMode: 'vertical-rl'}}
        >
          GSIM — 01 / 07
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 pt-32 md:px-12 lg:pb-24">
        <span
          ref={kickerRef}
          className="block text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]"
        >
          Bulk Construction Material Supply
        </span>

        <h1 className="mt-6 font-heading text-white" style={{fontWeight: 700}}>
          <span
            ref={lineOneRef}
            className="block text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-tight"
          >
            Foundation to finish.
          </span>
          <span
            ref={lineTwoRef}
            className="block text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-tight text-[#F9AB10]"
          >
            One supply partner.
          </span>
        </h1>

        <div
          ref={bodyRef}
          className="mt-10 flex flex-col gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-xl text-base text-white/90 sm:text-lg">
            Cement, bricks, blocks, mixtures, steel &amp; TMT bars, tiles, flooring and pavers — sourced, staged and
            delivered at the volume houses, villas, gated communities, apartments and commercial developments
            demand.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button as={Link} href={QUOTE_HREF} variant="primary" size="lg" label="Request a Quote" />
            <Button as={Link} href="#materials" variant="inverted" size="lg" label="View Material Solutions" />
          </div>
        </div>
      </div>
    </section>
  );
}
