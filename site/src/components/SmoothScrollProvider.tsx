'use client';

import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {type LenisRef, ReactLenis, useLenis} from 'lenis/react';
import {useEffect, useRef} from 'react';
import {usePrefersReducedMotion} from '@/lib/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

export function SmoothScrollProvider({children}: {children: React.ReactNode}) {
  const lenisRef = useRef<LenisRef>(null);
  // Reduced motion: skip the inertia layer entirely, keep native scroll.
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return <>{children}</>;

  return (
    <ReactLenis root options={{autoRaf: false}} ref={lenisRef}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
