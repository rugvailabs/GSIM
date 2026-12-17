'use client';

import {useEffect, useRef, useState} from 'react';
import {MATERIALS} from '@/lib/materials';

export function MaterialJumpNav() {
  const [active, setActive] = useState(MATERIALS[0].slug);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = MATERIALS.map((m) => document.getElementById(m.slug)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      {rootMargin: '-140px 0px -60% 0px', threshold: 0},
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={navRef} className="sticky top-[65px] z-30 border-b border-border bg-white/95 backdrop-blur-sm md:top-[81px]">
      <nav aria-label="Jump to material" className="mx-auto flex max-w-[1600px] gap-6 overflow-x-auto px-6 py-3 md:px-12">
        {MATERIALS.map((material) => (
          <a
            key={material.slug}
            href={`#${material.slug}`}
            aria-current={active === material.slug ? 'true' : undefined}
            className={`whitespace-nowrap text-sm uppercase tracking-[0.1em] transition-colors ${
              active === material.slug ? 'text-[#01295B] font-semibold' : 'text-primary/50 hover:text-primary/80'
            }`}
          >
            {material.name}
          </a>
        ))}
      </nav>
    </div>
  );
}
