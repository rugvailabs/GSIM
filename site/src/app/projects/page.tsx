import {ProjectGallery} from '@/components/sections/ProjectGallery';
import {QuoteCtaBand} from '@/components/sections/QuoteCtaBand';
import {BannerMedia} from '@/components/motion/BannerMedia';
import {JsonLd} from '@/components/JsonLd';
import {JOURNEY} from '@/lib/journey';
import {breadcrumbJsonLd, pageMetadata} from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Projects & Applications',
  description:
    'Where GSIM materials apply — residential, villa, apartment and commercial construction across Hyderabad and Telangana, from foundation to finishing.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{name: 'Home', path: '/'}, {name: 'Projects & Applications', path: '/projects'}])}
      />
      <section className="relative isolate flex min-h-[50svh] flex-col justify-end overflow-hidden bg-inverted">
        <BannerMedia
          src="/images/villa-apartments-construction-site.webp"
          alt="Illustrative photograph of villas and mid-rise apartment construction with a crane"
          zoomOrigin="bottom right"
          focalPoint="55% 50%"
          zoomScale={1.1}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/60 to-[#01295B]/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 pt-28 md:px-12">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]">
            Projects &amp; Applications
          </span>
          <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-tight text-white">
            Where our materials apply.
          </h1>
          <p className="mt-5 max-w-lg text-white/80">
            Materials apply differently at every stage of a build — different categories, different volumes,
            different timing. This page sets out both views: by the kind of project they&apos;re supplied for, and
            by the construction stage they arrive at.
          </p>
        </div>
      </section>

      <div className="border-b border-[#01295B]/15 bg-[#F6F3EC]">
        <p className="mx-auto max-w-[1600px] px-6 py-4 text-sm text-primary/70 md:px-12">
          <strong className="text-[#01295B]">Illustrative imagery.</strong> The photographs below illustrate typical
          construction scenarios for reference only — they are not photographs of projects completed, owned or
          executed by GSIM.
        </p>
      </div>

      <ProjectGallery />

      <section className="bg-[#F6F3EC]">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-32">
          <div className="mb-14 max-w-xl">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">
              Foundation to Finishing
            </span>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] tracking-tight text-[#01295B]">
              Materials mapped to every stage.
            </h2>
          </div>

          <div className="divide-y divide-[#01295B]/15 border-t border-[#01295B]/15">
            {JOURNEY.map((stage, index) => (
              <div
                key={stage.stage}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[1fr_2fr] sm:items-baseline sm:gap-10"
              >
                <div>
                  <div className="flex items-baseline gap-4">
                    <span className="font-heading text-sm tabular-nums text-primary/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-heading text-xl tracking-tight text-[#01295B]">{stage.title}</h3>
                  </div>
                  <p className="mt-2 max-w-md text-sm text-primary/70">{stage.description}</p>
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {stage.materials.map((material) => (
                    <li key={material} className="text-sm uppercase tracking-[0.1em] text-primary/60">
                      {material}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteCtaBand
        heading="Ready to supply your next project?"
        body="From foundation to finishing — tell us what you're building and we'll put a supply plan together."
        image="/images/materials-yard-sunrise.webp"
        imageAlt="Illustrative photograph of a GSIM-style materials yard at dusk with loaded trucks"
      />
    </>
  );
}
