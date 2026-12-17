export type NavItem = {label: string; href: string};

export const NAV_ITEMS: NavItem[] = [
  {label: 'Home', href: '/'},
  {label: 'About GSIM', href: '/about'},
  {label: 'Material Solutions', href: '/materials'},
  {label: 'Industries We Serve', href: '/industries'},
  {label: 'Our Capabilities', href: '/capabilities'},
  {label: 'Projects & Applications', href: '/projects'},
  {label: 'Contact', href: '/contact'},
];

// Points at the homepage enquiry section until a standalone /contact page exists.
export const QUOTE_HREF = '/#enquiry';
