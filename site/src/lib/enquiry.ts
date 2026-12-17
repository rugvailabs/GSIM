import {SITE} from '@/lib/site-config';

export type EnquiryFields = {
  name: string;
  phone: string;
  email: string;
  projectType?: string;
  material?: string;
  quantity?: string;
  deliveryLocation?: string;
  message: string;
};

export function buildEnquiryMailto(data: EnquiryFields) {
  const subject = `Quote Request — ${data.name}`;
  const lines = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    data.projectType ? `Project type: ${data.projectType}` : null,
    data.material ? `Material needed: ${data.material}` : null,
    data.quantity ? `Quantity: ${data.quantity}` : null,
    data.deliveryLocation ? `Delivery location: ${data.deliveryLocation}` : null,
    '',
    'Additional requirements:',
    data.message,
  ].filter((l): l is string => l !== null);
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function validateEnquiry(data: Partial<EnquiryFields>) {
  const errors: Partial<Record<keyof EnquiryFields, string>> = {};
  if (!data.name?.trim()) errors.name = 'Required';
  if (!data.phone?.trim()) errors.phone = 'Required';
  if (!data.email?.trim()) errors.email = 'Required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Enter a valid email address';
  if (!data.message?.trim()) errors.message = 'Required';
  return errors;
}
