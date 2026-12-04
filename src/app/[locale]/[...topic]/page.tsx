import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTopic, topicAlternates } from '@/data/topics';
import { getPlaceDetails, type GuideLocale } from '@/data/nearby';
import TopicPage from '@/components/TopicPage';

// Render the registered topic directly on the Worker. Unknown slugs still use notFound().
export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; topic: string[] }>;
}): Promise<Metadata> {
  const { locale, topic } = await params;
  const slug = topic.join('/');
  const tpc = getTopic(slug);
  if (!tpc) return {};
  const content = tpc[locale as 'el' | 'en' | 'zh'];
  const self = `https://pylibridge.com/${locale}/${slug}`;
  const alternates = topicAlternates(slug, locale);
  const description = content.intro.slice(0, 160);
  const place = getPlaceDetails(tpc, locale as GuideLocale);

  return {
    title: content.metaTitle,
    description,
    alternates: {
      canonical: self,
      languages: alternates,
    },
    openGraph: {
      title: content.metaTitle,
      description,
      url: self,
      siteName: 'Pyli Bridge Guide',
      locale: locale === 'el' ? 'el_GR' : locale === 'zh' ? 'zh_CN' : 'en_US',
      type: 'article',
      ...(place?.image && { images: [{ url: place.image, alt: place.names[locale as GuideLocale] }] }),
    },
  };
}

export default async function TopicRoute({
  params,
}: {
  params: Promise<{ locale: string; topic: string[] }>;
}) {
  const { locale, topic } = await params;
  const slug = topic.join('/');
  const tpc = getTopic(slug);
  if (!tpc) notFound();
  setRequestLocale(locale);
  return <TopicPage slug={slug} locale={locale} />;
}
