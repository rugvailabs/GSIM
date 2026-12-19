import Image from 'next/image';
import {RevealImage} from '@/components/motion/RevealImage';
import {MATERIALS} from '@/lib/materials';
import {INDUSTRIES} from '@/lib/industries';
import {SITE} from '@/lib/site-config';

export function EditorialIntro() {
  const materialCount = MATERIALS.length;
  const industryCount = INDUSTRIES.length;

  return (
    <section id="about" className="bg-[#F6F3EC]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-12 gap-y-12 px-6 py-24 md:px-12 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-5">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">02 — About GSIM</span>

          <p className="mt-6 font-heading text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight text-[#01295B]">
            One supplier. Every core material. Every stage of the build.
          </p>

          <p className="mt-8 max-w-md text-base leading-relaxed text-primary/80">
            {SITE.companyLegalName} ({SITE.brand}) supplies bulk construction materials to builders, developers and
            contractors — a single point of procurement for projects measured in truckloads, not pieces. This is a
            B2B supply relationship, not a retail counter: we work to the schedule, volume and specification your
            site demands, from independent houses and villas through gated communities, apartments and commercial
            developments.
          </p>

          <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-[#01295B]/15 pt-6">
            <div>
              <dt className="text-sm text-primary/55">Material categories</dt>
              <dd className="mt-1 font-heading text-3xl tracking-tight text-[#01295B]">{materialCount}</dd>
            </div>
            <div>
              <dt className="text-sm text-primary/55">Industries served</dt>
              <dd className="mt-1 font-heading text-3xl tracking-tight text-[#01295B]">{industryCount}</dd>
            </div>
          </dl>
        </div>

        <RevealImage variant="zoom-reveal" className="relative min-h-[320px] lg:col-span-7 lg:min-h-[640px]">
          <Image
            src="/images/engineers-reviewing-site-plans.webp"
            alt="Illustrative photograph — site staff reviewing material plans at a construction materials yard"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 text-[0.6875rem] uppercase tracking-[0.2em] text-white/80">
            Illustrative imagery
          </span>
        </RevealImage>
      </div>
    </section>
  );
}
