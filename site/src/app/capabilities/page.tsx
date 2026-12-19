import {QuoteCtaBand} from '@/components/sections/QuoteCtaBand';
import {BannerMedia} from '@/components/motion/BannerMedia';
import {JsonLd} from '@/components/JsonLd';
import {CAPABILITIES, PROCESS_STEPS} from '@/lib/capabilities';
import {breadcrumbJsonLd, pageMetadata} from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Capabilities',
  description:
    'Bulk material procurement, sourcing and multi-material supply from GSIM, serving builders across Hyderabad, Telangana and nationwide.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{name: 'Home', path: '/'}, {name: 'Our Capabilities', path: '/capabilities'}])}
      />
      <section className="relative isolate flex min-h-[50svh] flex-col justify-end overflow-hidden bg-inverted">
        <BannerMedia
          src="/images/materials-yard-trucks-loading.webp"
          alt="Illustrative photograph of a materials yard with trucks, forklift and staged cement, brick and steel"
          zoomOrigin="top left"
          focalPoint="50% 45%"
          zoomScale={1.09}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/60 to-[#01295B]/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 pt-28 md:px-12">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]">Our Capabilities</span>
          <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-tight text-white">
            The operational work behind every delivery.
          </h1>
          <p className="mt-5 max-w-lg text-white/80">
            Procurement, sourcing and delivery are one coordinated process at GSIM, not separate handoffs between
            departments. The six capabilities below are what actually happens, operationally, between a request
            landing and material arriving on site.
          </p>
        </div>
      </section>

      <section className="bg-white">
        {CAPABILITIES.map((capability, index) => (
          <div
            key={capability.title}
            className={`border-b border-border ${index % 2 === 0 ? 'bg-white' : 'bg-[#F6F3EC]'}`}
          >
            <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-6 py-14 md:px-12 lg:grid-cols-12 lg:items-center lg:py-16">
              <div className="lg:col-span-5">
                <span className="font-heading text-sm tabular-nums text-primary/40">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-2 font-heading text-2xl tracking-tight text-[#01295B] md:text-3xl">
                  {capability.title}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-xl text-lg text-primary/80">{capability.description}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-[#F6F3EC]">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-32">
          <div className="mb-14 max-w-xl">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">Enquiry Process</span>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] tracking-tight text-[#01295B]">
              How a request becomes a delivery.
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-10 border-t-2 border-[#01295B]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="font-heading text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight text-[#01295B]/15">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-heading text-lg tracking-tight text-[#01295B]">{step.title}</h3>
                <p className="mt-2 text-sm text-primary/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <QuoteCtaBand
        heading="Have a multi-material requirement?"
        body="Share your project type, quantities and delivery location — we'll coordinate the supply plan."
        image="/images/villa-street-towers-construction.webp"
        imageAlt="Illustrative photograph of villas, apartment towers and a commercial building under construction"
      />
    </>
  );
}
