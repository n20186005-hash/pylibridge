import type { GuideLocale } from './nearby';
import facts from './place-visit-profiles.json';

const text = (en: string, el: string, zh: string) => ({ en, el, zh });
const placeTypes = {
  bridge: text('Bridge', 'Γέφυρα', '桥梁'),
  monastery: text('Monastery', 'Μονή', '修道院'),
  church: text('Historic church', 'Ιστορικός ναός', '历史教堂'),
  museum: text('Museum', 'Μουσείο', '博物馆'),
  lake: text('Lake', 'Λίμνη', '湖泊'),
  mill: text('Historic mill', 'Ιστορικός μύλος', '历史磨坊'),
  ski: text('Ski centre', 'Χιονοδρομικό κέντρο', '滑雪中心'),
  hut: text('Mountain refuge', 'Ορειβατικό καταφύγιο', '山屋'),
  cave: text('Natural cave', 'Σπήλαιο', '天然洞穴'),
  fortress: text('Fortress', 'Φρούριο', '城堡'),
  park: text('Public green space', 'Δημόσιος χώρος πρασίνου', '公共绿地'),
  quarter: text('Historic quarter', 'Ιστορική συνοικία', '历史街区'),
  monument: text('Protected monument', 'Προστατευόμενο μνημείο', '受保护古迹'),
  synagogue: text('Synagogue', 'Συναγωγή', '犹太会堂'),
  village: text('Mountain village', 'Ορεινός οικισμός', '山村'),
  meadow: text('Mountain meadows', 'Ορεινά λιβάδια', '高山草甸'),
  hike: text('Mountain walk', 'Ορεινή πεζοπορία', '山地徒步'),
};
type Translation = ReturnType<typeof text>;
type Policy = { hours: Translation; tickets: Translation; url?: string; ticketsUrl?: string };
const gazette = 'https://api.et.gr/apiFEK/2/2026/6405/pdf#page=25';
const free = text('Free access to the public area.', 'Ελεύθερη πρόσβαση στον δημόσιο χώρο.', '公共区域免费通行。');
const askTickets = text('Contact the venue for individual and group admission arrangements.', 'Ρωτήστε τον χώρο για την είσοδο μεμονωμένων επισκεπτών και ομάδων.', '个人及团体的入场安排请直接向场馆查询。');
const monasticTickets = text('€5 per adult at this monastery, payable in cash at the gate.', '5 € ανά ενήλικα σε αυτή τη μονή, με πληρωμή σε μετρητά στην είσοδο.', '成人每人 5 欧元，在本院入口用现金支付。');
const mountainHours = 'https://meteora.com/meteora-monasteries-opening-hours/';
const ticketsUrl = 'https://meteora.travel/guides/meteora-monasteries-tickets/';
const monastery = (hours: Translation, url = mountainHours): Policy => ({ hours, tickets: monasticTickets, url, ticketsUrl });

