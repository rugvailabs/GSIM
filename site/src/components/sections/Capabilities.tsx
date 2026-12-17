import {CAPABILITIES} from '@/lib/capabilities';

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-[#F6F3EC]">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 lg:py-36">
        <div className="mb-16 flex items-baseline justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-[#01295B]">
            Our Capabilities
          </h2>
          <span className="hidden sm:block text-sm uppercase tracking-[0.25em] text-primary/50">07 — Capabilities</span>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2">
          {CAPABILITIES.map((capability, index) => (
            <div key={capability.title} className="flex gap-6 border-t border-[#01295B]/15 pt-6">
              <span className="font-heading text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-tight text-[#01295B]/15">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-heading text-xl tracking-tight text-[#01295B] md:text-2xl">
                  {capability.title}
                </h3>
                <p className="mt-3 max-w-md text-primary/75">{capability.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
