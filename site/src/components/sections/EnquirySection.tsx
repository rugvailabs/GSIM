'use client';

import {Button} from '@astryxdesign/core/Button';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useState} from 'react';
import {MATERIALS} from '@/lib/materials';
import {mailHref, mapsHref, telHref, SITE} from '@/lib/site-config';

const MATERIAL_OPTIONS = MATERIALS.map((m) => ({value: m.slug, label: m.name}));

type Status = 'idle' | 'submitting' | 'handed-off';
type FieldErrors = Partial<Record<'name' | 'phone' | 'email' | 'message', string>>;

function buildMailto(data: {name: string; phone: string; email: string; material: string; message: string}) {
  const subject = `Quote Request — ${data.name}`;
  const materialLabel = MATERIALS.find((m) => m.slug === data.material)?.name;
  const lines = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    materialLabel ? `Material needed: ${materialLabel}` : null,
    '',
    'Project details:',
    data.message,
  ].filter((l): l is string => l !== null);
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function EnquirySection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [material, setMaterial] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    if (!name.trim()) errors.name = 'Required';
    if (!phone.trim()) errors.phone = 'Required';
    if (!email.trim()) errors.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address';
    if (!message.trim()) errors.message = 'Required';
    return errors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus('submitting');
    const payload = {name, phone, email, material: material ?? '', message};

    // Best-effort server log — not the delivery mechanism, so its outcome
    // never gates the success state below (see DESIGN.md: don't claim
    // delivery until it's actually connected).
    fetch('/api/enquiry', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
    }).catch(() => {});

    // Real delivery mechanism: hands the enquiry to the user's own email
    // client, addressed to GSIM. No backend email credentials required.
    window.location.href = buildMailto(payload);
    setStatus('handed-off');
  }

  const inputStatus = (field: keyof FieldErrors) =>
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
              <dd>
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
              <dt className="w-24 shrink-0 text-primary/50">Email</dt>
              <dd>
                <a href={mailHref(SITE.email)} className="text-[#01295B] hover:underline">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-primary/50">Address</dt>
              <dd>
                <a
                  href={mapsHref(SITE.address.full)}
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

        {status === 'handed-off' ? (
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

            <Button
              type="submit"
              variant="primary"
              size="lg"
              label={status === 'submitting' ? 'Opening your email app…' : 'Submit Enquiry'}
              isLoading={status === 'submitting'}
              width="100%"
            />
          </form>
        )}
      </div>
    </section>
  );
}
