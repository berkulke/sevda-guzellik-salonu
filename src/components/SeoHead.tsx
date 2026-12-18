import { createContext, useContext, useEffect } from 'react';
import { SALON_INFO, ServiceFaq } from '../data/salonData';

export interface SeoCollectedData {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string;
  ogImage: string;
  jsonLd: string;
}

export const SeoSsrContext = createContext<{
  onCollect?: (data: SeoCollectedData) => void;
}>({});

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  image?: string;
  faqs?: ServiceFaq[];
  serviceName?: string;
}

const DEFAULT_KEYWORDS =
  'Sevda Güzellik Salonu, Gaziantep Güzellik Salonu, Şahinbey Güzellik Salonu, UMEX Plus Alexandrite Hibrit Lazer, Lazer Epilasyon Gaziantep, Medikal Cilt Bakımı, Bölgesel İncelme, Microblading Kıl Tekniği Kaş, Protez Tırnak, Kirpik Lifting, İpek Kirpik';

export function buildSeoPayload({
  title,
  description,
  path,
  keywords,
  image,
  faqs,
  serviceName,
}: SeoHeadProps): SeoCollectedData {
  const canonicalUrl = `https://sevdaguzelliksalonu.com${path === '/' ? '/' : path}`;
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `https://sevdaguzelliksalonu.com${image}`
    : 'https://sevdaguzelliksalonu.com/images/hero-sevda.jpg';

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BeautySalon',
      '@id': 'https://sevdaguzelliksalonu.com/#salon',
      name: SALON_INFO.brandName,
      url: 'https://sevdaguzelliksalonu.com/',
      image: 'https://sevdaguzelliksalonu.com/images/hero-sevda.jpg',
      logo: 'https://sevdaguzelliksalonu.com/icon-512.png',
      telephone: SALON_INFO.phoneDisplay,
      email: SALON_INFO.email,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SALON_INFO.address,
        addressLocality: 'Şahinbey',
        addressRegion: 'Gaziantep',
        addressCountry: 'TR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 37.0585,
        longitude: 37.3792,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:30',
          closes: '20:30',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday'],
          opens: '11:00',
          closes: '18:00',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '380',
      },
      sameAs: [SALON_INFO.instagram],
    },
  ];

  if (serviceName) {
    graph.push({
      '@type': 'Service',
      name: serviceName,
      provider: {
        '@id': 'https://sevdaguzelliksalonu.com/#salon',
      },
      areaServed: {
        '@type': 'City',
        name: 'Gaziantep',
      },
      description,
      url: canonicalUrl,
    });
  }

  if (path !== '/') {
    const items: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Ana Sayfa',
        item: 'https://sevdaguzelliksalonu.com/',
      },
    ];
    if (serviceName) {
      items.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Hizmetlerimiz',
          item: 'https://sevdaguzelliksalonu.com/hizmetler',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: serviceName,
          item: canonicalUrl,
        }
      );
    } else {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: title.split('|')[0].trim(),
        item: canonicalUrl,
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    title,
    description,
    canonicalUrl,
    keywords: keywords || DEFAULT_KEYWORDS,
    ogImage,
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    }),
  };
}

/**
 * Her sayfa (özellikle Google Ads açılış sayfaları ve SSR prerender) için benzersiz
 * Title, Meta Description, Canonical URL, OpenGraph ve Schema.org JSON-LD yönetir.
 */
export function SeoHead(props: SeoHeadProps) {
  const ssrCtx = useContext(SeoSsrContext);
  const payload = buildSeoPayload(props);

  if (ssrCtx.onCollect) {
    ssrCtx.onCollect(payload);
  }

  useEffect(() => {
    document.title = payload.title;

    const setMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        if (property) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', payload.description);
    setMeta('keywords', payload.keywords);
    setMeta('og:title', payload.title, true);
    setMeta('og:description', payload.description, true);
    setMeta('og:url', payload.canonicalUrl, true);
    setMeta('og:type', 'website', true);
    setMeta('og:site_name', SALON_INFO.brandName, true);
    setMeta('og:locale', 'tr_TR', true);
    setMeta('og:image', payload.ogImage, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', payload.title);
    setMeta('twitter:description', payload.description);
    setMeta('twitter:image', payload.ogImage);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', payload.canonicalUrl);

    const existingScript = document.getElementById('sevda-jsonld');
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.id = 'sevda-jsonld';
    script.type = 'application/ld+json';
    script.text = payload.jsonLd;
    document.head.appendChild(script);
  }, [payload.title, payload.description, payload.keywords, payload.canonicalUrl, payload.ogImage, payload.jsonLd]);

  return null;
}
