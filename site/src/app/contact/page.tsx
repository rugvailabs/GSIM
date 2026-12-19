import {Suspense} from 'react';
import {ContactForm} from '@/components/sections/ContactForm';
import {BannerMedia} from '@/components/motion/BannerMedia';
import {JsonLd} from '@/components/JsonLd';
import {breadcrumbJsonLd, pageMetadata} from '@/lib/seo';
import {mailHref, mapsEmbedSrc, mapsHref, telHref, whatsappHref, SITE} from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Contact & Request a Quote',
  description:
    'Contact GS Infra and Minerals (GSIM) in Madhapur, Hyderabad for a bulk construction material quote — phone, email, office address and an enquiry form.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{name: 'Home', path: '/'}, {name: 'Contact', path: '/contact'}])} />
      <section className="relative isolate flex min-h-[50svh] flex-col justify-end overflow-hidden bg-[#01295B]">
        <BannerMedia
          src="/images/contact-banner.webp"
          alt="Illustrative photograph of a site hard hat, blueprints and bricks staged at a construction site at sunrise"
          zoomOrigin="right center"
          focalPoint="68% 50%"
          zoomScale={1.06}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/70 to-[#01295B]/30" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 pt-28 md:px-12 lg:pt-36">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]">Contact</span>
          <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-tight text-white">
            Request a Quote
          </h1>
          <p className="mt-5 max-w-lg text-white/80">
            Tell us what you&apos;re building and what you need delivered — {SITE.contactPerson} and the GSIM team
            will follow up with a tailored bulk supply quote. Call or WhatsApp for the fastest response, or use the
            form below for a detailed, written requirement.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 py-20 md:px-12 lg:grid-cols-[1fr_1.3fr] lg:py-28">
          <div>
            <address className="block not-italic">
              <dl className="flex flex-col gap-6 border-t border-border pt-6 text-[0.9375rem]">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-primary/50">Phone</dt>
                <dd className="mt-1">
                  <a href={telHref(SITE.phonePrimary)} className="text-[#01295B] hover:underline">
                    {SITE.phonePrimary}
                  </a>
                  <span className="text-primary/40"> · </span>
                  <a href={telHref(SITE.phoneSecondary)} className="text-[#01295B] hover:underline">
                    {SITE.phoneSecondary}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-primary/50">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={whatsappHref("Hi GSIM, I'd like to enquire about bulk construction materials.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#01295B] hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-primary/50">Email</dt>
                <dd className="mt-1">
                  <a href={mailHref(SITE.email)} className="text-[#01295B] hover:underline">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-primary/50">Office Address</dt>
                <dd className="mt-1 text-primary/85">
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                  <br />
                  {SITE.address.line3}
                </dd>
                <dd className="mt-2">
                  <a
                    href={mapsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium uppercase tracking-[0.1em] text-[#01295B] underline underline-offset-4 hover:text-[#B5790B]"
                  >
                    Get Directions →
                  </a>
                </dd>
              </div>
            </dl>
            </address>

            <div className="mt-8 aspect-[4/3] w-full overflow-hidden border border-border">
              <iframe
                title="GSIM office location"
                src={mapsEmbedSrc()}
                loading="lazy"
                className="h-full w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
