import type { Topic, TopicContent, TopicFaq } from './types';
import places from './nearby-places.json';
import existingMedia from './nearby-media.json';
import legacyVisits from './legacy-visits.json';

export type GuideLocale = 'en' | 'el' | 'zh';
type Translation = Record<GuideLocale, string>;
type VisitGuide = { highlights?: string; tips?: string; practicalFaq?: TopicFaq; about: string; access: string; route: string[]; photo: string; faq: TopicFaq; extraFaq?: TopicFaq; faqs?: TopicFaq[] };
type Place = {
  slug: string;
  kind: string;
  area: string;
  names: Translation;
  lead: Translation;
  guide: Record<GuideLocale, VisitGuide>;
  source?: string;
  photoSource?: string;
  photoLicense?: string;
  credit?: string;
  image?: string;
};

const areas: Record<string, Translation> = {
  Anthousa: { en: "Anthousa, Aspropotamos", el: "Ανθούσα Ασπροποτάμου", zh: "阿斯普罗波塔莫斯安苏萨" },
  Krania: { en: 'Krania, Aspropotamos', el: 'Κρανιά Ασπροποτάμου', zh: '阿斯普罗波塔莫斯克拉尼亚' },
  Pyli: { en: 'Pyli', el: 'Πύλη', zh: '皮利' },
  'Agios Vissarion': { en: 'Agios Vissarion', el: 'Άγιος Βησσαρίων', zh: '圣维萨里翁' },
  'Kato Palaiokarya': { en: 'Kato Palaiokarya', el: 'Κάτω Παλαιοκαρυά', zh: '下帕莱奥卡里亚' },
  Neraidochori: { en: 'Neraidochori', el: 'Νεραϊδοχώρι', zh: '奈赖多霍里' },
  Ropoto: { en: 'Ropoto', el: 'Ροπωτό', zh: '罗波托' },
  Kefalovryso: { en: 'Kefalovryso', el: 'Κεφαλόβρυσο', zh: '凯法洛夫里索' },
  Pertouli: { en: 'Pertouli', el: 'Περτούλι', zh: '佩尔图利' },
  Elati: { en: 'Elati', el: 'Ελάτη', zh: '埃拉蒂' },
  Trikala: { en: 'Trikala', el: 'Τρίκαλα', zh: '特里卡拉' },
  Kalambaka: { en: 'Kalambaka', el: 'Καλαμπάκα', zh: '卡兰巴卡' },
  Meteora: { en: 'Meteora', el: 'Μετέωρα', zh: '梅黛奥拉' },
  Kastraki: { en: 'Kastraki', el: 'Καστράκι', zh: '卡斯特拉基' },
};

