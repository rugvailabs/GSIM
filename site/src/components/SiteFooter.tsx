'use client';

import Image from 'next/image';
import Link from 'next/link';
import {CurrentYear} from '@/components/CurrentYear';
import {NAV_ITEMS} from '@/lib/nav';
import {mailHref, mapsHref, telHref, SITE} from '@/lib/site-config';

export function SiteFooter() {
  return (
    <footer className="bg-[#01295B] text-white">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <Image src="/images/logo-gsim.png" alt="GSIM" width={160} height={108} className="h-11 w-auto" />
            <p className="mt-5 text-sm uppercase tracking-[0.2em] text-white/60">{SITE.tagline}</p>
            <p className="mt-3 text-sm text-white/50">{SITE.companyLegalName}</p>
          </div>

          <nav aria-label="Footer">
            <span className="text-sm text-white/50">Navigate</span>
            <ul className="mt-4 flex flex-col gap-3">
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
            <span className="text-sm text-white/50">Get in Touch</span>
            <div className="mt-4 flex flex-col gap-2 text-[0.9375rem] text-white/85">
              <a href={telHref(SITE.phonePrimary)} className="hover:text-[#F9AB10]">
                {SITE.phonePrimary}
              </a>
              <a href={telHref(SITE.phoneSecondary)} className="hover:text-[#F9AB10]">
                {SITE.phoneSecondary}
              </a>
              <a href={mailHref(SITE.email)} className="hover:text-[#F9AB10]">
                {SITE.email}
              </a>
              <a
                href={mapsHref(SITE.address.full)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F9AB10]"
              >
                {SITE.address.line1}
                <br />
                {SITE.address.line2}
                <br />
                {SITE.address.line3}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <span>
            © <CurrentYear /> {SITE.companyLegalName}. All rights reserved.
          </span>
          <span>Bulk construction material supply for houses, villas, gated communities, apartments &amp; commercial developments.</span>
        </div>
      </div>
    </footer>
  );
}
