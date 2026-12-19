import Image from 'next/image';
import Link from 'next/link';
import {QuoteCtaBand} from '@/components/sections/QuoteCtaBand';
import {IndustriesGrid} from '@/components/sections/IndustriesGrid';
import {BannerMedia} from '@/components/motion/BannerMedia';
import {RevealImage} from '@/components/motion/RevealImage';
import {JsonLd} from '@/components/JsonLd';
import {PRINCIPLES} from '@/lib/philosophy';
import {breadcrumbJsonLd, pageMetadata} from '@/lib/seo';
import {SITE} from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'About GSIM',
  description:
    'GS Infra and Minerals (GSIM) supplies bulk construction materials to builders in Hyderabad, Telangana and nationwide — one point of procurement, every material.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{name: 'Home', path: '/'}, {name: 'About GSIM', path: '/about'}])} />
      <section className="relative isolate flex min-h-[60svh] flex-col justify-end overflow-hidden bg-inverted">
        <BannerMedia
          src="/images/aerial-development-construction-cranes.webp"
          alt="Illustrative aerial photograph — active cranes beside finished towers and villas at dusk"
          zoomOrigin="top right"
          focalPoint="60% 35%"
          zoomScale={1.08}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/55 to-[#01295B]/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 pt-32 md:px-12">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]">About GSIM</span>
          <h1 className="mt-5 max-w-3xl font-heading text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight text-white">
            One supplier, built around every material your site needs.
          </h1>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-12 gap-y-10 px-6 py-24 md:px-12 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-5">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">Who We Are</span>
            <p className="mt-6 font-heading text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.25] tracking-tight text-[#01295B]">
              {SITE.companyLegalName} ({SITE.brand}) is a bulk construction material supplier — one point of
              procurement across cement, bricks, blocks, mixtures, steel &amp; TMT bars, tiles, flooring and pavers.
            </p>
            <p className="mt-6 max-w-md text-primary/80">
              This is a B2B supply relationship built for builders, developers and contractors — not a retail
              counter. We work to the schedule, volume and specification a project actually needs, from a single
              independent house through to a multi-tower commercial development.
            </p>
          </div>
          <RevealImage
            variant="mask-reveal"
            maskDirection="right"
            className="relative min-h-[320px] lg:col-span-7 lg:min-h-[480px]"
          >
            <Image
              src="/images/engineers-reviewing-site-plans.webp"
              alt="Illustrative photograph — site staff reviewing material plans at a construction materials yard"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 text-[0.6875rem] uppercase tracking-[0.2em] text-white/80">
              Illustrative imagery
            </span>
          </RevealImage>
        </div>
      </section>

      <section className="bg-[#F6F3EC]">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-32">
          <div className="mb-14 max-w-xl">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">Business Philosophy</span>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] tracking-tight text-[#01295B]">
              How we approach bulk supply.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title} className="border-t-2 border-[#01295B] pt-5">
                <h3 className="font-heading text-xl tracking-tight text-[#01295B] md:text-2xl">{principle.title}</h3>
                <p className="mt-3 max-w-sm text-primary/75">{principle.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-xl text-sm text-primary/60">
            For the operational detail behind this —{' '}
            <Link href="/capabilities" className="text-[#01295B] underline underline-offset-4 hover:text-[#B5790B]">
              see our capabilities
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-32">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">
                Industries &amp; Customers
              </span>
              <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] tracking-tight text-[#01295B]">
                Who we supply.
              </h2>
            </div>
            <Link
              href="/industries"
              className="text-sm font-medium uppercase tracking-[0.15em] text-[#01295B] underline underline-offset-4 hover:text-[#B5790B]"
            >
              Explore Industries We Serve →
            </Link>
          </div>

          <IndustriesGrid />
        </div>
      </section>

      <QuoteCtaBand
        heading="Building houses, villas, apartments or commercial space?"
        body="Tell us what you're building and what you need delivered — our team will follow up with a tailored bulk supply quote."
        image="/images/villa-street-towers-construction.webp"
        imageAlt="Illustrative photograph of villas, apartment towers and a commercial building under construction"
      />
    </>
  );
}
