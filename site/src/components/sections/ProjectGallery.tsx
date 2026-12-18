'use client';

import Image from 'next/image';
import {useState} from 'react';
import {RevealImage} from '@/components/motion/RevealImage';
import {PROJECT_CATEGORIES, PROJECT_GALLERY, type ProjectCategory} from '@/lib/projects';

export function ProjectGallery() {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');
  const items = filter === 'All' ? PROJECT_GALLERY : PROJECT_GALLERY.filter((p) => p.category === filter);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12">
        <div role="group" aria-label="Filter gallery by project type" className="flex flex-wrap gap-3 border-b border-border pb-8">
          {(['All', ...PROJECT_CATEGORIES] as const).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`border px-4 py-2 text-sm uppercase tracking-[0.1em] transition-colors ${
                filter === category
                  ? 'border-[#01295B] bg-[#01295B] text-white'
                  : 'border-border text-primary/70 hover:border-[#01295B]/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure key={item.image + item.caption} className="relative aspect-[4/3] overflow-hidden bg-[#E7E1D4]">
              <RevealImage variant="zoom-reveal" hoverZoom className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={`Illustrative photograph — ${item.caption}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </RevealImage>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-sm text-white/90">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
