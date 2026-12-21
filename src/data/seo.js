import blogData from '../content/blog.json';
import starTestData from '../content/starTest.json';
import { HOME_FAQS, LANDING_PAGE_MAP } from './landingPages';

export const SITE_URL = 'https://www.bestsolution.ac.in';
export const SITE_NAME = 'Best Solution Coaching Classes';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;
export const LOGO_URL = `${SITE_URL}/images/jee/Best_Solution_LOGO.png`;

export function parsePostDateToISO(dateStr) {
  if (!dateStr) return undefined;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().split('T')[0];
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Best Solution Coaching Indore',
    url: `${SITE_URL}/`,
    logo: LOGO_URL,
    image: DEFAULT_OG_IMAGE,
    description:
      'Premier coaching institute in Vijay Nagar, Indore for IIT-JEE, NEET, Olympiads, NTSE, Foundation (Class 6–12), and CCG since 2010.',
    foundingDate: '2010',
    telephone: '+91-9425959956',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-9425959956',
        contactType: 'admissions',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-731-4080896',
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '18/19 Sayaji Square, Near Hotel Park, Vijay Nagar',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      postalCode: '452010',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 22.7537924,
      longitude: 75.8878954,
    },
    hasMap: 'https://maps.app.goo.gl/ewFXjaazTKUtD4Hs9',
    areaServed: [
      { '@type': 'City', name: 'Indore' },
      { '@type': 'State', name: 'Madhya Pradesh' },
      { '@type': 'Country', name: 'India' },
    ],
    sameAs: [
      'https://instagram.com/bestsolutionindore',
      'https://maps.app.goo.gl/ewFXjaazTKUtD4Hs9',
    ],
  };
}

function getBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function getFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function getRouteSEO(rawPathname = '/') {
  const cleanPath =
    rawPathname === '/' ? '/' : rawPathname.replace(/\/+$/, '') || '/';

  // Static core routes
  const staticRoutes = {
    '/': {
      title: 'Best Solution Coaching Classes · IIT-JEE & NEET Coaching in Vijay Nagar, Indore',
      description:
        'Best Solution Coaching Classes, Vijay Nagar Indore — expert IIT-JEE, NEET, Olympiad, NTSE, Foundation (Class 6–12) & CCG coaching since 2010. Book a free demo class.',
      ogType: 'website',
      schemas: [
        getOrganizationSchema(),
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          inLanguage: 'en-IN',
        },
        getFaqSchema(HOME_FAQS),
      ],
    },
    '/about': {
      title: 'About Us — Trusted Coaching in Indore Since 2010 | Best Solution',
      description:
        'Founded in 2010 in Vijay Nagar, Indore by dedicated educators. 3,800+ students trained, 77% selection ratio in Pinnacle batch, and AIR 1833 in JEE Advanced 2025.',
      schemas: [
        getOrganizationSchema(),
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About', url: `${SITE_URL}/about` },
        ]),
      ],
    },
    '/courses': {
      title: 'IIT-JEE, NEET & Foundation Courses in Indore | Best Solution Classes',
      description:
        'Explore classroom programs for Class 6–12 & Droppers in Vijay Nagar, Indore: Medical (NEET/CUET), Engineering (IIT-JEE/BITSAT), Foundation, Olympiads & Boards.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Courses', url: `${SITE_URL}/courses` },
        ]),
      ],
    },
    '/admissions': {
      title: 'Admissions 2026–27 | IIT-JEE, NEET & Foundation · Indore',
      description:
        'Apply for 2026–27 batches at Best Solution Coaching Classes, Vijay Nagar, Indore. Book a free demo class, diagnostic test, and parent counselling session.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Admissions', url: `${SITE_URL}/admissions` },
        ]),
      ],
    },
    '/results': {
      title: 'Verified IIT-JEE & NEET Results | Best Solution Indore',
      description:
        'See verified student ranks from Best Solution Coaching Classes, Vijay Nagar, Indore — AIR 1833 in JEE Advanced 2025, 99.48%ile in JEE Main, and 620/720 in NEET 2024.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Results', url: `${SITE_URL}/results` },
        ]),
      ],
    },
    '/testimonials': {
      title: 'Student & Parent Reviews | Best Solution Coaching Indore',
      description:
        'Read real reviews and rank journeys from students and parents of Best Solution Coaching Classes in Vijay Nagar, Indore.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Testimonials', url: `${SITE_URL}/testimonials` },
        ]),
      ],
    },
    '/gallery': {
      title: 'Campus & Student Life Gallery | Best Solution Indore',
      description:
        'Photos, updates, toppers celebrations, and classroom highlights from Best Solution Coaching Classes, Vijay Nagar, Indore.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Gallery', url: `${SITE_URL}/gallery` },
        ]),
      ],
    },
    '/blog': {
      title: 'IIT-JEE, NEET, Board & Exam Guides | Best Solution Blog',
      description:
        'Expert preparation tips, NEET/JEE strategies, exam news, cutoffs, and parent guides written by Best Solution mentors in Vijay Nagar, Indore.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Blog', url: `${SITE_URL}/blog` },
        ]),
      ],
    },
    '/contact': {
      title: 'Contact Us — Vijay Nagar, Indore Campus | Best Solution Classes',
      description:
        'Visit Best Solution Coaching Classes at 18/19 Sayaji Square, Near Hotel Park, Vijay Nagar, Indore 452010. Call 94259 59956 or 0731-4080896 for admissions.',
      schemas: [
        getOrganizationSchema(),
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Contact', url: `${SITE_URL}/contact` },
        ]),
      ],
    },
    '/star-test': {
      title: 'STAR Scholarship Test 2027 — Up to 90% Scholarship | Indore',
      description:
        'Free registration for Best Solution STAR Scholarship Test 2027 in Vijay Nagar, Indore. Class 6–11 students can win up to 90% tuition scholarship & ₹2 Lakh cash awards.',
      image: `${SITE_URL}${starTestData.images?.posterCard || '/images/og-image.jpg'}`,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'STAR Scholarship Test', url: `${SITE_URL}/star-test` },
        ]),
      ],
    },
    '/scholarship': {
      title: 'STAR Scholarship Test 2027 — Up to 90% Scholarship | Indore',
      description:
        'Free registration for Best Solution STAR Scholarship Test 2027 in Vijay Nagar, Indore. Class 6–11 students can win up to 90% tuition scholarship & ₹2 Lakh cash awards.',
      canonical: `${SITE_URL}/star-test`,
      robots: 'noindex, follow',
    },
    '/privacy-policy': {
      title: 'Privacy Policy | Best Solution Coaching Classes, Indore',
      description:
        'Read how Best Solution Coaching Classes, Vijay Nagar, Indore collects, protects, and uses student and parent enquiry information.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Privacy Policy', url: `${SITE_URL}/privacy-policy` },
        ]),
      ],
    },
    '/terms-and-conditions': {
      title: 'Terms & Conditions | Best Solution Coaching Classes, Indore',
      description:
        'Terms and conditions governing website usage, admissions enquiries, scholarships, and classroom enrollment at Best Solution Coaching Classes, Indore.',
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Terms & Conditions', url: `${SITE_URL}/terms-and-conditions` },
        ]),
      ],
    },
    '/404': {
      title: 'Page Not Found (404) | Best Solution Coaching Classes, Indore',
      description: 'The requested page could not be found. Browse our IIT-JEE, NEET, and Foundation coaching programs in Vijay Nagar, Indore.',
      robots: 'noindex, follow',
      canonical: `${SITE_URL}/`,
    },
  };

  if (staticRoutes[cleanPath]) {
    const meta = staticRoutes[cleanPath];
    return {
      title: meta.title,
      description: meta.description,
      canonical: meta.canonical || `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`,
      ogType: meta.ogType || 'website',
      image: meta.image || DEFAULT_OG_IMAGE,
      robots: meta.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      schemas: meta.schemas || [],
    };
  }

  // Dedicated Indore SEO Landing Pages
  const slug = cleanPath.replace(/^\//, '');
  if (LANDING_PAGE_MAP[slug]) {
    const lp = LANDING_PAGE_MAP[slug];
    return {
      title: lp.metaTitle,
      description: lp.metaDescription,
      canonical: `${SITE_URL}/${lp.slug}`,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: lp.courseName,
          description: lp.courseDescription,
          url: `${SITE_URL}/${lp.slug}`,
          provider: {
            '@type': 'EducationalOrganization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            sameAs: `${SITE_URL}/`,
          },
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'onsite',
            location: {
              '@type': 'Place',
              name: SITE_NAME,
              address: {
                '@type': 'PostalAddress',
                streetAddress: '18/19 Sayaji Square, Near Hotel Park, Vijay Nagar',
                addressLocality: 'Indore',
                addressRegion: 'Madhya Pradesh',
                postalCode: '452010',
                addressCountry: 'IN',
              },
            },
          },
        },
        getFaqSchema(lp.faqs),
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Courses', url: `${SITE_URL}/courses` },
          { name: lp.navLabel, url: `${SITE_URL}/${lp.slug}` },
        ]),
      ],
    };
  }

  // Blog Post routes (/blog/:slug or legacy /blog/:id)
  if (cleanPath.startsWith('/blog/')) {
    const param = cleanPath.replace('/blog/', '');
    const post = (blogData.posts || []).find(
      (p) => p.slug === param || String(p.id) === String(param)
    );
    if (post) {
      const canonical = `${SITE_URL}/blog/${post.slug}`;
      const isExternal = /^https?:\/\//i.test(post.image || '');
      const fullImageUrl = !post.image
        ? DEFAULT_OG_IMAGE
        : isExternal
          ? post.image
          : `${SITE_URL}${post.image.replace(/\.(png|jpe?g)$/i, '.webp')}`;
      const datePublished = parsePostDateToISO(post.date);
      return {
        title: `${post.title} | Best Solution Blog`,
        description: post.snippet || `${post.title} — insights from Best Solution Coaching Classes, Indore.`,
        canonical,
        ogType: 'article',
        image: fullImageUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.snippet,
            image: fullImageUrl,
            datePublished,
            dateModified: datePublished,
            author: {
              '@type': 'Person',
              name: post.author || 'Best Solution Faculty',
              jobTitle: post.authorRole || 'Senior Coaching Mentor',
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              logo: {
                '@type': 'ImageObject',
                url: LOGO_URL,
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': canonical,
            },
          },
          getBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Blog', url: `${SITE_URL}/blog` },
            { name: post.title, url: canonical },
          ]),
        ],
      };
    }
  }

  // Fallback for unknown paths (avoid false indexing)
  return {
    title: 'Page Not Found | Best Solution Coaching Classes, Indore',
    description: 'This page does not exist. Explore IIT-JEE, NEET, and Foundation coaching in Vijay Nagar, Indore.',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    robots: 'noindex, follow',
    schemas: [],
  };
}

export function getPrerenderRoutes() {
  const staticPaths = [
    '/',
    '/about',
    '/courses',
    '/admissions',
    '/results',
    '/testimonials',
    '/gallery',
    '/blog',
    '/contact',
    '/star-test',
    '/privacy-policy',
    '/terms-and-conditions',
  ];
  const landingPaths = Object.keys(LANDING_PAGE_MAP).map((s) => `/${s}`);
  const blogPaths = (blogData.posts || []).map((p) => `/blog/${p.slug}`);
  return [...staticPaths, ...landingPaths, ...blogPaths];
}
