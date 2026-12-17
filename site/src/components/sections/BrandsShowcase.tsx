import Image from 'next/image';
import {CEMENT_BRANDS} from '@/lib/materials';

export function BrandsShowcase() {
  return (
    <section id="brands" className="bg-inverted">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 lg:py-28">
        <div className="mb-10 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.5rem,2.6vw,2.25rem)] tracking-tight text-white">
            Cement Brands We Supply
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-white/60">04 — Brands</span>
        </div>

        <ul className="grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3 lg:grid-cols-6">
          {CEMENT_BRANDS.map((brand) => (
            <li key={brand.name} className="relative aspect-[3/2] overflow-hidden bg-white p-4">
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                className="object-contain p-2"
              />
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-sm text-white/60">
          Brand logos are shown for product reference only and remain the property of their respective manufacturers.
          Display here does not imply an exclusive dealership, authorized distribution or partnership agreement.
        </p>
      </div>
    </section>
  );
}
