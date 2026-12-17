'use client';

import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {useRef} from 'react';
import {whatsappHref} from '@/lib/site-config';

gsap.registerPlugin(useGSAP);

const DEFAULT_MESSAGE = "Hi GSIM, I'd like to enquire about bulk construction materials.";

export function WhatsAppButton() {
  const container = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tween = gsap.from(container.current, {
          autoAlpha: 0,
          y: 16,
          scale: 0.85,
          duration: 0.6,
          delay: 1,
          ease: 'back.out(1.7)',
        });
        // Safety net: never leave the button invisible if the tween stalls.
        const safety = window.setTimeout(() => gsap.set(container.current, {clearProps: 'all'}), 3000);
        return () => {
          tween.kill();
          window.clearTimeout(safety);
        };
      });
      return () => mm.revert();
    },
    {scope: container},
  );

  return (
    <a
      ref={container}
      href={whatsappHref(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GSIM on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-[#25D366] pl-[14px] pr-[14px] text-white shadow-lg transition-[gap,padding-right,box-shadow] duration-300 hover:gap-3 hover:pr-6 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01295B] md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0 fill-white" aria-hidden="true">
        <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.38 1.63 6.22L3.2 28.8l6.78-1.78a12.73 12.73 0 0 0 6.02 1.53h.01c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.55-12.81-12.55Zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.02 1.06 1.07-3.92-.25-.4a10.57 10.57 0 0 1-1.62-5.65c0-5.86 4.77-10.62 10.63-10.62 2.84 0 5.5 1.11 7.51 3.12a10.55 10.55 0 0 1 3.11 7.51c0 5.86-4.77 10.61-10.63 10.61Zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.58-1.89-1.77-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold uppercase tracking-[0.06em] opacity-0 transition-[max-width,opacity] duration-300 group-hover:max-w-xs group-hover:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}
