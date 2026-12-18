'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {RevealImage} from '@/components/motion/RevealImage';
import {INDUSTRIES} from '@/lib/industries';

export function IndustryStory() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = INDUSTRIES.map((ind) => document.getElementById(`industry-${ind.name}`)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const index = sections.findIndex((el) => el === visible[0].target);
          if (index >= 0) setActive(index);
        }
      },
      {rootMargin: '-20% 0px -50% 0px', threshold: 0},
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="hidden lg:block">
            <RevealImage variant="zoom-reveal" className="sticky top-32 aspect-[4/5]">
              {INDUSTRIES.map((industry, index) => (
                <Image
                  key={industry.name}
                  src={industry.image}
                  alt={`Illustrative photograph representing ${industry.name.toLowerCase()}`}
                  fill
                  sizes="42vw"
                  className={`object-cover transition-opacity duration-700 ${
                    active === index ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </RevealImage>
          </div>

          <div className="flex flex-col gap-24">
            {INDUSTRIES.map((industry, index) => (
              <div key={industry.name} id={`industry-${industry.name}`} className="scroll-mt-32">
                <RevealImage
                  variant="mask-reveal"
                  maskDirection={index % 2 === 0 ? 'left' : 'right'}
                  className="relative mb-6 aspect-[4/3] lg:hidden"
                >
                  <Image
                    src={industry.image}
                    alt={`Illustrative photograph representing ${industry.name.toLowerCase()}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </RevealImage>
                <span className="font-heading text-sm tabular-nums text-primary/40">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-2 font-heading text-3xl tracking-tight text-[#01295B] md:text-4xl">
                  {industry.name}
                </h2>
                <p className="mt-4 max-w-md text-primary/80">{industry.description}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {industry.materials.map((material) => (
                    <li key={material} className="text-sm uppercase tracking-[0.1em] text-primary/50">
                      {material}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
