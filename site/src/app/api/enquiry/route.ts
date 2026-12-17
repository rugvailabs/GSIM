import {NextResponse} from 'next/server';

type EnquiryPayload = {
  name: string;
  phone: string;
  email: string;
  material: string;
  message: string;
};

function isValid(data: Partial<EnquiryPayload>): data is EnquiryPayload {
  return Boolean(
    data.name?.trim() &&
      data.phone?.trim() &&
      data.email?.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) &&
      data.message?.trim(),
  );
}

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ok: false, error: 'Invalid request body.'}, {status: 400});
  }

  if (!isValid(body)) {
    return NextResponse.json({ok: false, error: 'Please complete all required fields with a valid email.'}, {status: 422});
  }

  // Email delivery integration (e.g. Resend/SMTP) is pending credentials — see DESIGN.md.
  // Validated enquiries are accepted here; wiring actual delivery is a configuration
  // step, not a code change, once a provider is confirmed.
  console.log('[enquiry] received', {name: body.name, phone: body.phone, email: body.email, material: body.material});

  return NextResponse.json({ok: true});
}
