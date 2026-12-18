'use client';

import {Button} from '@astryxdesign/core/Button';
import Image from 'next/image';
import Link from 'next/link';
import {RevealImage} from '@/components/motion/RevealImage';
import {QUOTE_HREF} from '@/lib/nav';

export function QuoteCtaBand({
  heading,
  body,
  image,
  imageAlt,
}: {
  heading: string;
  body: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#01295B]">
      <RevealImage variant="parallax" className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill sizes="100vw" className="object-cover opacity-25" />
      </RevealImage>
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-start gap-6 px-6 py-24 md:px-12 lg:items-center lg:py-28 lg:text-center">
        <h2 className="max-w-2xl font-heading text-[clamp(1.75rem,3.4vw,2.75rem)] tracking-tight text-white">
          {heading}
        </h2>
        <p className="max-w-xl text-white/80">{body}</p>
        <Button as={Link} href={QUOTE_HREF} variant="primary" size="lg" label="Request a Quote" />
      </div>
    </section>
  );
}
