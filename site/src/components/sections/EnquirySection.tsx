'use client';

import {Button} from '@astryxdesign/core/Button';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useState} from 'react';
import {buildEnquiryMailto, buildEnquiryWhatsapp, validateEnquiry, type EnquiryFields} from '@/lib/enquiry';
import {MATERIALS} from '@/lib/materials';
import {mailHref, mapsHref, telHref, whatsappHref, SITE} from '@/lib/site-config';

const MATERIAL_OPTIONS = MATERIALS.map((m) => ({value: m.slug, label: m.name}));

type Status = 'idle' | 'submitting' | 'handed-off';

export function EnquirySection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [material, setMaterial] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [fieldErrors, setFieldErrors] = useState<ReturnType<typeof validateEnquiry>>({});
  const [submitted, setSubmitted] = useState<EnquiryFields | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const materialLabel = MATERIALS.find((m) => m.slug === material)?.name;
    const data = {name, phone, email, material: materialLabel, message};
    const errors = validateEnquiry(data);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus('submitting');

    // Best-effort server log — not the delivery mechanism, so its outcome
    // never gates the success state below (see DESIGN.md: don't claim
    // delivery until it's actually connected).
    fetch('/api/enquiry', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data),
    }).catch(() => {});

    // Real delivery mechanism: hands the enquiry to the user's own email
    // client, addressed to GSIM. No backend email credentials required.
    window.location.href = buildEnquiryMailto(data);
    setSubmitted(data);
    setStatus('handed-off');
  }

  const inputStatus = (field: keyof ReturnType<typeof validateEnquiry>) =>
    fieldErrors[field] ? {type: 'error' as const, message: fieldErrors[field]} : undefined;

  return (
    <section id="enquiry" className="bg-white">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 py-24 md:px-12 lg:grid-cols-2 lg:py-36">
        <div>
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#B5790B]">09 — Enquiry</span>
          <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] tracking-tight text-[#01295B]">
            Request a Quote
          </h2>
          <p className="mt-5 max-w-md text-primary/75">
            Tell us what you&apos;re building and what you need delivered. {SITE.contactPerson} and the GSIM team
            will follow up with a tailored bulk supply quote.
          </p>

          <dl className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-[0.9375rem]">
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-primary/50">Phone</dt>
              <dd className="min-w-0 break-words">
                <a href={telHref(SITE.phonePrimary)} className="text-[#01295B] hover:underline">
                  {SITE.phonePrimary}
                </a>
                {' · '}
                <a href={telHref(SITE.phoneSecondary)} className="text-[#01295B] hover:underline">
                  {SITE.phoneSecondary}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-primary/50">WhatsApp</dt>
              <dd className="min-w-0 break-words">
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
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-primary/50">Email</dt>
              <dd className="min-w-0 break-words">
                <a href={mailHref(SITE.email)} className="text-[#01295B] hover:underline">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-primary/50">Address</dt>
              <dd className="min-w-0 break-words">
                <a
                  href={mapsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#01295B] hover:underline"
                >
                  {SITE.address.line1}, {SITE.address.line2}, {SITE.address.line3}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {status === 'handed-off' && submitted ? (
          <div className="flex flex-col items-start justify-center border border-border p-10">
            <p className="font-heading text-2xl text-[#01295B]">Almost done.</p>
            <p className="mt-3 text-primary/75">
              Your email app should have opened with this enquiry addressed to {SITE.email} — please hit send there
              to complete your request. If it didn&apos;t open, call{' '}
              <a href={telHref(SITE.phonePrimary)} className="text-[#01295B] hover:underline">
                {SITE.phonePrimary}
              </a>{' '}
              or email us directly.
            </p>
            <a
              href={buildEnquiryWhatsapp(submitted)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border border-[#25D366] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#128C7E] hover:bg-[#25D366]/10"
            >
              Or send it on WhatsApp instead →
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <TextInput
              label="Full Name"
              size="lg"
              value={name}
              onChange={setName}
              isRequired
              autoComplete="name"
              status={inputStatus('name')}
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <TextInput
                label="Phone"
                size="lg"
                type="tel"
                value={phone}
                onChange={setPhone}
                isRequired
                autoComplete="tel"
                status={inputStatus('phone')}
              />
              <TextInput
                label="Email"
                size="lg"
                type="email"
                value={email}
                onChange={setEmail}
                isRequired
                autoComplete="email"
                status={inputStatus('email')}
              />
            </div>
            <Selector
              label="Material Needed"
              size="lg"
              options={MATERIAL_OPTIONS}
              value={material}
              onChange={setMaterial}
              hasClear
              isOptional
              placeholder="Select a material"
            />
            <TextArea
              label="Project Details"
              size="lg"
              value={message}
              onChange={setMessage}
              isRequired
              rows={5}
              placeholder="Project type, location, volume and timeline"
              status={inputStatus('message')}
            />

            <div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                label={status === 'submitting' ? 'Opening your email app…' : 'Submit Enquiry'}
                isLoading={status === 'submitting'}
                width="100%"
              />
              <p className="mt-2 text-xs text-primary/50">
                Submitting opens your email app with this enquiry pre-filled — it does not send automatically.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
