import type { Topic, TopicContent } from './types';
import places from './nearby-places.json';
import existingMedia from './nearby-media.json';

export type GuideLocale = 'en' | 'el' | 'zh';
type Translation = Record<GuideLocale, string>;
type Place = {
  slug: string;
  kind: string;
  area: string;
  names: Translation;
  lead: Translation;
  source?: string;
  photoSource?: string;
  credit?: string;
  image?: string;
};

const areas: Record<string, Translation> = {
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
    visit: 'Visit planning', highlights: 'What to look for', transport: 'Getting there',
    route: 'Suggested route', photography: 'Photography', stay: 'Where to stay',
    outdoor: 'Use daylight for the approach and follow posted access signs.',
    indoor: 'Check visitor hours, admission and any booking requirements before setting out.',
    faith: 'Check visiting hours and admission before setting off. Bring clothing that covers shoulders and knees and follow signs for photography inside.',
    hiking: 'Arrange transport for the return before leaving town. Download the map if your route heads into the mountains.',
    central: 'From Pyli, head towards Trikala. Use your destination pin for the final approach and connect nearby stops on foot where practical.',
    meteora: 'From Pyli, head for Kalambaka. For a monastery or Kastraki, use the individual destination pin to continue from there.',
    photoOutdoor: 'Take your first picture from a public path to show the setting, then look for the detail described above. Keep away from road edges and drop-offs.',
    photoIndoor: 'Check the photography signs inside. The entrance is a useful reference shot for finding the building again.',
    localBase: 'Stay in Pyli for early visits to the bridge and the Portaikos valley. For a mountain itinerary, look at Elati or Pertouli.',
    cityBase: 'Stay in central Trikala if you want to combine several city stops on foot.',
    meteoraBase: 'Use Kalambaka for town sights or Kastraki if you plan to start at the western end of the monastery road.',
    timeQ: 'How should I plan opening hours and tickets?', mapQ: 'Which map pin should I use?',
    focusQ: 'What should I see first?', routeQ: 'How do I get here from Pyli?', stayQ: 'Where should I base myself?',
    suffix: 'Visitor Guide',
  },
  el: {
    visit: 'Οργάνωση επίσκεψης', highlights: 'Τι να προσέξετε', transport: 'Πρόσβαση',
    route: 'Προτεινόμενη διαδρομή', photography: 'Φωτογραφία', stay: 'Διαμονή',
    outdoor: 'Προτιμήστε το φως της ημέρας για την πρόσβαση και ακολουθήστε τη σήμανση.',
    indoor: 'Ελέγξτε ωράριο, εισιτήριο και τυχόν κράτηση πριν ξεκινήσετε.',
    faith: 'Ελέγξτε ωράριο και είσοδο πριν ξεκινήσετε. Φορέστε ρούχα που καλύπτουν ώμους και γόνατα και ακολουθήστε τη σήμανση για φωτογραφίες στο εσωτερικό.',
    hiking: 'Οργανώστε την επιστροφή πριν φύγετε από τον οικισμό. Κατεβάστε τον χάρτη αν η διαδρομή συνεχίζει στο βουνό.',
    central: 'Από την Πύλη κατευθυνθείτε προς τα Τρίκαλα. Χρησιμοποιήστε την πινέζα του προορισμού για το τελευταίο τμήμα και συνδέστε κοντινές στάσεις με τα πόδια όπου είναι πρακτικό.',
    meteora: 'Από την Πύλη κατευθυνθείτε προς την Καλαμπάκα. Για μονή ή για το Καστράκι, συνεχίστε από εκεί με την πινέζα του συγκεκριμένου προορισμού.',
    photoOutdoor: 'Βγάλτε πρώτα μια φωτογραφία από δημόσιο μονοπάτι για να δείξετε το τοπίο και έπειτα αναζητήστε τη λεπτομέρεια που περιγράφεται παραπάνω. Μείνετε μακριά από άκρες δρόμων και γκρεμούς.',
    photoIndoor: 'Δείτε τη σήμανση για φωτογράφιση στο εσωτερικό. Μια φωτογραφία της εισόδου βοηθά να αναγνωρίσετε ξανά το κτίριο.',
    localBase: 'Μείνετε στην Πύλη για πρωινή επίσκεψη στο γεφύρι και στην κοιλάδα του Πορταϊκού. Για ορεινή εκδρομή δείτε την Ελάτη ή το Περτούλι.',
    cityBase: 'Μείνετε στο κέντρο των Τρικάλων για να συνδυάσετε με τα πόδια περισσότερες στάσεις στην πόλη.',
    meteoraBase: 'Επιλέξτε την Καλαμπάκα για στάσεις στην πόλη ή το Καστράκι αν ξεκινάτε από το δυτικό άκρο του δρόμου των μονών.',
    timeQ: 'Τι χρειάζεται να ελέγξω για ωράριο και είσοδο;', mapQ: 'Ποια πινέζα να χρησιμοποιήσω;',
    focusQ: 'Τι αξίζει να δω πρώτα;', routeQ: 'Πώς έρχομαι από την Πύλη;', stayQ: 'Πού να μείνω;',
    suffix: 'Οδηγός επίσκεψης',
  },
  zh: {
    visit: '开放与游览安排', highlights: '现场看点', transport: '从皮利出发',
    route: '建议游览顺序', photography: '拍照机位', stay: '住宿建议',
    outdoor: '把户外路段安排在白天，入口和通行以现场标识为准。',
    indoor: '出发前查当天开放时间、门票和预约方式，再安排抵达时间。',
    faith: '出发前查看开放和入场安排。衣服覆盖肩膀和膝盖，进室内先看拍照标识。',
    hiking: '离开镇村前安排好返程交通。接下来走山路的话，先把地图下载到手机。',
    central: '从皮利往特里卡拉方向走。最后一段跟随本页景点点位，到市区后可步行串联较近的站点。',
    meteora: '从皮利先前往卡兰巴卡。继续上山或去卡斯特拉基时，使用本页景点的专属点位。',
    photoOutdoor: '先从公共步道拍一张带环境的全景，再找上文提到的细节。选机位时与路沿和陡坎留出距离。',
    photoIndoor: '入内先看拍照标识。可以从外面拍下入口，便于再次辨认建筑。',
    localBase: '想一早逛石桥和波尔泰科斯河谷，可住皮利。主玩山区，可看埃拉蒂或佩尔图利的住宿。',
    cityBase: '想步行串联几处市区景点，可选特里卡拉市中心住宿。',
    meteoraBase: '主玩市内景点可住卡兰巴卡，从修道院公路西侧出发则可住卡斯特拉基。',
    timeQ: '出发前怎么安排开放时间和门票？', mapQ: '导航应该用哪个点位？',
    focusQ: '到现场先看什么？', routeQ: '从皮利怎么过去？', stayQ: '住在哪里更顺路？',
    suffix: '游览指南',
  },
};

