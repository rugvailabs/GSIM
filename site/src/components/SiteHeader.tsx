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

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-shadow ${
        isScrolled ? 'border-border shadow-sm' : 'border-transparent'
      } bg-[#F6F3EC]/95 backdrop-blur-sm`}
    >
      <TopNav
        label="Primary"
        heading={
          <Link href="/" aria-label="GSIM Construction Materials — home" className="flex items-center">
            <Image src="/images/logo-gsim.png" alt="GSIM" width={160} height={108} className="h-11 w-auto" priority />
          </Link>
        }
        startContent={
          <div className="hidden lg:flex items-center gap-1">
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
          <div className="flex items-center gap-2">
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
