import Image from 'next/image';
import {INDUSTRIES} from '@/lib/industries';

export function IndustriesNav() {
  return (
    <section id="industries" className="bg-inverted">
      <div className="mx-auto max-w-[1600px] px-6 pt-24 md:px-12 lg:pt-36">
        <div className="mb-10 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-white">
            Industries We Serve
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-white/60">06 — Industries</span>
        </div>
      </div>

      <ul className="border-t border-white/15">
        {INDUSTRIES.map((industry, index) => (
          <li key={industry.name} className="group relative border-b border-white/15">
            <div className="relative z-10 mx-auto flex max-w-[1600px] items-center gap-6 px-6 py-6 transition-colors md:px-12 lg:py-8">
              <span className="font-heading text-sm tabular-nums text-white/60">{String(index + 1).padStart(2, '0')}</span>
              <span className="font-heading text-2xl tracking-tight text-white transition-colors group-hover:text-[#F9AB10] md:text-4xl">
                {industry.name}
              </span>
            </div>
            <div className="absolute inset-0 h-32 overflow-hidden opacity-30 transition-[height,opacity] duration-500 group-hover:h-full group-hover:opacity-60 lg:h-24">
              <Image
                src={industry.image}
                alt={`Illustrative photograph representing ${industry.name.toLowerCase()} projects`}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#01295B] via-[#01295B]/70 to-[#01295B]/20" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
