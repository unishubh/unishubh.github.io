import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, SEO_CONFIG } from './seoConfig.js';

export function buildStructuredDataGraph(tabId) {
  const page = SEO_CONFIG[tabId] || SEO_CONFIG.sip;

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/MFCalc2.png`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': page.isInfoPage ? 'WebPage' : 'WebApplication',
      '@id': `${page.canonical}#${page.isInfoPage ? 'webpage' : 'webapp'}`,
      name: page.appName,
      url: page.canonical,
      description: page.description,
      ...(page.isInfoPage
        ? {}
        : {
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            browserRequirements: 'Requires JavaScript',
            image: DEFAULT_OG_IMAGE,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
          }),
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        ...(page.id !== 'sip'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: page.navLabel,
                item: page.canonical,
              },
            ]
          : []),
      ],
    },
  ];

  if (page.faqs && page.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${page.canonical}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