const policies = {
  kraniaMuseum: {
    hours: text('Open year-round by telephone appointment.', 'Επισκέψιμο όλο τον χρόνο κατόπιν τηλεφωνικής συνεννόησης.', '全年可电话预约参观。'),
    tickets: askTickets,
    url: 'https://krania.gr/laografiko-mouseio/',
  },
  michos: {
    hours: text('Plan a daylight visit and follow local access signs.', 'Προτιμήστε το φως της ημέρας και ακολουθήστε τη σήμανση πρόσβασης.', '安排白天到访，按现场通行标识走。'),
    tickets: text('This is an outdoor stop beside the provincial road.', 'Υπαίθρια στάση κοντά στην επαρχιακή οδό.', '这是省道旁的户外停靠点。'),
  },
  doliana: {
    hours: text(
      'April to October, 10:00–18:00 except Wednesdays. Check the monastery’s arrangements for holidays and Easter week.',
      'Απρίλιο έως Οκτώβριο, 10:00–18:00 εκτός Τετάρτης. Δείτε τις ρυθμίσεις της μονής για τις αργίες και την εβδομάδα μετά το Πάσχα.',
      '4 月至 10 月 10:00–18:00，周三除外。节假日和复活节后一周的接待安排见修道院资料。'),
    tickets: askTickets,
    url: 'https://www.meteorapyligeopark.gr/en/item/holy-monastery-of-the-holy-cross-in-doliana/',
  },
  open: {
    hours: text('Plan the outdoor visit in daylight and follow access signs.', 'Οργανώστε την υπαίθρια επίσκεψη με φως ημέρας και ακολουθήστε τη σήμανση.', '户外游览安排在白天，出入口按现场标识通行。'),
    tickets: free,
  },
  paraskevi: {
    hours: text('Check current access before travelling.', 'Ελέγξτε την πρόσβαση πριν ξεκινήσετε.', '出发前确认现场接待安排。'),
    tickets: askTickets,
    url: 'https://www.meteorapyligeopark.gr/en/item/church-of-agia-paraskevi-neraidochori/',
  },
  service: {
    hours: text('Arrange your visit with the monastery around its services.', 'Κανονίστε την επίσκεψη με τη μονή γύρω από τις ακολουθίες.', '入院参观按修道院的接待与礼拜时段安排。'),
    tickets: askTickets,
  },
  dousiko: {
    hours: text('Arrange access around services. The monastery enclosure admits men, and women can visit the chapel outside.', 'Κανονίστε την επίσκεψη γύρω από τις ακολουθίες. Στον περίβολο εισέρχονται άνδρες και οι γυναίκες μπορούν να επισκεφθούν το εξωτερικό παρεκκλήσι.', '入院按礼拜时段安排。修道院围墙内仅接待男性，女性可参观院外礼拜堂。'),
    tickets: askTickets,
    url: 'https://www.meteorapyligeopark.gr/en/item/monastery-of-dousiko-pyli/',
  },
  arranged: {
    hours: text('Contact the museum before travelling specifically for an indoor visit.', 'Επικοινωνήστε με το μουσείο πριν κάνετε ειδική διαδρομή για επίσκεψη στο εσωτερικό.', '专程入馆前，先联系馆方安排参观时间。'),
    tickets: askTickets,
  },
  working: {
    hours: text('See the site from outside during daylight. Ask about separate indoor or working demonstrations.', 'Δείτε τον χώρο εξωτερικά με φως ημέρας. Ρωτήστε χωριστά για το εσωτερικό ή επίδειξη λειτουργίας.', '白天适合看磨坊外观。室内参观和运行演示按场馆安排。'),
    tickets: text('Ask the operator about admission for the exhibition or demonstration you want to see.', 'Ρωτήστε τον φορέα για την είσοδο στην έκθεση ή στην επίδειξη που σας ενδιαφέρει.', '展览或运行演示的入场安排可向运营方查询。'),
  },
  ski: {
    hours: text('Winter lift and piste operations follow the centre’s daily notice.', 'Η λειτουργία αναβατήρων και πιστών τον χειμώνα ακολουθεί την ημερήσια ανακοίνωση του κέντρου.', '冬季缆车和雪道开放看雪场当天公告。'),
    tickets: text('Choose a lift pass for your visit date. The centre publishes separate high- and low-season rates.', 'Επιλέξτε κάρτα της ημερομηνίας επίσκεψης. Το κέντρο δημοσιεύει χωριστές τιμές υψηλής και χαμηλής περιόδου.', '按到访日期选缆车票，雪场分别公布旺季和平日票价。'),
    url: 'https://www.pertouliski.gr/',
    ticketsUrl: 'https://pertouliski.gr/timokatalogos',
  },
  hut: {
    hours: text('Arrange access to the building and overnight stays with the refuge operator in advance.', 'Κανονίστε την πρόσβαση στο κτίριο και τη διανυκτέρευση εκ των προτέρων με τον διαχειριστή.', '入内休息和留宿床位提前联系山屋。'),
    tickets: text('Food and overnight stays are arranged directly with the refuge operator.', 'Για φαγητό και διανυκτέρευση συνεννοηθείτε απευθείας με τον διαχειριστή.', '餐饮及住宿费用由山屋运营方按预订安排。'),
    url: 'https://www.koziakasrefuge.gr/',
  },
  guided: {
    hours: text('Walk in daylight. Set a turnaround time and check conditions at the trailhead.', 'Περπατήστε με φως ημέρας. Ορίστε ώρα επιστροφής και δείτε τις συνθήκες στην αφετηρία.', '白天从步道入口出发，先看路况，并给行程设折返时间。'),
    tickets: text('Arrange and pay for private guiding directly with the guide.', 'Για ιδιωτική ξενάγηση συνεννοηθείτε απευθείας με τον οδηγό.', '私人向导的费用与预约直接同向导商定。'),
  },
  restricted: {
    hours: text('Stay on open public roads during daylight and follow local barriers.', 'Μείνετε στους ανοιχτούς δημόσιους δρόμους με φως ημέρας και τηρήστε τα εμπόδια πρόσβασης.', '仅从开放的公共道路在白天观察，遵守现场围挡。'),
    tickets: free,
  },
  fortress: {
    hours: text('The winter monument listing gives 08:30–15:30. Check the current notice for weekly closures and tower access.', 'Ο χειμερινός κατάλογος του μνημείου αναφέρει 08:30–15:30. Δείτε την τρέχουσα ανακοίνωση για αργίες και πρόσβαση στο ρολόι.', '古迹冬季公布时段为 08:30–15:30。周休、节假日和钟楼入口另看当期公告。'),
    tickets: askTickets,
    url: gazette,
  },
  exterior: {
    hours: text('The interior is closed for works under the winter 2026–27 schedule. Plan to see the exterior from public space.', 'Το εσωτερικό είναι κλειστό λόγω έργων στο χειμερινό πρόγραμμα 2026–27. Δείτε το εξωτερικό από δημόσιο χώρο.', '2026–27 年冬季公告列明室内因工程关闭，可从公共空间看外观。'),
    tickets: text('The exterior view from public space does not require admission.', 'Η θέα του εξωτερικού από δημόσιο χώρο δεν απαιτεί εισιτήριο.', '从公共空间看外观无需购票。'),
    url: gazette,
  },
  tsitsanis: {
    hours: text('Ask the research centre about exhibition hours and holiday access before your visit.', 'Ρωτήστε το ερευνητικό κέντρο για το ωράριο της έκθεσης και τις αργίες.', '展厅时段和节日安排可直接向齐察尼斯研究中心查询。'),
    tickets: text('General museum admission is free.', 'Η γενική είσοδος στο μουσείο είναι δωρεάν.', '博物馆常设展免费入场。'),
    url: 'https://www.mouseiotsitsani.gr/',
    ticketsUrl: 'https://museumsatlas.com/en/greece/museum/mouseio-tsitsani/',
  },
  synagogue: {
    hours: text('Arrange indoor visits with the Jewish Community of Trikala.', 'Κανονίστε την επίσκεψη στο εσωτερικό με την Ισραηλιτική Κοινότητα Τρικάλων.', '入内参观提前联系特里卡拉犹太社群。'),
    tickets: text('Ask the community about the arrangements for individual or group visits.', 'Ρωτήστε την κοινότητα για ατομικές ή ομαδικές επισκέψεις.', '个人和团体接待按犹太社群安排。'),
    url: 'https://www.kis.gr/en/communities/trikala/history',
  },
  dormition: {
    hours: text('Arrange an indoor visit with the Metropolis of Stagoi and Meteora.', 'Κανονίστε επίσκεψη στο εσωτερικό με τη Μητρόπολη Σταγών και Μετεώρων.', '室内参观由斯塔吉与梅黛奥拉都主教区预约安排。'),
    tickets: askTickets,
    url: gazette,
  },
  porta: {
    hours: text('Arrange an indoor visit through Dousiko Monastery in Agios Vissarion.', 'Κανονίστε επίσκεψη στο εσωτερικό μέσω της Μονής Δουσίκου στον Άγιο Βησσαρίωνα.', '室内参观通过圣维萨里翁的杜西科修道院预约安排。'),
    tickets: text('The riverside approach is public. Ask the monastery about arrangements for the visit inside.', 'Η παραποτάμια πρόσβαση είναι δημόσια. Ρωτήστε τη μονή για την επίσκεψη στο εσωτερικό.', '河岸步行路段可直接到达。入内安排随预约向院方查询。'),
    url: gazette,
  },
  great: monastery(text('April–October 09:30–15:00, closed Tuesday. November–March 09:30–14:00, closed Tuesday to Thursday. See the monastery’s seasonal closure calendar.', 'Απρίλιος–Οκτώβριος 09:30–15:00, κλειστά Τρίτη. Νοέμβριος–Μάρτιος 09:30–14:00, κλειστά Τρίτη έως Πέμπτη. Δείτε τις εποχικές διακοπές της μονής.', '4–10 月 09:30–15:00，周二闭院。11 月至次年 3 月 09:30–14:00，周二至周四闭院，另看院方季节性闭院公告。'), 'https://meteoromonastery.gr/en/visit/'),
  trinity: monastery(text('Plan for the 10:00–16:00 visiting window. Avoid Thursday and check the winter schedule before a Wednesday visit.', 'Υπολογίστε επίσκεψη 10:00–16:00. Αποφύγετε την Πέμπτη και δείτε το χειμερινό ωράριο πριν από επίσκεψη Τετάρτη.', '可按 10:00–16:00 安排行程，避开周四。打算冬季周三前往时先看当期时刻表。')),
  stephen: monastery(text('Closed Monday. The 2026 winter schedule lists 09:30–13:00 and 15:00–17:00. Check the summer schedule for the afternoon session.', 'Κλειστά Δευτέρα. Το χειμερινό πρόγραμμα 2026 αναφέρει 09:30–13:00 και 15:00–17:00. Δείτε το θερινό ωράριο για την απογευματινή επίσκεψη.', '周一闭院。2026 年冬季时刻表为 09:30–13:00 和 15:00–17:00，夏季下午时段另看当期公告。')),
  varlaam: monastery(text('The 2026 summer schedule lists 09:00–16:00, with Friday closed. In winter use the current timetable and favour the weekend.', 'Το θερινό πρόγραμμα 2026 αναφέρει 09:00–16:00, κλειστά Παρασκευή. Τον χειμώνα δείτε το τρέχον ωράριο και προτιμήστε σαββατοκύριακο.', '2026 年夏季时刻表为 09:00–16:00，周五闭院。冬季优先安排周末，并查看当期时刻表。')),
  nicholas: monastery(text('Use the current seasonal calendar for the opening and last-entry window. A morning visit avoids relying on late-afternoon access.', 'Δείτε το τρέχον εποχικό ωράριο για άνοιγμα και τελευταία είσοδο. Προτιμήστε πρωινή επίσκεψη.', '入口开放和最后入场看当期时刻表。可优先安排上午，给陡坡和台阶留时间。')),
  rousanou: monastery(text('Closed Wednesday. The 2026 winter timetable lists 09:30–14:00. Check the summer timetable before an afternoon visit.', 'Κλειστά Τετάρτη. Το χειμερινό πρόγραμμα 2026 αναφέρει 09:30–14:00. Πριν από απογευματινή επίσκεψη δείτε το θερινό ωράριο.', '周三闭院。2026 年冬季时刻表为 09:30–14:00，夏季下午参观先看当期时刻表。')),
  natural: {
    hours: text('From 21 September 2026, Monday–Friday 09:00–17:00 and Saturday–Sunday 10:00–18:00. See museum notices for holiday hours.', 'Από 21 Σεπτεμβρίου 2026, Δευτέρα–Παρασκευή 09:00–17:00 και Σάββατο–Κυριακή 10:00–18:00. Δείτε τις ανακοινώσεις για αργίες.', '自 2026 年 9 月 21 日起，周一至周五 09:00–17:00，周末 10:00–18:00，节假日看馆方通知。'),
    tickets: text('General €7. Ages 4–18 and seniors over 65 €5. Children under 4 enter free. Family rates are listed on the museum site.', 'Γενική είσοδος 7 €. Ηλικίες 4–18 και άνω των 65 ετών 5 €. Κάτω των 4 δωρεάν. Δείτε τις οικογενειακές τιμές στην ιστοσελίδα.', '普通票 7 欧元，4–18 岁及 65 岁以上 5 欧元，4 岁以下免费。家庭票看馆方票价表。'),
    url: 'https://meteoramuseum.gr/blog/autumn-opening-hours-2026',
    ticketsUrl: 'https://meteoramuseum.gr/plan-your-visit-to-museum',
  },
  hellenic: {
    hours: text('The municipal listing gives weekdays 09:00–21:00 and Sundays and holidays 11:00–21:00. Contact the museum for the schedule on your date.', 'Η δημοτική καταχώριση αναφέρει καθημερινές 09:00–21:00, Κυριακές και αργίες 11:00–21:00. Ρωτήστε το μουσείο για την ημέρα σας.', '市镇旅游名录列平日 09:00–21:00、周日及节假日 11:00–21:00。到访当天的安排可向馆方查询。'),
    tickets: text('The municipal listing gives €5 for adults and €4 for under-18s and students.', 'Η δημοτική καταχώριση αναφέρει 5 € για ενήλικες και 4 € για ανηλίκους και φοιτητές.', '市镇旅游名录列成人 5 欧元、未满 18 岁及学生 4 欧元。'),
    url: 'https://www.infotouristmeteora.gr/main-menu/sights/museums/hellenic-culture-museum/general-information-about-the-museum/',
  },
  geology: {
    hours: text('The geopark lists weekdays 09:00–15:00 and weekends 09:00–16:00.', 'Το γεωπάρκο αναφέρει εργάσιμες 09:00–15:00 και σαββατοκύριακα 09:00–16:00.', '地质公园名录列周一至周五 09:00–15:00、周末 09:00–16:00。'),
    tickets: askTickets,
    url: 'https://www.meteorapyligeopark.gr/en/item/museum-of-geological-formations-of-meteora/',
  },
} satisfies Record<string, Policy>;