const copy = {
  en: {
    visit: 'Visit tips', transport: 'Getting there', photography: 'Photo spots', stay: 'Where to stay',
    outdoor: 'Walk in daylight and follow signs at the entrance.',
    indoor: 'Check the venue’s opening hours and admission before setting out.',
    faith: 'Allow time around services and follow the venue’s dress and photography rules.',
    localBase: 'Stay in Pyli for the valley, or Elati and Pertouli for the mountain stops.',
    cityBase: 'Stay in central Trikala to combine the city sights on foot.',
    meteoraBase: 'Stay in Kalambaka for town visits or Kastraki for the western approach to the monasteries.',
    focusQ: 'Where should I start at', accessQ: 'What is the easiest approach?', timeQ: 'What should I check before setting out?',
    finishQ: 'Where does the walk finish?', photoQ: 'Where can I take a photograph?',
    suffix: 'Visitor Guide',
  },
  el: {
    visit: 'Συμβουλές επίσκεψης', transport: 'Πρόσβαση', photography: 'Σημεία φωτογράφισης', stay: 'Διαμονή',
    outdoor: 'Προτιμήστε το φως της ημέρας και ακολουθήστε τη σήμανση στην είσοδο.',
    indoor: 'Ελέγξτε το ωράριο και την είσοδο του χώρου πριν ξεκινήσετε.',
    faith: 'Υπολογίστε χρόνο γύρω από τις ακολουθίες και τηρήστε τους κανόνες ενδυμασίας και φωτογράφισης.',
    localBase: 'Μείνετε στην Πύλη για την κοιλάδα ή στην Ελάτη και το Περτούλι για το βουνό.',
    cityBase: 'Μείνετε στο κέντρο των Τρικάλων για να συνδυάσετε τα αξιοθέατα με τα πόδια.',
    meteoraBase: 'Μείνετε στην Καλαμπάκα για την πόλη ή στο Καστράκι για τη δυτική πρόσβαση στις μονές.',
    focusQ: 'Από πού να ξεκινήσω', accessQ: 'Ποια είναι η ευκολότερη πρόσβαση;', timeQ: 'Τι να δω πριν ξεκινήσω;',
    finishQ: 'Πού καταλήγει η διαδρομή;', photoQ: 'Από πού να φωτογραφίσω;',
    suffix: 'Οδηγός επίσκεψης',
  },
  zh: {
    visit: '游览建议', transport: '交通与入口', photography: '拍照机位', stay: '住宿建议',
    outdoor: '在白天走户外路段，留意入口处的通行标识。',
    indoor: '出发前查看场馆当日开放与入场安排。',
    faith: '给礼拜和接待安排留时间，按入口告示着装和拍照。',
    localBase: '主玩河谷可住皮利，走山区线路可住埃拉蒂或佩尔图利。',
    cityBase: '住特里卡拉市中心，方便步行串联市区景点。',
    meteoraBase: '看市内景点可住卡兰巴卡，从西侧上修道院公路可住卡斯特拉基。',
    focusQ: '到现场先看什么？', accessQ: '怎么走到入口？', timeQ: '出发前要看哪些安排？',
    finishQ: '走到哪里折返或继续？', photoQ: '从哪里取景？',
    suffix: '游览指南',
  },
};

function content(place: Place, locale: GuideLocale): TopicContent {
  const t = copy[locale];
  const name = place.names[locale];
  const guide = place.guide[locale];
  const indoor = place.kind === 'museum';
  const visit = place.kind === 'faith' ? t.faith : indoor ? t.indoor : t.outdoor;
  const city = ['Trikala', 'Kefalovryso'].includes(place.area);
  const meteora = ['Kalambaka', 'Kastraki', 'Meteora'].includes(place.area);
  const stay = city ? t.cityBase : meteora ? t.meteoraBase : t.localBase;
  const [intro, ...tips] = place.lead[locale].match(/[^.!?。！？]+[.!?。！？]*/gu) ?? [place.lead[locale]];
  return {
    metaTitle: `${name} | ${t.suffix}`,
    h1: name,
    intro: intro.trim(),
    sections: [
      { id: 'visit', title: t.visit, body: tips.join('').trim() },
      { id: 'transport', title: t.transport, body: guide.access },
      { id: 'photography', title: t.photography, body: guide.photo },
      { id: 'stay', title: t.stay, body: stay },
    ],
    faq: guide.faqs ?? [
      { q: locale === 'zh' ? t.focusQ : `${t.focusQ} ${name}${locale === 'el' ? ';' : '?'}`, a: guide.route[0] },
      { q: t.accessQ, a: guide.access },
      { q: t.timeQ, a: visit },
      { q: t.finishQ, a: guide.route[guide.route.length - 1] },
      { q: t.photoQ, a: guide.photo },
      guide.faq,
      ...(guide.extraFaq ? [guide.extraFaq] : []),
      ...(guide.practicalFaq ? [guide.practicalFaq] : []),
    ],
  };
}

const mountainStops: Record<string, string[]> = {
  'agia-paraskevi-neraidochori': ['krania-folk-museum'],
  'krania-folk-museum': ['agia-paraskevi-neraidochori', 'doliana-holy-cross'],
  'doliana-holy-cross': ['krania-folk-museum', 'michos-bridge'],
  'michos-bridge': ['doliana-holy-cross'],
};

export const NEARBY_TOPICS: Topic[] = places.map((place, index) => {
  const neighbor = places.find((other, i) => i !== index && other.area === place.area);
  return {
    slug: `nearby/${place.slug}`,
    category: 'nearby',
    related: ['nearby-attractions', ...(mountainStops[place.slug] ?? [neighbor?.slug ?? 'porta-panagia']).map((slug) => `nearby/${slug}`)],
    en: content(place, 'en'),
    el: content(place, 'el'),
    zh: content(place, 'zh'),
  };
});

