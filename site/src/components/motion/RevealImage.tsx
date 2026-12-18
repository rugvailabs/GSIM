'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useRef, type ReactNode} from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type MaskDirection = 'left' | 'right' | 'top' | 'bottom';

const MASK_FROM: Record<MaskDirection, string> = {
  left: 'inset(0 0 0 100%)',
  right: 'inset(0 100% 0 0)',
  top: 'inset(100% 0 0 0)',
  bottom: 'inset(0 0 100% 0)',
};

type RevealImageProps = {
  children: ReactNode;
  /** `className` for the positioned root — pass the exact sizing/aspect classes the wrapped `<Image fill>` expects. */
  className?: string;
  variant: 'zoom-reveal' | 'mask-reveal' | 'parallax';
  /** `mask-reveal` only — which edge the image wipes in from. */
  maskDirection?: MaskDirection;
  /** `zoom-reveal` only — starting scale before it settles to 1. */
  fromScale?: number;
  /** Adds a subtle CSS-only hover enlarge (no GSAP) — skipped under reduced motion via `motion-reduce:`. */
  hoverZoom?: boolean;
};

/**
 * Wraps a single section image with one scroll-driven reveal technique.
 * Deliberately one variant per instance — vary the prop per section rather
 * than reusing the same effect everywhere. Purely decorative: the image is
 * always visible even if this never runs (no opacity:0 default in markup).
 */
export function RevealImage({
  children,
  className = '',
  variant,
  maskDirection = 'left',
  fromScale = 1.1,
  hoverZoom = false,
}: RevealImageProps) {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = layer.current;
      if (!target) return undefined;

      if (variant === 'parallax') {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.to(target, {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true},
          });
        });
        return () => mm.revert();
      }

      // zoom-reveal / mask-reveal: a one-shot entrance gated by ScrollTrigger,
      // which may not fire until long after mount (a visitor can take many
      // seconds to scroll down to a section). The safety net therefore can't
      // be a fixed mount-relative timer — gsap.fromTo() defaults
      // immediateRender:true, so without `immediateRender: false` the "from"
      // state (hidden/scaled/clipped) would apply the instant this effect
      // runs, well before the trigger condition is ever met. With it set,
      // nothing changes visually until the tween actually starts playing, so
      // the fallback below is armed per-play (onStart), not from mount.
      let safety: number | undefined;
      const armSafety = () => {
        safety = window.setTimeout(() => gsap.set(target, {clearProps: 'all'}), 2500);
      };
      const disarmSafety = () => {
        if (safety !== undefined) window.clearTimeout(safety);
      };

      try {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          if (variant === 'zoom-reveal') {
            gsap.fromTo(
              target,
              {scale: fromScale, autoAlpha: 0},
              {
                scale: 1,
                autoAlpha: 1,
                duration: 1.1,
                ease: 'power2.out',
                immediateRender: false,
                onStart: armSafety,
                onComplete: () => {
                  disarmSafety();
                  // Release the inline transform so a CSS hoverZoom class can take over.
                  if (hoverZoom) gsap.set(target, {clearProps: 'transform'});
                },
                scrollTrigger: {trigger: root.current, start: 'top 85%', toggleActions: 'play none none none'},
              },
            );
          } else {
            gsap.fromTo(
              target,
              {clipPath: MASK_FROM[maskDirection]},
              {
                clipPath: 'inset(0 0 0 0)',
                duration: 1.1,
                ease: 'power3.inOut',
                immediateRender: false,
                onStart: armSafety,
                onComplete: disarmSafety,
                scrollTrigger: {trigger: root.current, start: 'top 85%', toggleActions: 'play none none none'},
              },
            );
          }
        });
        return () => {
          mm.revert();
          disarmSafety();
        };
      } catch {
        gsap.set(target, {clearProps: 'all'});
        return undefined;
      }
    },
    {scope: root, dependencies: [variant, maskDirection, fromScale, hoverZoom]},
  );

  return (
    <div ref={root} className={`${className} overflow-hidden`}>
      <div
        ref={layer}
        className={`absolute -inset-[3%] ${
          hoverZoom ? 'transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-110' : ''
        }`}
      >
        {children}
      </div>
    </div>
  );
}