const addresses: Record<string, Translation> = {
  'doliana-holy-cross': text('Doliana–Krania, Aspropotamos, Kalambaka 422 00', 'Δολιανά–Κρανιά Ασπροποτάμου, Καλαμπάκα 422 00', '阿斯普罗波塔莫斯，多利亚纳–克拉尼亚，卡兰巴卡 422 00'),
  'krania-folk-museum': text('Former primary school, Krania 420 36', 'Παλιό δημοτικό σχολείο, Κρανιά 420 36', '克拉尼亚旧小学，420 36'),
  'michos-bridge': text('Tria Potamia–Chaliki road, near the Anthousa junction, Aspropotamos 420 36', 'Επαρχιακή οδός Τρία Ποτάμια–Χαλίκι, κοντά στη διακλάδωση Ανθούσας, Ασπροπόταμος 420 36', '三河镇至哈利基公路，安苏萨岔口附近，阿斯普罗波塔莫斯 420 36'),
  'tsitsanis-museum': text('1 Karditsis Street, Trikala 421 00', 'Καρδίτσης 1, Τρίκαλα 421 00', '卡尔季齐斯街 1 号，特里卡拉 421 00'),
  'meteora-natural-history-museum': text('46 Pindou Street, Kalambaka 422 00', 'Πίνδου 46, Καλαμπάκα 422 00', '平都街 46 号，卡兰巴卡 422 00'),
  'trikala-sports-museum': text('Kastrakideio, Kapodistriou Street, Trikala', 'Καστρακίδειο, Καποδιστρίου, Τρίκαλα', '卡波迪斯特里乌街卡斯特拉基迪奥楼，特里卡拉'),
  'trikala-synagogue': text('Athanasiou Diakou Street, Trikala', 'Αθανασίου Διάκου, Τρίκαλα', '阿塔纳西乌·迪亚库街，特里卡拉'),
  'meteora-geology-museum': text('Former primary school, Kastraki central square', 'Παλαιό δημοτικό σχολείο, κεντρική πλατεία Καστρακίου', '卡斯特拉基中央广场旧小学'),
  'trikala-central-bridge': text('Iroon Polytechniou Square and Asklipiou Street, Trikala', 'Πλατεία Ηρώων Πολυτεχνείου και οδός Ασκληπιού, Τρίκαλα', '理工学院英雄广场与阿斯克利皮乌街交界，特里卡拉'),
  'pertouli-ski-centre': text('Pertouli Meadows, Elati–Pertouli road', 'Περτουλιώτικα Λιβάδια, δρόμος Ελάτης–Περτουλίου', '佩尔图利草甸，埃拉蒂至佩尔图利公路旁'),
  'koziakas-refuge': text('Bakola plateau, Koziakas, via Pertouli Meadows', 'Οροπέδιο Μπακόλα, Κόζιακας, μέσω Περτουλιώτικων Λιβαδιών', '科济阿卡斯山巴科拉台地，由佩尔图利草甸进入'),
};

const phones: Record<string, string> = {
  'krania-folk-museum': '+30 698 431 1241',
  'tsitsanis-museum': '+30 24310 77977',
  'meteora-natural-history-museum': '+30 24320 24959',
  'meteora-geology-museum': '+30 24323 06625',
};

type Fact = { kind: keyof typeof placeTypes; policy: keyof typeof policies; duration: string; tagline: Translation };
export function getVisitFacts(slug: string, locale: GuideLocale) {
  const fact = (facts as Record<string, Fact>)[slug];
  if (!fact) return;
  const policy: Policy = policies[fact.policy];
  const units = { en: ' min', el: ' λεπτά', zh: ' 分钟' };
  return {
    kind: placeTypes[fact.kind][locale],
    tagline: fact.tagline[locale],
    duration: slug === 'agia-paraskevi-neraidochori' && !fact.duration ? undefined : fact.duration + units[locale],
    address: addresses[slug]?.[locale],
    hours: policy.hours[locale],
    phone: phones[slug],
    tickets: policy.tickets[locale],
    url: policy.url,
    ticketsUrl: policy.ticketsUrl,
  };
}