type PlaceDetails = {
  slug: string;
  names: Translation;
  area: Translation;
  map: string;
  directions?: string;
  source?: string;
  photoSource?: string;
  photoLicense?: string;
  credit?: string;
  image?: string;
  guide?: VisitGuide;
  legacy?: Pick<VisitGuide, 'route' | 'photo' | 'faq'>;
  kind: string;
};

const existingPlaces: Record<string, [string, string, string]> = {
  'porta-panagia': ['Πόρτα Παναγιά', 'Pyli', 'faith'],
  'dousiko-monastery': ['Ιερά Μονή Δουσίκου', 'Agios Vissarion', 'faith'],
  'palaiokarya-bridge': ['Πέτρινο Γεφύρι Παλαιοκαρυάς', 'Kato Palaiokarya', 'walk'],
  elati: ['Ελάτη Τρικάλων', 'Elati', 'village'],
  pertouli: ['Περτούλι Τρικάλων', 'Pertouli', 'village'],
  'pertouli-meadows': ['Περτουλιώτικα Λιβάδια', 'Pertouli', 'outdoor'],
  neraidochori: ['Νεραϊδοχώρι Τρικάλων', 'Neraidochori', 'village'],
  ropoto: ['Ροπωτό Τρικάλων', 'Ropoto', 'village'],
  'koziakas-hiking': ['Κόζιακας Τρικάλων', 'Pertouli', 'outdoor'],
};

export function getPlaceDetails(topic: Topic, locale: GuideLocale): PlaceDetails | undefined {
  const slug = topic.slug.startsWith('nearby/') ? topic.slug.slice(7) : '';
  const place: Place | undefined = places.find((item) => item.slug === slug);
  const old = existingPlaces[slug];
  if (!place && !old) return;
  const [pin, location, kind] = old ?? [place!.names.el, place!.area, place!.kind];
  const names = place?.names ?? { en: topic.en.h1, el: topic.el.h1, zh: topic.zh.h1 };
  const area = areas[location];
  const mapNames: Record<string, string> = {
    'krania-folk-museum': 'Λαογραφικό Μουσείο Κρανιάς, Κρανιά 420 36',
    'doliana-holy-cross': 'Ιερά Μονή Τιμίου Σταυρού Δολιανών, Δολιανά Κρανιάς',
    'michos-bridge': 'Πέτρινο Γεφύρι του Μίχου, Ανθούσα Ασπροποτάμου 420 36',
    'trikala-synagogue': 'Kal Kadosh Yavanim Synagogue, Athanasiou Diakou',
    'trikala-sports-museum': 'Δημοτικό Ιστορικό Αθλητικό Μουσείο, Καστρακίδειο, Καποδιστρίου',
    'trikala-central-bridge': 'Κεντρική Γέφυρα Τρικάλων, Πλατεία Ηρώων Πολυτεχνείου',
    'asklipiou-bridge': 'Γέφυρα Ασκληπιού, Άγαλμα Ασκληπιού, Ληθαίος',
    'meteora-geology-museum': 'Μουσείο Γεωλογικών Σχηματισμών Μετεώρων, Πλατεία Καστρακίου',
    'koziakas-refuge': 'Καταφύγιο Κόζιακα Χριστόδουλος Χατζηπέτρος, Μπακόλα',
  };
  const query = `${mapNames[slug] ?? pin}, ${area.en}, Thessaly, Greece`;
  const search = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const map = slug === 'agia-paraskevi-neraidochori'
    ? 'https://www.google.com/maps/dir/?api=1&destination=39.539120951235%2C21.414644854761'
    : search;
  const coordinates: Record<string, string> = {
    'doliana-holy-cross': '39.630346735259,21.341878592598',
    'krania-folk-museum': '39.619950456516,21.348726153374',
    'michos-bridge': '39.654910087692,21.204982256671',
  };
  const destination = coordinates[slug];
  const directions = destination
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
    : map;
  return {
    ...(place ?? (existingMedia as Record<string, Pick<Place, 'image' | 'source' | 'credit' | 'photoSource'>>)[slug]),
    slug, names, area, map, directions, kind,
    guide: place?.guide[locale],
    legacy: legacyVisits[slug as keyof typeof legacyVisits]?.[locale],
  };
}
