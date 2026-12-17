'use client';

import Image from 'next/image';
import {useState} from 'react';
import {MATERIALS} from '@/lib/materials';

export function MaterialExplorer() {
  const [active, setActive] = useState(0);
  const current = MATERIALS[active];

  return (
    <section id="materials" className="bg-white">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-36">
        <div className="mb-14 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-[#01295B]">
            Material Solutions
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-primary/50">03 — Explorer</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <ol className="order-2 lg:order-1 lg:col-span-5">
            {MATERIALS.map((material, index) => (
              <li key={material.slug} className="border-b border-border">
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-current={active === index ? 'true' : undefined}
                  className={`flex w-full items-center gap-6 py-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9AB10] ${
                    active === index ? 'text-[#01295B]' : 'text-primary/70 hover:text-primary/90'
                  }`}
                >
                  <span
                    className={`font-heading text-sm tabular-nums transition-colors ${
                      active === index ? 'text-[#F9AB10]' : 'text-primary/40'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-xl tracking-tight md:text-2xl">{material.name}</span>
                  {material.status === 'pending-confirmation' && (
                    <span className="ml-auto text-[0.6875rem] uppercase tracking-[0.15em] text-[#B5790B]">
                      Pending confirmation
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>

          <div className="relative order-1 aspect-[4/3] overflow-hidden bg-[#E7E1D4] lg:order-2 lg:col-span-7">
            {MATERIALS.map((material, index) => (
              <Image
                key={material.slug}
                src={material.image}
                alt={`Illustrative photograph representing ${material.name}`}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className={`object-cover transition-[opacity,transform] duration-700 ease-out ${
                  active === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <p key={current.slug} className="absolute bottom-0 left-0 right-0 p-6 text-sm text-white/90 md:text-base">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
