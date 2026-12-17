'use client';

import Image from 'next/image';
import {useState} from 'react';
import {INDUSTRIES} from '@/lib/industries';

export function IndustriesNav() {
  const [active, setActive] = useState(0);

  return (
    <section id="industries" className="bg-inverted">
      <div className="mx-auto max-w-[1600px] px-6 pt-24 md:px-12 lg:pt-36">
        <div className="mb-10 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-white">
            Industries We Serve
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-white/60">06 — Industries</span>
        </div>
      </div>

      <ul className="border-t border-white/15">
        {INDUSTRIES.map((industry, index) => {
          const isActive = active === index;
          return (
            <li key={industry.name} className="relative border-b border-white/15">
              <button
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-expanded={isActive}
                className="relative z-10 block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F9AB10]"
              >
                <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-6 py-6 md:px-12 lg:py-7">
                  <div className="flex items-center gap-6">
                    <span className="font-heading text-sm tabular-nums text-white/50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-heading tracking-tight text-white transition-all duration-300 ${
                        isActive ? 'text-3xl md:text-5xl' : 'text-2xl md:text-4xl'
                      }`}
                    >
                      {industry.name}
                    </span>
                  </div>
                  <div
                    className={`grid overflow-hidden pl-[3.25rem] transition-[grid-template-rows,opacity] duration-500 ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="max-w-lg pt-2 text-white/85">{industry.description}</p>
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 pb-6">
                        {industry.materials.map((material) => (
                          <li key={material} className="text-sm uppercase tracking-[0.1em] text-white/60">
                            {material}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </button>

              <div
                className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
                  isActive ? 'opacity-55' : 'opacity-20'
                }`}
              >
                <Image
                  src={industry.image}
                  alt={`Illustrative photograph representing ${industry.name.toLowerCase()} projects`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#01295B] via-[#01295B]/70 to-[#01295B]/20" />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
