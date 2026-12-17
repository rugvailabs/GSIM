'use client';

import {Button} from '@astryxdesign/core/Button';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useState} from 'react';
import {MATERIALS} from '@/lib/materials';
import {mailHref, mapsHref, telHref, SITE} from '@/lib/site-config';

const MATERIAL_OPTIONS = MATERIALS.map((m) => ({value: m.slug, label: m.name}));

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function EnquirySection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [material, setMaterial] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, phone, email, material: material ?? '', message}),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('success');
    } catch {
      setStatus('error');
      setError('Something went wrong sending your enquiry. Please call or email us directly.');
    }
  }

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

        {status === 'success' ? (
          <div className="flex flex-col items-start justify-center border border-border p-10">
            <p className="font-heading text-2xl text-[#01295B]">Enquiry sent.</p>
            <p className="mt-3 text-primary/75">
              Thank you — we&apos;ve received your request and will follow up shortly. For urgent requirements, call{' '}
              <a href={telHref(SITE.phonePrimary)} className="text-[#01295B] hover:underline">
                {SITE.phonePrimary}
              </a>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <TextInput label="Full Name" value={name} onChange={setName} isRequired autoComplete="name" />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextInput
                label="Phone"
                type="tel"
                value={phone}
                onChange={setPhone}
                isRequired
                autoComplete="tel"
              />
              <TextInput
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                isRequired
                autoComplete="email"
              />
            </div>
            <Selector
              label="Material Needed"
              options={MATERIAL_OPTIONS}
              value={material}
              onChange={setMaterial}
              hasClear
              isOptional
              placeholder="Select a material"
            />
            <TextArea
              label="Project Details"
              value={message}
              onChange={setMessage}
              isRequired
              rows={4}
              placeholder="Project type, location, volume and timeline"
            />

            {error && (
              <p role="alert" className="text-sm text-error">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              label={status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
              isLoading={status === 'submitting'}
              width="100%"
            />
          </form>
        )}
      </div>
    </section>
  );
}
