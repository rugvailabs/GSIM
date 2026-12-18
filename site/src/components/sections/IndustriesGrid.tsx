'use client';

import Image from 'next/image';
import {RevealImage} from '@/components/motion/RevealImage';
import {INDUSTRIES} from '@/lib/industries';

export function IndustriesGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {INDUSTRIES.map((industry) => (
        <div key={industry.name} className="group relative aspect-square">
          <RevealImage variant="zoom-reveal" hoverZoom className="absolute inset-0">
            <Image
              src={industry.image}
              alt={`Illustrative photograph representing ${industry.name.toLowerCase()}`}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </RevealImage>
          <div className="absolute inset-0 bg-gradient-to-t from-[#01295B]/85 via-[#01295B]/10 to-transparent" />
          <span className="absolute bottom-3 left-3 right-3 font-heading text-sm leading-tight text-white md:text-base">
            {industry.name}
          </span>
        </div>
      ))}
    </div>
  );
}
