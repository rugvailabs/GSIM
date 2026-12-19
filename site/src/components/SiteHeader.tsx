'use client';

import {Button} from '@astryxdesign/core/Button';
import {Drawer} from '@astryxdesign/core/Drawer';
import {Icon} from '@astryxdesign/core/Icon';
import {TopNav, TopNavItem} from '@astryxdesign/core/TopNav';
import {VStack} from '@astryxdesign/core/VStack';
import Image from 'next/image';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {NAV_ITEMS, QUOTE_HREF} from '@/lib/nav';

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close the mobile drawer on navigation — adjusted during render (React's
  // documented pattern for "reset state when a prop changes"), not an
  // effect, so it takes effect on the same commit as the route change.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isMenuOpen) setIsMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[box-shadow,padding] duration-300 ${
        isScrolled ? 'border-border shadow-sm' : 'border-transparent'
      } bg-[#F6F3EC]/95 backdrop-blur-sm`}
    >
      <div className={`mx-auto max-w-[1600px] px-6 md:px-12 ${isScrolled ? 'py-2' : 'py-4'} transition-[padding] duration-300`}>
        <TopNav
          label="Primary"
          heading={
            <Link href="/" aria-label="GSIM Construction Materials — home" className="flex items-center">
              <Image
                src="/images/gs-infra-minerals-logo.webp"
                alt="GS Infra and Minerals"
                width={2170}
                height={725}
                className={`w-auto transition-[height] duration-300 ${isScrolled ? 'h-10' : 'h-14'}`}
                priority
              />
            </Link>
          }
          startContent={
            <div className="hidden lg:flex items-center gap-2">
              {NAV_ITEMS.map((item) => (
                <TopNavItem
                  key={item.href}
                  as={Link}
                  href={item.href}
                  label={item.label}
                  isSelected={pathname === item.href}
                />
              ))}
            </div>
          }
          endContent={
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <Button as={Link} href={QUOTE_HREF} variant="primary" label="Request a Quote" />
              </div>
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  isIconOnly
                  label="Open menu"
                  icon={<Icon icon="menu" />}
                  onClick={() => setIsMenuOpen(true)}
                />
              </div>
            </div>
          }
        />
      </div>

      <Drawer isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} label="Site navigation" side="end" padding={4}>
        <VStack gap={1} padding={2}>
          {NAV_ITEMS.map((item) => (
            <TopNavItem
              key={item.href}
              as={Link}
              href={item.href}
              label={item.label}
              size="lg"
              isSelected={pathname === item.href}
            />
          ))}
          <Button as={Link} href={QUOTE_HREF} variant="primary" label="Request a Quote" width="100%" />
        </VStack>
      </Drawer>
    </header>
  );
}
