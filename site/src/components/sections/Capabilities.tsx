import {CAPABILITIES} from '@/lib/capabilities';

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-[#F6F3EC]">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-36">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">07 — Capabilities</span>
            <h2 className="mt-5 font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.1] tracking-tight text-[#01295B]">
              Built for the logistics of bulk supply.
            </h2>
            <p className="mt-6 max-w-sm text-primary/75">
              Procurement, sequencing and coordination — the operational work that sits behind every delivery.
            </p>
          </div>

          <div className="lg:col-span-8">
            {CAPABILITIES.map((capability, index) => (
              <div
                key={capability.title}
                className="flex flex-col gap-3 border-t border-[#01295B]/15 py-8 sm:flex-row sm:items-baseline sm:gap-10 first:pt-0 lg:py-10"
              >
                <span className="font-heading text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight text-[#01295B]/12 sm:w-32 sm:shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-heading text-2xl tracking-tight text-[#01295B] md:text-3xl">
                    {capability.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-primary/75">{capability.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
