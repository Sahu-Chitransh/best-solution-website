// Navigation
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses', children: [
    { label: 'NEET Coaching (Indore)', subtitle: 'Medical & CUET Batches', href: '/neet-coaching-indore', color: '#00A3FF' },
    { label: 'IIT-JEE Coaching (Indore)', subtitle: 'JEE Main & Advanced', href: '/iit-jee-coaching-indore', color: '#FF9800' },
    { label: 'Foundation (6th–10th)', subtitle: 'Nurture & Pioneer', href: '/foundation-coaching-indore', color: '#2E7D32' },
    { label: 'Olympiad & IOQM', subtitle: 'NTSE, NSTSE & Math Olympiad', href: '/olympiad-coaching-indore', color: '#AD1457' },
  ]},
  { label: 'Admissions', href: '/admissions' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Results', href: '/results' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// Footer
export const FOOTER_EXPLORE = [
  [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Blog', href: '/blog' },
    { label: 'Gallery', href: '/gallery' },
  ],
  [
    { label: 'About', href: '/about' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Results', href: '/results' },
    { label: 'Contact', href: '/contact' },
  ],
];
