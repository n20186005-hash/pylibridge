import { getVisitFacts } from '@/data/place-facts';
import { getPlaceAuthority } from '@/data/place-authorities';
import type { GuideLocale, getPlaceDetails } from '@/data/nearby';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, MAPS_URL, FORMAT_LOCALE } from '@/lib/site';

export const placeLabels = {
  en: {
    kind: 'Type', duration: 'Suggested time', phone: 'Telephone',
    navigation: 'Directions to', contactLink: 'Visitor contact',
    basics: 'Basic information', location: 'Location', map: 'Open in Google Maps',
    management: 'Management and visitor contacts', visitInfo: 'Visitor information',
    reviews: 'Visitor ratings and reviews', readReviews: 'See current ratings and visitor reviews on Google Maps',
    route: 'Suggested visiting route', bridge: 'Pyli Stone Bridge',
    bridgeManager: 'Ephorate of Antiquities of Trikala, Greek Ministry of Culture',
    bridgeAccess: 'Outdoor monument with free access. From the Trikala–Arta road, follow the signed footpath to the stone arch.',
    photo: 'Photo',
  },
  el: {
    kind: 'Τύπος', duration: 'Προτεινόμενη διάρκεια', phone: 'Τηλέφωνο',
    navigation: 'Οδηγίες προς', contactLink: 'Επικοινωνία για επίσκεψη',
    basics: 'Βασικές πληροφορίες', location: 'Τοποθεσία', map: 'Άνοιγμα στους Χάρτες Google',
    management: 'Διαχείριση και επικοινωνία', visitInfo: 'Πληροφορίες επίσκεψης',
    reviews: 'Αξιολογήσεις επισκεπτών', readReviews: 'Δείτε τη βαθμολογία και τις κριτικές στους Χάρτες Google',
    route: 'Προτεινόμενη διαδρομή επίσκεψης', bridge: 'Πέτρινο Γεφύρι Πύλης',
    bridgeManager: 'Εφορεία Αρχαιοτήτων Τρικάλων, Υπουργείο Πολιτισμού',
    bridgeAccess: 'Υπαίθριο μνημείο με ελεύθερη πρόσβαση. Από την εθνική οδό Τρικάλων–Άρτας ακολουθήστε τη σήμανση προς το πέτρινο τόξο.',
    photo: 'Φωτογραφία',
  },
  zh: {
    kind: '景点类型', duration: '建议游览时间', phone: '联络电话',
    navigation: '导航前往', contactLink: '游览联络',
    basics: '基础信息', location: '景点位置', map: '打开 Google 地图',
    management: '管理主体与游览联络', visitInfo: '游览信息',
    reviews: '游客评分与评价', readReviews: '在 Google 地图查看实时评分和游客评价',
    route: '游览路线', bridge: '皮利石桥',
    bridgeManager: '希腊文化部特里卡拉古物局',
    bridgeAccess: '户外古迹，可免费游览。从特里卡拉至阿尔塔国道沿路标走步道到石拱桥。',
    photo: '图片',
  },
};

type Details = NonNullable<ReturnType<typeof getPlaceDetails>>;

export function PlaceAbout({ place, locale }: { place: Details; locale: GuideLocale }) {
  const authority = getPlaceAuthority(place.slug);
  if (!authority) return null;
  const name = place.names[locale];
  const title = locale === 'zh' ? `关于${name}` : locale === 'el' ? `Σχετικά με: ${name}` : `About ${name}`;
  return (
    <section className="max-w-3xl mx-auto px-4 py-6" id="about-attraction">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="border rounded-lg p-4 space-y-3">
        <p className="leading-relaxed">{authority.role[locale]}</p>
        <a className="inline-block underline" href={authority.url}>{placeLabels[locale].contactLink}</a>
      </div>
    </section>
  );
}

export function PlaceBasics({ place, locale }: { place: Details; locale: GuideLocale }) {
  const t = placeLabels[locale];
  const facts = getVisitFacts(place.slug, locale);
  const authority = getPlaceAuthority(place.slug);
  const address = facts?.address ?? `${place.names[locale]} · ${place.area[locale]}`;
  return (
    <section className="max-w-3xl mx-auto px-4 py-6" id="basic-info">
      <h2 className="text-2xl font-semibold mb-3">{t.basics}</h2>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-left">
          <tbody className="divide-y">
            <tr><th scope="row" className="p-3 font-semibold">{t.location}</th><td className="p-3">{address}</td></tr>
            {facts && <tr><th scope="row" className="p-3 font-semibold">{t.kind}</th><td className="p-3">{facts.kind}</td></tr>}
            {facts && (place.slug !== "agia-paraskevi-neraidochori" || facts.duration) && <tr><th scope="row" className="p-3 font-semibold">{t.duration}</th><td className="p-3">{facts.duration}</td></tr>}
            {facts?.phone && (
              <tr><th scope="row" className="p-3 font-semibold">{t.phone}</th>
                <td className="p-3"><a className="underline" href={`tel:${facts.phone.replaceAll(' ', '')}`}>{facts.phone}</a></td></tr>
            )}
            {authority && (
              <tr><th scope="row" className="p-3 font-semibold">{t.management}</th>
                <td className="p-3"><a className="underline" href={authority.url}>{authority.role[locale]}</a></td></tr>
            )}
          </tbody>
        </table>
      </div>
      {place.source && <a className="inline-block mt-3 underline" href={place.source}>{t.visitInfo}</a>}
    </section>
  );
}

export function PlaceReviews({ place, locale }: { place?: Details; locale: GuideLocale }) {
  const t = placeLabels[locale];
  return (
    <section className="max-w-3xl mx-auto px-4 py-6" id="visitor-reviews">
      <h2 className="text-2xl font-semibold mb-3">{t.reviews}</h2>
      {!place && (
        <p>{t.bridge} · {Number(GOOGLE_RATING).toLocaleString(FORMAT_LOCALE[locale])} / 5
          {' '}({Number(GOOGLE_REVIEW_COUNT).toLocaleString(FORMAT_LOCALE[locale])}) · Google Maps</p>
      )}
      <a className="underline" href={place?.map ?? MAPS_URL}>{t.readReviews}</a>
    </section>
  );
}
