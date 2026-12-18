import { PlaceVisit } from './PlaceVisit';
import { getVisitFacts } from '@/data/place-facts';
import Image from 'next/image';
import { getPlaceDetails, type GuideLocale } from '@/data/nearby';
import { PlaceReviews, placeLabels } from './PlacePanel';
import { MAPS_URL } from '@/lib/site';
import Header from './Header';
import Footer from './Footer';
import { getTopic, CATEGORY_LABELS } from '@/data/topics';
import type { TopicCategory } from '@/data/types';
import { notFound } from 'next/navigation';
import {
  BRIDGE_ACCESS_REVIEWED_DATE,
  buildWebPageJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  SITE_URL,
} from '@/lib/site';

export default function TopicPage({ slug, locale }: { slug: string; locale: string }) {
  const topic = getTopic(slug);
  if (!topic) notFound();
  const lang = locale as GuideLocale;
  const labels = placeLabels[lang];
  const c = topic[lang];
  const place = getPlaceDetails(topic, lang);
  const facts = place && getVisitFacts(place.slug, lang);
  const legacy = place?.legacy;
  const faq = legacy ? [
    ...c.faq,
    legacy.faq,
    {
      q: { en: 'Where should I take a photograph?', el: 'Από πού να φωτογραφίσω;', zh: '在哪个位置取景？' }[lang],
      a: legacy.photo,
    },
  ] : c.faq;
  const bridgeGuide = slug === 'history/pyli-bridge' || topic.category === 'transport';
  const arrivalGuide = slug === 'getting-there';
  const cat = CATEGORY_LABELS[topic.category as TopicCategory];
  const catLabel = cat?.[locale as 'el' | 'en' | 'zh'] ?? '';

  const self = `${SITE_URL}/${locale}/${slug}`;
  const home = `${SITE_URL}/${locale}`;
  const breadcrumb = [
    { name: locale === 'el' ? 'Αρχική' : locale === 'zh' ? '首页' : 'Home', url: home },
    { name: catLabel, url: `${home}/#${topic.category}` },
    { name: c.h1, url: self },
  ];

  const pageData = buildWebPageJsonLd({
    locale,
    url: self,
    title: c.metaTitle,
    description: c.intro,
    reviewedDate: arrivalGuide ? BRIDGE_ACCESS_REVIEWED_DATE : undefined,
  });
  if (place) {
    delete pageData.datePublished;
    delete pageData.dateModified;
    delete pageData.primaryImageOfPage;
    pageData.about = {
      '@type': 'TouristAttraction',
      '@id': `${self}#attraction`,
      name: place.names[lang],
      address: { '@type': 'PostalAddress', addressLocality: place.area[lang], addressRegion: 'Thessaly', addressCountry: 'GR' },
      hasMap: place.map,
      ...(place.image && { image: `${SITE_URL}${place.image}` }),
    };
  }
  const jsonLd = [
    pageData,
    buildBreadcrumbJsonLd(breadcrumb),
    buildFaqJsonLd(faq),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header solid={arrivalGuide} />
      <main>
        <section className={`max-w-3xl mx-auto px-4 pb-4 ${arrivalGuide || place?.slug === "agia-paraskevi-neraidochori" ? "pt-24" : "pt-8"}`}>
          <nav aria-label="Breadcrumb" className="text-sm text-[color:var(--text-secondary, #555)] mb-4">
            {breadcrumb.map((b, i) => (
              <span key={b.url}>
                {i > 0 && <span className="mx-2">/</span>}
                {i === breadcrumb.length - 1 ? (
                  <span>{b.name}</span>
                ) : (
                  <a href={b.url} className="underline hover:opacity-80">
                    {b.name}
                  </a>
                )}
              </span>
            ))}
          </nav>
          <h1 className="text-3xl font-bold">{c.h1}</h1>
          <p className="mt-4 text-lg leading-relaxed">{facts?.tagline ?? c.intro}</p>
          {facts && <p className="mt-3 leading-relaxed">{facts.hours}</p>}
          {place && place.slug !== "agia-paraskevi-neraidochori" && <a className="block mt-3 underline" href={place.map}>{labels.readReviews}</a>}
          {place && <a className="inline-block underline mt-3" href={place.map}>{labels.map} · {place.names[lang]}</a>}
          {place?.image && (
            <figure className="mt-4">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <Image src={place.image} alt={place.names[lang]} fill sizes="(max-width: 768px) 100vw, 736px" className="object-cover" />
              </div>
              {place.source && <figcaption className="mt-2 text-sm"><a href={place.photoSource ?? place.source} className="underline">{labels.photo} · {place.credit ?? "Ela Meteora Trikala"}</a>{place.photoLicense && <> · <a className="underline" href={place.photoLicense}>CC BY-SA 4.0</a></>}</figcaption>}
            </figure>
          )}
        </section>

        {place && <PlaceVisit place={place} content={c} locale={lang} />}
        {bridgeGuide && (
          <section className="max-w-3xl mx-auto px-4 py-6">
            <h2 className="text-2xl font-semibold mb-3">{labels.basics}</h2>
            <p>{labels.bridgeManager}</p>
            <p className="my-2">{labels.bridgeAccess}</p>
            <a href={MAPS_URL} className="underline">{labels.map}</a>
          </section>
        )}

        {!place && <section className="max-w-3xl mx-auto px-4 py-6 space-y-8">
          {c.sections.map((s) => (
            <article key={s.id} id={s.id}>
              <h2 className="text-2xl font-semibold mb-2">{s.title}</h2>
              <p className="leading-relaxed">{s.body}</p>
              {s.source && (
                <a href={s.source.href} className="mt-2 inline-block underline">
                  {s.source.label}
                </a>
              )}
            </article>
          ))}
        </section>}

        {bridgeGuide && <PlaceReviews locale={lang} />}

        <section className="max-w-3xl mx-auto px-4 py-6" id="faq">
          <h2 className="text-2xl font-semibold mb-4">
            {locale === 'el' ? 'Συχνές ερωτήσεις' : locale === 'zh' ? '常见问题' : 'Frequently asked questions'}
          </h2>
          <div className="space-y-3">
            {faq.map((f, i) => (
              <details key={i} className="border rounded-lg p-3">
                <summary className="font-medium cursor-pointer">{f.q}</summary>
                <p className="mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {topic.related.length > 0 && (
          <section className="max-w-3xl mx-auto px-4 py-6" id="related">
            <h2 className="text-2xl font-semibold mb-4">
              {locale === 'el' ? 'Σχετικές σελίδες' : locale === 'zh' ? '相关页面' : 'Related pages'}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.related.map((rel) => {
                const rt = getTopic(rel);
                if (!rt) return null;
                const rc = rt[locale as 'el' | 'en' | 'zh'];
                return (
                  <li key={rel}>
                    <a
                      href={`/${locale}/${rel}`}
                      className="block border rounded-lg p-3 hover:bg-[color:var(--bg-secondary,#f4f4f4)]"
                    >
                      {rc.h1}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {slug !== "nearby-attractions" && <section className="max-w-3xl mx-auto px-4 py-6">
          <a href={`/${locale}/nearby-attractions`} className="underline">{CATEGORY_LABELS.nearby[lang]}</a>
        </section>}

        {!place && <section className="max-w-3xl mx-auto px-4 py-6">
          <p className="text-sm text-[color:var(--text-secondary,#555)]">
            {arrivalGuide ? (
              <a href={`/${locale}`} className="underline">{breadcrumb[0].name}</a>
            ) : locale === 'el' ? (
              <>
                Ανεξάρτητος, μη κερδοσκοπικός οδηγός ταξιδιού. Πληροφορίες επαληθεύτηκαν τον Οκτώβριο 2026 από
                δημόσιες πηγές (Γεώπαρκο Μετεώρων–Πύλης, Visit Thessaly). Ώρες, μενού και τιμές μπορεί να αλλάζουν —
                επιβεβαιώστε με την επιχείρηση.{' '}
                <a href={`/${locale}`} className="underline">
                  Επιστροφή στην αρχική σελίδα
                </a>
                .
              </>
            ) : locale === 'zh' ? (
              <>
                本站是独立、非营利的旅行指南。信息于 2026 年 10 月依据公开来源（梅黛奥拉–皮利地质公园、Visit
                Thessaly）核对。开放时间、菜单与价格可能变动，请以商家实际为准。{' '}
                <a href={`/${locale}`} className="underline">
                  返回首页
                </a>
                。
              </>
            ) : (
              <>
                An independent, non-profit travel guide. Information verified October 2026 from public
                sources (Meteora–Pyli Geopark, Visit Thessaly). Hours, menus and prices may change — confirm
                with the venue.{' '}
                <a href={`/${locale}`} className="underline">
                  Back to the home page
                </a>
                .
              </>
            )}
          </p>
        </section>}
      </main>
      <Footer />
    </>
  );
}
