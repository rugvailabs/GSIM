'use client';

import Image from 'next/image';
import Link from 'next/link';
import {CurrentYear} from '@/components/CurrentYear';
import {NAV_ITEMS} from '@/lib/nav';
import {mailHref, mapsHref, telHref, whatsappHref, SITE} from '@/lib/site-config';

export function SiteFooter() {
  return (
    <footer className="bg-[#01295B] text-white">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.5fr_1fr_1.1fr]">
          <div className="max-w-sm">
            <div className="inline-block bg-white p-3">
              <Image
                src="/images/gs-infra-minerals-logo.webp"
                alt="GS Infra and Minerals"
                width={2170}
                height={725}
                className="h-14 w-auto md:h-16"
              />
            </div>
            <p className="mt-6 font-heading text-xl tracking-tight text-white md:text-2xl">{SITE.tagline}</p>
            <p className="mt-3 text-sm text-white/55">{SITE.companyLegalName}</p>
          </div>

          <nav aria-label="Footer">
            <span className="text-sm uppercase tracking-[0.2em] text-white/50">Navigate</span>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] text-white/80 hover:text-[#F9AB10] hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <span className="text-sm uppercase tracking-[0.2em] text-white/50">Get in Touch</span>
            <dl className="mt-5 flex flex-col gap-4 text-[0.9375rem]">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-white/40">Phone</dt>
                <dd className="mt-1">
                  <a href={telHref(SITE.phonePrimary)} className="text-white/90 hover:text-[#F9AB10]">
                    {SITE.phonePrimary}
                  </a>
                  <span className="text-white/40"> · </span>
                  <a href={telHref(SITE.phoneSecondary)} className="text-white/90 hover:text-[#F9AB10]">
                    {SITE.phoneSecondary}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-white/40">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={whatsappHref("Hi GSIM, I'd like to enquire about bulk construction materials.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#F9AB10]"
                  >
                    Chat on WhatsApp
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-white/40">Email</dt>
                <dd className="mt-1">
                  <a href={mailHref(SITE.email)} className="text-white/90 hover:text-[#F9AB10]">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-white/40">Address</dt>
                <dd className="mt-1">
                  <a
                    href={mapsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#F9AB10]"
                  >
                    {SITE.address.line1}
                    <br />
                    {SITE.address.line2}
                    <br />
                    {SITE.address.line3}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <span>
            © <CurrentYear /> {SITE.companyLegalName}. All rights reserved.
          </span>
          <span>Bulk construction material supply for houses, villas, gated communities, apartments &amp; commercial developments.</span>
        </div>
        <div className="mt-4 text-xs text-white/40">
          Developed by{' '}
          <a
            href="https://antelspark.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-[#F9AB10] hover:underline underline-offset-4"
          >
            Antelspark Pvt Ltd
          </a>
        </div>
      </div>
    </footer>
  );
}
