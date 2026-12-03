export interface NavLinkItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Services', href: '/services', hasMegaMenu: true },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
];

export const FOOTER_COLUMNS = {
  company: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Custom Websites', href: '/services/custom-website-development' },
    { label: 'Web Apps', href: '/services/web-app-development' },
    { label: 'UI/UX Design', href: '/services/ui-ux-design' },
    { label: 'Motion & Interaction', href: '/services/motion-interaction-design' },
    { label: 'E-commerce', href: '/services/ecommerce-development' },
    { label: 'Performance & SEO', href: '/services/performance-seo-optimization' },
  ],
  work: [
    { label: 'All Case Studies', href: '/work' },
    { label: 'Northbridge College', href: '/work/northbridge-college' },
    { label: 'Oakridge Portal', href: '/work/oakridge-school-portal' },
    { label: 'Kinetix Store', href: '/work/kinetix-store' },
    { label: 'PulseOps Cloud', href: '/work/pulseops-dashboard' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

export const STUDIO_INFO = {
  name: 'Cloud Stack',
  email: 'hello@cloudstack.studio',
  phone: '+1 (415) 890-4420',
  address: '548 Market St, San Francisco, CA',
  hours: 'Mon–Fri · 9:00 AM – 6:00 PM PT',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ],
};
