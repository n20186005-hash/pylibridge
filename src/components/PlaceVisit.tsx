import type { ReactNode } from 'react';
import type { GuideLocale, getPlaceDetails } from '@/data/nearby';
import type { TopicContent } from '@/data/types';
import { getVisitFacts } from '@/data/place-facts';
import { PlaceAbout, PlaceBasics, PlaceReviews, placeLabels } from './PlacePanel';

type Place = NonNullable<ReturnType<typeof getPlaceDetails>>;

const labels = {
  en: {
    explore: 'Discover the site', tips: 'Visit tips', features: 'Highlights', hours: 'Opening hours',
    tickets: 'Tickets and admission', transport: 'Getting there', story: 'History and what to see', notices: 'Before you go',
    photography: 'Photo spots', stay: 'Where to stay', location: 'Address and directions',
    hoursLink: 'Published hours and access', ticketsLink: 'Admission information',
    outside: 'Keep to the open public approach. After rain take your time on wet stone and leave room for other visitors.',
    indoor: 'Use the visitor entrance and ask about step-free access before setting out if you need it.',
    worship: 'Give services space, keep shoulders and knees covered and follow the venue’s photography signs.',
    mountain: 'Bring water and layers, save an offline map and set a turnaround time before leaving the road.',
    valleyBase: 'Stay in Pyli for the bridge and river valley. Elati or Pertouli work better for an early start in the mountains.',
    terrainTransport: 'Plan the final approach using this destination’s map link. Arrange your return before leaving town for a mountain stop.',
  },
  el: {
    explore: 'Ανακαλύψτε τον χώρο', tips: 'Συμβουλές επίσκεψης', features: 'Τι ξεχωρίζει', hours: 'Ωράριο',
    tickets: 'Εισιτήρια και είσοδος', transport: 'Πρόσβαση', story: 'Ιστορία και σημεία ενδιαφέροντος', notices: 'Πριν ξεκινήσετε',
    photography: 'Σημεία φωτογράφισης', stay: 'Διαμονή', location: 'Διεύθυνση και οδηγίες',
    hoursLink: 'Δημοσιευμένο ωράριο και πρόσβαση', ticketsLink: 'Πληροφορίες εισόδου',
    outside: 'Μείνετε στην ανοιχτή δημόσια πρόσβαση. Μετά τη βροχή προσέξτε στις βρεγμένες πέτρες και αφήστε χώρο στους άλλους επισκέπτες.',
    indoor: 'Μπείτε από την είσοδο επισκεπτών και ενημερωθείτε για πρόσβαση χωρίς σκαλιά αν τη χρειάζεστε.',
    worship: 'Σεβαστείτε τις ακολουθίες, καλύψτε ώμους και γόνατα και ακολουθήστε τη σήμανση για φωτογραφίες.',
    mountain: 'Πάρτε νερό και ρούχα σε στρώσεις, κατεβάστε χάρτη και ορίστε ώρα επιστροφής πριν φύγετε από τον δρόμο.',
    valleyBase: 'Μείνετε στην Πύλη για το γεφύρι και την κοιλάδα ή στην Ελάτη και το Περτούλι για πρωινό ξεκίνημα στο βουνό.',
    terrainTransport: 'Χρησιμοποιήστε την πινέζα για το τελευταίο τμήμα. Οργανώστε την επιστροφή πριν φύγετε από τον οικισμό για το βουνό.',
  },
  zh: {
    explore: '探索景点', tips: '游览建议', features: '景区特色', hours: '开放时间',
    tickets: '门票价格', transport: '交通方式', story: '历史、建筑与看点', notices: '游览须知',
    photography: '拍照机位', stay: '住宿建议', location: '地址与地图',
    hoursLink: '查看开放与通行公告', ticketsLink: '查看入场或票价信息',
    outside: '沿开放的公共路段走。雨后在湿石面上放慢脚步，停留拍照时给同行者让出通道。',
    indoor: '从游客入口进入。有无台阶通行需求时，出发前向场馆问清可走的入口。',
    worship: '礼拜时放轻脚步，衣物遮住肩膀和膝盖，入内依标识拍照。',
    mountain: '带水和可增减的衣物，把地图下载到手机，离开公路前设好最晚折返时间。',
    valleyBase: '主要看皮利石桥和河谷可住皮利，想一早进山区可住埃拉蒂或佩尔图利。',
    terrainTransport: '最后一段按本页的景点点位走。如果接下来要上山，离开镇村前先安排好返程交通。',
  },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="max-w-3xl mx-auto px-4 py-6 space-y-3">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function PlaceVisit({ place, content, locale }: { place: Place; content: TopicContent; locale: GuideLocale }) {
  const facts = getVisitFacts(place.slug, locale);
  const itinerary = place.guide ?? place.legacy;
  if (!facts || !itinerary) return null;
  const t = labels[locale];
  const p = placeLabels[locale];
  const byId = Object.fromEntries(content.sections.map((section) => [section.id, section.body]));
  const notices = place.kind === 'faith' ? t.worship : place.kind === 'museum' ? t.indoor : place.kind === 'outdoor' ? t.mountain : t.outside;
  const address = facts.address ?? `${place.names[locale]} · ${place.area[locale]}`;
  return (
    <>
      <Section id="explore" title={t.explore}><p className="leading-relaxed">{content.intro}</p></Section>
      <Section id="visit-tips" title={t.tips}><p className="leading-relaxed">{place.guide?.tips ?? (place.guide ? byId.visit : itinerary.route[0])}</p></Section>
      <Section id="attraction-highlights" title={t.features}><p className="leading-relaxed">{place.guide?.highlights ?? facts.tagline}</p></Section>
      <PlaceAbout place={place} locale={locale} />
      <PlaceBasics place={place} locale={locale} />
      <Section id="opening-hours" title={t.hours}>
        <p className="leading-relaxed">{facts.hours}</p>
        {facts.url && <a className="underline" href={facts.url}>{t.hoursLink}</a>}
      </Section>
      <Section id="admission" title={t.tickets}>
        <p className="leading-relaxed">{facts.tickets}</p>
        {facts.ticketsUrl && <a className="underline" href={facts.ticketsUrl}>{t.ticketsLink}</a>}
      </Section>
      <Section id="getting-there" title={t.transport}><p className="leading-relaxed">{place.guide?.access ?? `${itinerary.route[0]} ${t.terrainTransport}`}</p></Section>
      <Section id="discover-attraction" title={t.story}>
        {place.guide ? <p className="leading-relaxed">{place.guide.about}</p> : content.sections.map((section) => (
          <article key={section.id} id={section.id}>
            <h3 className="font-semibold">{section.title}</h3>
            <p className="leading-relaxed">{section.body}</p>
          </article>
        ))}
      </Section>
      <Section id="visiting-route" title={p.route}>
        <ol className="list-decimal pl-6 space-y-2">
          {itinerary.route.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </Section>
      <Section id="visitor-notices" title={t.notices}><p className="leading-relaxed">{notices}</p></Section>
      <Section id="photo-spots" title={t.photography}><p className="leading-relaxed">{itinerary.photo}</p></Section>
      <Section id="where-to-stay" title={t.stay}><p className="leading-relaxed">{place.guide ? byId.stay : t.valleyBase}</p></Section>
      {place.slug !== "agia-paraskevi-neraidochori" && <PlaceReviews place={place} locale={locale} />}
      <Section id="traffic-guide" title={t.location}>
        <p>{address}</p>
        <a className="underline" href={place.directions ?? place.map}>{p.navigation} {place.names[locale]}</a>
      </Section>
    </>
  );
}
