import { getPlaceAuthority } from '@/data/place-authorities';
import type { GuideLocale, getPlaceDetails } from '@/data/nearby';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, MAPS_URL, FORMAT_LOCALE } from '@/lib/site';

export const placeLabels = {
  en: {
    navigation: 'Directions to', contactLink: 'Visitor contact',
    basics: 'Basic information', location: 'Location', map: 'Open in Google Maps',
    management: 'Management and visitor contacts', visitInfo: 'Visitor information',
    reviews: 'Visitor ratings and reviews', readReviews: 'See current ratings and visitor reviews on Google Maps',
    route: 'Suggested visiting route', bridge: 'Pyli Stone Bridge',
    bridgeManager: 'Ephorate of Antiquities of Trikala, Greek Ministry of Culture',
    bridgeAccess: 'Outdoor monument with free access. From the Trikala–Arta road, follow the signed footpath to the stone arch.',
    monastery: 'The monastery handles visitor access and services. Check its visiting arrangements before departure.',
    monument: 'For monument access, contact the Ephorate of Antiquities of Trikala.',
    contact: 'Check the destination listing for venue contacts and local visitor arrangements.',
    photo: 'Photo', municipality: 'Municipality of Trikala', jewish: 'Jewish Community of Trikala', university: 'Aristotle University of Thessaloniki (Pertouli University Forest)',
  },
  el: {
    navigation: 'Οδηγίες προς', contactLink: 'Επικοινωνία για επίσκεψη',
    basics: 'Βασικές πληροφορίες', location: 'Τοποθεσία', map: 'Άνοιγμα στους Χάρτες Google',
    management: 'Διαχείριση και επικοινωνία', visitInfo: 'Πληροφορίες επίσκεψης',
    reviews: 'Αξιολογήσεις επισκεπτών', readReviews: 'Δείτε τη βαθμολογία και τις κριτικές στους Χάρτες Google',
    route: 'Προτεινόμενη διαδρομή επίσκεψης', bridge: 'Πέτρινο Γεφύρι Πύλης',
    bridgeManager: 'Εφορεία Αρχαιοτήτων Τρικάλων, Υπουργείο Πολιτισμού',
    bridgeAccess: 'Υπαίθριο μνημείο με ελεύθερη πρόσβαση. Από την εθνική οδό Τρικάλων–Άρτας ακολουθήστε τη σήμανση προς το πέτρινο τόξο.',
    monastery: 'Η μονή ρυθμίζει την πρόσβαση των επισκεπτών και τις ακολουθίες. Δείτε το πρόγραμμα επισκέψεων πριν ξεκινήσετε.',
    monument: 'Για πρόσβαση στο μνημείο επικοινωνήστε με την Εφορεία Αρχαιοτήτων Τρικάλων.',
    contact: 'Στην καταχώριση του προορισμού θα βρείτε πληροφορίες επικοινωνίας και επίσκεψης.',
    photo: 'Φωτογραφία', municipality: 'Δήμος Τρικκαίων', jewish: 'Ισραηλιτική Κοινότητα Τρικάλων', university: 'Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (Πανεπιστημιακό Δάσος Περτουλίου)',
  },
  zh: {
    navigation: '导航前往', contactLink: '游览联络',
    basics: '基础信息', location: '景点位置', map: '打开 Google 地图',
    management: '管理主体与游览联络', visitInfo: '游览信息',
    reviews: '游客评分与评价', readReviews: '在 Google 地图查看实时评分和游客评价',
    route: '游览路线', bridge: '皮利石桥',
    bridgeManager: '希腊文化部特里卡拉古物局',
    bridgeAccess: '户外古迹，可免费游览。从特里卡拉至阿尔塔国道沿路标走步道到石拱桥。',
    monastery: '到访与礼拜安排由修道院负责。出发前查看当日接待安排。',
    monument: '古迹开放安排可联系特里卡拉古物局。',
    contact: '通过景点名录查看联络方式和现场游览安排。',
    photo: '图片', municipality: '特里卡拉市政府', jewish: '特里卡拉犹太社群', university: '塞萨洛尼基亚里士多德大学（佩尔图利大学林区）',
  },
};

type Details = NonNullable<ReturnType<typeof getPlaceDetails>>;

export function PlaceAbout({ place, locale }: { place: Details; locale: GuideLocale }) {
  const authority = getPlaceAuthority(place.slug);
  if (!place.guide || !authority) return null;
  const name = place.names[locale];
  const title = locale === 'zh' ? `关于${name}` : locale === 'el' ? `Σχετικά με: ${name}` : `About ${name}`;
  return (
    <section className="max-w-3xl mx-auto px-4 py-6" id="about-attraction">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="border rounded-lg p-4 space-y-3">
        <p className="leading-relaxed">{authority.role[locale]}</p>
        <p className="leading-relaxed">{place.guide.about}</p>
        <a className="inline-block underline" href={authority.url}>{placeLabels[locale].contactLink}</a>
      </div>
    </section>
  );
}

export function PlaceBasics({ place, locale }: { place: Details; locale: GuideLocale }) {
  const t = placeLabels[locale];
  const managers: Record<string, string> = {
    'trikala-sports-museum': t.municipality,
    'trikala-synagogue': t.jewish,
    'pertouli-meadows': t.university,
    'porta-panagia': t.monument,
    'kalambaka-dormition-church': t.monument,
    'kursum-mosque': t.monument,
  };
  const manager = managers[place.slug] ?? (place.kind === 'faith' ? t.monastery : t.contact);
  return (
    <section className="max-w-3xl mx-auto px-4 py-6" id="basic-info">
      <h2 className="text-2xl font-semibold mb-3">{t.basics}</h2>
      <dl className="space-y-2 border rounded-lg p-4">
        <div><dt className="font-semibold">{t.location}</dt><dd>{place.names[locale]} · {place.area[locale]}</dd></div>
        {!place.guide && <div><dt className="font-semibold">{t.management}</dt><dd>{manager}</dd></div>}
      </dl>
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
