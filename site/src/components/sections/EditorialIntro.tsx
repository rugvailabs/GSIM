import Image from 'next/image';
import {SITE} from '@/lib/site-config';

export function EditorialIntro() {
  return (
    <section className="bg-[#F6F3EC]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-16 gap-y-10 px-6 py-24 md:px-12 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-2">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">02 — About GSIM</span>
        </div>

        <div className="lg:col-span-7">
          <p className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.15] tracking-tight text-[#01295B]">
            {SITE.companyLegalName} ({SITE.brand}) supplies bulk construction materials to builders, developers and
            contractors — a single point of procurement across every core material category, for projects measured
            in truckloads, not pieces.
          </p>
          <p className="mt-8 max-w-xl text-base text-primary/80">
            This is a B2B supply relationship, not a retail counter: we work to the schedule, volume and
            specification your site demands, from independent houses and villas through gated communities,
            apartments and commercial developments.
          </p>
        </div>

        <div className="relative mt-4 aspect-[4/5] overflow-hidden lg:col-span-3 lg:mt-0">
          <Image
            src="/images/gsim-image4.png"
            alt="Illustrative photograph — site staff reviewing material plans at a construction materials yard"
            fill
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 text-[0.6875rem] uppercase tracking-[0.2em] text-white/70">
            Illustrative imagery
          </span>
        </div>
      </div>
    </section>
  );
}
