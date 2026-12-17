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

        <ul className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/15 pt-8 sm:grid-cols-3 lg:grid-cols-4">
          {CEMENT_BRANDS.map((brand) => (
            <li
              key={brand}
              className="font-heading text-lg tracking-tight text-white/60 transition-colors hover:text-[#F9AB10] md:text-xl"
            >
              {brand}
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-sm text-white/60">
          Brand names are listed for product reference only. Listing does not imply an exclusive dealership,
          authorized distribution or partnership agreement with the named manufacturers.
        </p>
      </div>
    </section>
  );
}
