'use client';

import {Button} from '@astryxdesign/core/Button';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
import {buildEnquiryMailto, buildEnquiryWhatsapp, type EnquiryFields} from '@/lib/enquiry';
import {INDUSTRIES} from '@/lib/industries';
import {MATERIALS} from '@/lib/materials';
import {telHref, SITE} from '@/lib/site-config';

const MATERIAL_OPTIONS = MATERIALS.map((m) => ({value: m.slug, label: m.name}));
const PROJECT_TYPE_OPTIONS = INDUSTRIES.map((i) => ({value: i.name, label: i.name}));

type Status = 'idle' | 'submitting' | 'handed-off';
type Field = 'name' | 'phone' | 'email' | 'projectType' | 'quantity' | 'deliveryLocation';
type FieldErrors = Partial<Record<Field, string>>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string | null>(null);
  // Preselect from ?material=<slug> via a lazy initializer — available
  // synchronously from useSearchParams, so no effect/extra render needed.
  const [material, setMaterial] = useState<string | null>(() => {
    const materialParam = searchParams.get('material');
    return materialParam && MATERIALS.some((m) => m.slug === materialParam) ? materialParam : null;
  });
  const [quantity, setQuantity] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<EnquiryFields | null>(null);

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    if (!name.trim()) errors.name = 'Required';
    if (!phone.trim()) errors.phone = 'Required';
    if (!email.trim()) errors.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address';
    if (!projectType) errors.projectType = 'Required';
    if (!quantity.trim()) errors.quantity = 'Required';
    if (!deliveryLocation.trim()) errors.deliveryLocation = 'Required';
    return errors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const materialLabel = MATERIALS.find((m) => m.slug === material)?.name;
    const data = {
      name,
      phone,
      email,
      projectType: projectType ?? undefined,
      material: materialLabel,
      quantity,
      deliveryLocation,
      message: message.trim() || '(none provided)',
    };

    setStatus('submitting');
    fetch('/api/enquiry', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data),
    }).catch(() => {});

    window.location.href = buildEnquiryMailto(data);
    setSubmitted(data);
    setStatus('handed-off');
  }

  const inputStatus = (field: Field) => (fieldErrors[field] ? {type: 'error' as const, message: fieldErrors[field]} : undefined);

  if (status === 'handed-off' && submitted) {
    return (
      <div className="flex flex-col items-start justify-center border border-border p-10">
        <p className="font-heading text-2xl text-[#01295B]">Almost done.</p>
        <p className="mt-3 text-primary/75">
          Your email app should have opened with this enquiry addressed to {SITE.email} — please hit send there to
          complete your request. If it didn&apos;t open, call{' '}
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
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <TextInput label="Full Name" size="lg" value={name} onChange={setName} isRequired autoComplete="name" status={inputStatus('name')} />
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
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Selector
          label="Project Type"
          size="lg"
          options={PROJECT_TYPE_OPTIONS}
          value={projectType}
          onChange={setProjectType}
          hasClear
          isRequired
          placeholder="Select a project type"
          status={inputStatus('projectType')}
        />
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
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <TextInput
          label="Quantity Required"
          size="lg"
          value={quantity}
          onChange={setQuantity}
          isRequired
          placeholder="e.g. 500 bags, 10 tons"
          status={inputStatus('quantity')}
        />
        <TextInput
          label="Delivery Location"
          size="lg"
          value={deliveryLocation}
          onChange={setDeliveryLocation}
          isRequired
          placeholder="Site address or area"
          status={inputStatus('deliveryLocation')}
        />
      </div>
      <TextArea
        label="Additional Requirements"
        size="lg"
        value={message}
        onChange={setMessage}
        isOptional
        rows={5}
        placeholder="Timeline, specifications, or anything else we should know"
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
  );
}