function content(place: Place, locale: GuideLocale): TopicContent {
  const t = copy[locale];
  const name = place.names[locale];
  const area = areas[place.area][locale];
  const indoor = place.kind === 'museum' || place.kind === 'faith';
  const visit = place.kind === 'faith' ? t.faith : indoor ? t.indoor : t.outdoor;
  const city = place.area === 'Trikala';
  const meteora = ['Kalambaka', 'Kastraki', 'Meteora'].includes(place.area);
  const directions = city ? t.central : meteora ? t.meteora : t.hiking;
  const stay = city ? t.cityBase : meteora ? t.meteoraBase : t.localBase;
  const [highlight, ...route] = place.lead[locale].match(/[^.!?。！？]+[.!?。！？]*/gu) ?? [place.lead[locale]];
  return {
    metaTitle: `${name} | ${t.suffix}`,
    h1: name,
    intro: highlight.trim(),
    sections: [
      { id: 'visit', title: t.visit, body: visit },
      { id: 'highlights', title: t.highlights, body: route.join('').trim() },
      { id: 'transport', title: t.transport, body: directions },
      { id: 'photography', title: t.photography, body: indoor ? t.photoIndoor : t.photoOutdoor },
      { id: 'stay', title: t.stay, body: stay },
    ],
    faq: [
      { q: t.focusQ, a: place.lead[locale] },
      { q: t.routeQ, a: directions },
      { q: t.timeQ, a: visit },
      { q: t.mapQ, a: `${name} · ${area}` },
      { q: t.stayQ, a: stay },
    ],
  };
}

export const NEARBY_TOPICS: Topic[] = places.map((place, index) => {
  const neighbor = places.find((other, i) => i !== index && other.area === place.area);
  return {
    slug: `nearby/${place.slug}`,
    category: 'nearby',
    related: ['nearby-attractions', neighbor ? `nearby/${neighbor.slug}` : 'nearby/porta-panagia'],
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
  source?: string;
  photoSource?: string;
  credit?: string;
  image?: string;
  route?: string;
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
  const query = `${pin}, ${location}, Thessaly, Greece`;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return {
    ...(place ?? (existingMedia as Record<string, Pick<Place, 'image' | 'source' | 'credit' | 'photoSource'>>)[slug]),
    slug, names, area, map, kind,
    route: place?.lead[locale],
  };
}
