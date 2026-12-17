import type {Metadata} from 'next';
import Image from 'next/image';
import {IndustryStory} from '@/components/sections/IndustryStory';
import {QuoteCtaBand} from '@/components/sections/QuoteCtaBand';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description:
    'GSIM supplies bulk construction materials for independent houses, villas, gated communities, apartments and commercial developments.',
};

export default function IndustriesPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[50svh] flex-col justify-end overflow-hidden bg-inverted">
        <Image
          src="/images/GSIM-image.png"
          alt="Illustrative photograph of a gated community street at dusk, apartments and villas"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/60 to-[#01295B]/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 pt-28 md:px-12">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]">Industries We Serve</span>
          <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-tight text-white">
            Five project types. One material supply relationship.
          </h1>
        </div>
      </section>

      <IndustryStory />

      <QuoteCtaBand
        heading="Whatever you're building, we can supply it."
        body="Tell us about your project — we'll match the right materials to the right stage of your build."
        image="/images/gsim8.png"
        imageAlt="Illustrative aerial photograph of active construction cranes beside finished towers and villas"
      />
    </>
  );
}
