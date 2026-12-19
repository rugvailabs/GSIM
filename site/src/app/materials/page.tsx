import {BrandsShowcase} from '@/components/sections/BrandsShowcase';
import {MaterialDetail} from '@/components/sections/MaterialDetail';
import {MaterialJumpNav} from '@/components/sections/MaterialJumpNav';
import {QuoteCtaBand} from '@/components/sections/QuoteCtaBand';
import {BannerMedia} from '@/components/motion/BannerMedia';
import {JsonLd} from '@/components/JsonLd';
import {MATERIALS} from '@/lib/materials';
import {breadcrumbJsonLd, pageMetadata} from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Material Solutions',
  description:
    'Cement, bricks, blocks, steel & TMT bars, tiles, flooring and pavers — bulk material solutions from GSIM across Hyderabad, Telangana and nationwide.',
  path: '/materials',
});

export default function MaterialsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{name: 'Home', path: '/'}, {name: 'Material Solutions', path: '/materials'}])}
      />
      <section className="relative isolate flex min-h-[50svh] flex-col justify-end overflow-hidden bg-inverted">
        <BannerMedia
          src="/images/cement-bricks-blocks-tiles-stacked.webp"
          alt="Illustrative close-up photograph of cement, brick, block, steel and aggregate stacked at a materials yard"
          zoomOrigin="bottom left"
          focalPoint="50% 60%"
          zoomScale={1.1}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01295B] via-[#01295B]/60 to-[#01295B]/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 pt-28 md:px-12">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#F9AB10]">Material Solutions</span>
          <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-tight text-white">
            Nine material categories. One supplier.
          </h1>
        </div>
      </section>

      <MaterialJumpNav />

      {MATERIALS.map((material, index) => (
        <MaterialDetail key={material.slug} material={material} index={index} reverse={index % 2 === 1} />
      ))}

      <BrandsShowcase />

      <QuoteCtaBand
        heading="Need a bulk quote across more than one material?"
        body="Tell us your project type, volume and timeline — we'll put together a supply plan across every category you need."
        image="/images/materials-yard-sunrise.webp"
        imageAlt="Illustrative photograph of a GSIM-style materials yard at dusk with loaded trucks"
      />
    </>
  );
}
