'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Image from 'next/image';
import {useRef} from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type BannerMediaProps = {
  src: string;
  alt: string;
  priority?: boolean;
  /** CSS transform-origin — controls which edge/corner the Ken Burns zoom grows from. */
  zoomOrigin?: string;
  /** CSS object-position — the photo's focal point to hold steady while it zooms. */
  focalPoint?: string;
  /** Final Ken Burns scale, kept within the brief's 1.00–1.12 range. */
  zoomScale?: number;
};

/**
 * Cinematic masthead image: a slow one-shot Ken Burns zoom (holds at its final
 * scale, never loops) plus a scroll-scrubbed parallax drift, both confined to
 * the banner by a permanent 3% bleed so neither ever exposes an edge. Purely
 * decorative — the image is always visible even if this never runs.
 */
export function BannerMedia({
  src,
  alt,
  priority = true,
  zoomOrigin = 'center',
  focalPoint = '50% 50%',
  zoomScale = 1.08,
}: BannerMediaProps) {
  const root = useRef<HTMLDivElement>(null);
  const zoomLayer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = zoomLayer.current;
      if (!target) return undefined;

      // Safety net: a stalled ticker or thrown error must never leave the
      // layer stuck mid-transform — clear back to the plain, visible image.
      const safety = window.setTimeout(() => gsap.set(target, {clearProps: 'all'}), 2500);

      try {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            target,
            {scale: 1},
            {scale: zoomScale, duration: 14, ease: 'power1.out', onComplete: () => window.clearTimeout(safety)},
          );
          gsap.to(target, {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true},
          });
        });
        return () => {
          mm.revert();
          window.clearTimeout(safety);
        };
      } catch {
        gsap.set(target, {clearProps: 'all'});
        return undefined;
      }
    },
    {scope: root, dependencies: [src, zoomScale]},
  );

  return (
    <div ref={root} className="absolute inset-0 overflow-hidden">
      <div ref={zoomLayer} className="absolute -inset-[3%]" style={{transformOrigin: zoomOrigin}}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
          style={{objectPosition: focalPoint}}
        />
      </div>
    </div>
  );
}
