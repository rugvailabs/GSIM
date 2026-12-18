'use client';

import {Button} from '@astryxdesign/core/Button';
import Image from 'next/image';
import Link from 'next/link';
import {RevealImage} from '@/components/motion/RevealImage';
import type {Material} from '@/lib/materials';

export function MaterialDetail({material, index, reverse}: {material: Material; index: number; reverse: boolean}) {
  return (
    <section
      id={material.slug}
      className={`scroll-mt-32 border-t border-border ${index % 2 === 0 ? 'bg-white' : 'bg-[#F6F3EC]'}`}
    >
      <div
        className={`mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 py-20 md:px-12 lg:grid-cols-2 lg:gap-16 lg:py-28 ${
          reverse ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <RevealImage
          variant="zoom-reveal"
          fromScale={reverse ? 1.08 : 1.12}
          className="relative min-h-[280px] lg:min-h-[420px]"
        >
          <Image
            src={material.image}
            alt={`Illustrative photograph representing ${material.name}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </RevealImage>

        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-4">
            <span className="font-heading text-sm tabular-nums text-primary/40">{String(index + 1).padStart(2, '0')}</span>
            <h2 className="font-heading text-3xl tracking-tight text-[#01295B] md:text-4xl">{material.name}</h2>
            {material.status === 'pending-confirmation' && (
              <span className="text-[0.6875rem] uppercase tracking-[0.15em] text-[#B5790B]">
                Pending confirmation
              </span>
            )}
          </div>
          <p className="mt-5 max-w-md text-primary/80">{material.description}</p>

          <div className="mt-8">
            <span className="text-xs uppercase tracking-[0.15em] text-primary/50">Applications</span>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {material.applications.map((application) => (
                <li key={application} className="text-sm text-primary/75">
                  {application}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Button
              as={Link}
              href={`/contact?material=${material.slug}`}
              variant="secondary"
              label={`Enquire About ${material.name}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
