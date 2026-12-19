'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import {useRef, useState} from 'react';
import {dispatchIntroDone, hasIntroPlayed, markIntroPlayed} from '@/lib/introSignal';
import {usePrefersReducedMotion} from '@/lib/usePrefersReducedMotion';
import {SITE} from '@/lib/site-config';

gsap.registerPlugin(useGSAP);

const MAX_DURATION_MS = 2500;

/**
 * One-time cinematic opening for the homepage: construction-line SVG draw-on,
 * a masked reveal of the GSIM mark, name/tagline, then a two-panel curtain
 * opens into the Hero. Plays once per browser tab (sessionStorage) and never
 * replays on client-side navigation back to "/". Invisible and non-blocking
 * by default in markup — only JS makes it appear, so a JS failure leaves the
 * homepage immediately visible and usable (see DESIGN.md motion rules).
 */
export function IntroOverlay() {
  const root = useRef<HTMLDivElement>(null);
  const curtainLeft = useRef<HTMLDivElement>(null);
  const curtainRight = useRef<HTMLDivElement>(null);
  const lineGround = useRef<SVGLineElement>(null);
  const lineColumnLeft = useRef<SVGLineElement>(null);
  const lineColumnRight = useRef<SVGLineElement>(null);
  const lineBeamTop = useRef<SVGLineElement>(null);
  const lineBeamMid = useRef<SVGLineElement>(null);
  const lineCraneMast = useRef<SVGLineElement>(null);
  const lineCraneBoom = useRef<SVGLineElement>(null);
  const logoMask = useRef<HTMLDivElement>(null);
  const textWrap = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  // Captured once via the lazy initializer — a plain read, so it's safe for
  // React to call twice under Strict Mode's dev-only double-render check.
  // Critically, this is decided BEFORE the mount effect ever writes to
  // sessionStorage: reading the same flag fresh inside the effect instead
  // would make the Strict Mode double-invoke (mount → cleanup → remount)
  // see its own first-pass write and skip the real, committed second pass —
  // the intro would mark itself played and then never actually render.
  const [shouldSkip] = useState(() => hasIntroPlayed());

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return undefined;

      if (shouldSkip || reducedMotion) {
        dispatchIntroDone();
        return undefined;
      }

      markIntroPlayed();

      let released = false;
      const release = () => {
        if (released) return;
        released = true;
        dispatchIntroDone();
        gsap.set(el, {autoAlpha: 0, pointerEvents: 'none'});
      };
      const safety = window.setTimeout(release, MAX_DURATION_MS);

      try {
        gsap.set(el, {autoAlpha: 1, pointerEvents: 'auto'});

        const lines = [
          lineGround.current,
          lineColumnLeft.current,
          lineColumnRight.current,
          lineBeamTop.current,
          lineBeamMid.current,
          lineCraneMast.current,
          lineCraneBoom.current,
        ].filter((l): l is SVGLineElement => Boolean(l));
        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, {strokeDasharray: length, strokeDashoffset: length});
        });

        const tl = gsap.timeline({
          onComplete: () => {
            window.clearTimeout(safety);
            release();
          },
        });

        tl.to(lines, {strokeDashoffset: 0, duration: 0.45, stagger: 0.06, ease: 'power2.inOut'}, 0);

        if (logoMask.current) {
          tl.fromTo(
            logoMask.current,
            {clipPath: 'inset(0 100% 0 0)'},
            {clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power3.out'},
            0.45,
          );
        }

        if (textWrap.current) {
          tl.fromTo(
            textWrap.current,
            {autoAlpha: 0, y: 12},
            {autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out'},
            1.0,
          );
        }

        // Hold the finished lockup briefly before handing off — dispatched
        // here (not at the very end) so the Hero's own entrance overlaps the
        // curtain opening instead of waiting for it, per the brief's
        // "synchronize" and "transition seamlessly" requirements.
        tl.call(() => dispatchIntroDone(), [], 1.9);
        tl.to([logoMask.current, textWrap.current].filter(Boolean), {autoAlpha: 0, duration: 0.2}, 1.85);
        if (curtainLeft.current && curtainRight.current) {
          tl.to(curtainLeft.current, {xPercent: -100, duration: 0.6, ease: 'power4.inOut'}, 1.9);
          tl.to(curtainRight.current, {xPercent: 100, duration: 0.6, ease: 'power4.inOut'}, 1.9);
        }

        return () => {
          tl.kill();
          window.clearTimeout(safety);
        };
      } catch {
        release();
        return undefined;
      }
    },
    {scope: root, dependencies: [reducedMotion, shouldSkip]},
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[999] opacity-0"
    >
      <div ref={curtainLeft} className="absolute inset-y-0 left-0 w-1/2 bg-[#01295B]" />
      <div ref={curtainRight} className="absolute inset-y-0 right-0 w-1/2 bg-[#01295B]" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
        <svg viewBox="0 0 240 160" className="h-36 w-auto sm:h-48" fill="none">
          <line ref={lineGround} x1="20" y1="140" x2="220" y2="140" stroke="#F6F3EC" strokeOpacity="0.5" strokeWidth="1.75" />
          <line ref={lineColumnLeft} x1="60" y1="140" x2="60" y2="40" stroke="#F6F3EC" strokeOpacity="0.5" strokeWidth="1.75" />
          <line ref={lineColumnRight} x1="180" y1="140" x2="180" y2="40" stroke="#F6F3EC" strokeOpacity="0.5" strokeWidth="1.75" />
          <line ref={lineBeamTop} x1="60" y1="40" x2="180" y2="40" stroke="#F6F3EC" strokeOpacity="0.5" strokeWidth="1.75" />
          <line ref={lineBeamMid} x1="60" y1="90" x2="180" y2="90" stroke="#F6F3EC" strokeOpacity="0.5" strokeWidth="1.75" />
          <line ref={lineCraneMast} x1="190" y1="140" x2="190" y2="20" stroke="#F6F3EC" strokeOpacity="0.5" strokeWidth="1.75" />
          <line ref={lineCraneBoom} x1="190" y1="20" x2="130" y2="20" stroke="#F9AB10" strokeWidth="2.5" />
        </svg>

        <div ref={logoMask} className="relative h-24 w-24 sm:h-28 sm:w-28">
          <Image src="/images/gsim-app-icon-mark.webp" alt="GSIM" fill priority sizes="112px" className="object-contain" />
        </div>

        <div ref={textWrap} className="flex flex-col items-center gap-2 text-center opacity-0">
          <span className="font-heading text-lg tracking-tight text-white sm:text-xl">{SITE.companyLegalName}</span>
          <span className="text-[0.6875rem] uppercase tracking-[0.3em] text-[#F9AB10] sm:text-xs">{SITE.tagline}</span>
        </div>
      </div>
    </div>
  );
}
