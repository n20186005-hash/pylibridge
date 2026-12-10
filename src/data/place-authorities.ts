import type { GuideLocale } from './nearby';

type Authority = {
  url: string;
  role: Record<GuideLocale, string>;
};

const authorities = {
  michos: {
    url: 'https://www.dimosmeteoron.com/',
    role: {
      en: 'Ask the Municipality of Meteora about local access to Michos Bridge. Its municipal plan lists the bridge near the Anthousa turnoff, where the old mule route crossed the Acheloos.',
      el: 'Για την τοπική πρόσβαση στο γεφύρι του Μίχου απευθυνθείτε στον Δήμο Μετεώρων. Το δημοτικό σχέδιο καταγράφει το γεφύρι κοντά στη διακλάδωση της Ανθούσας, όπου το παλιό μονοπάτι των υποζυγίων περνούσε τον Αχελώο.',
      zh: '米霍斯石桥的当地通行情况可向梅黛奥拉市政府查询。市政规划将这座桥列在安苏萨岔口附近，旧时驮队由此跨过阿赫洛奥斯河。',
    },
  },
  kraniaMuseum: {
    url: 'https://krania.gr/laografiko-mouseio/',
    role: {
      en: 'The Cultural Association of Krania founded and supports the museum. Arrange visits through the museum’s published telephone number. The collection occupies the former village school, where textiles and tools trace everyday life in the upper valley.',
      el: 'Ο Πολιτιστικός Σύλλογος Κρανιάς δημιούργησε και στηρίζει το μουσείο. Για επίσκεψη καλέστε στον δημοσιευμένο αριθμό του μουσείου. Η συλλογή στεγάζεται στο παλιό σχολείο του χωριού και παρουσιάζει υφαντά και εργαλεία της καθημερινής ζωής στην κοιλάδα.',
      zh: '博物馆由克拉尼亚文化协会创办并支持。参观可拨打博物馆公布的预约电话。馆舍由旧小学改成，织物和工具记录了河谷居民的日常生活。',
    },
  },
  doliana: {
    url: 'https://www.meteorapyligeopark.gr/en/item/holy-monastery-of-the-holy-cross-in-doliana/',
    role: {
      en: 'The Monastery of St Stephen in Meteora runs the site. The Ephorate of Antiquities of Trikala works with the monastery on conservation. The church’s slate roof and clustered domes stand above the firs between Krania and Doliana.',
      el: 'Η Ιερά Μονή Αγίου Στεφάνου Μετεώρων έχει την ευθύνη λειτουργίας. Η Εφορεία Αρχαιοτήτων Τρικάλων συνεργάζεται με τη μονή για τη συντήρηση. Η στέγη με σχιστόπλακες και οι τρούλοι του ναού ξεπροβάλλουν μέσα στα έλατα ανάμεσα στην Κρανιά και τα Δολιανά.',
      zh: '梅黛奥拉圣斯蒂芬修道院负责这里的日常运营，并与特里卡拉古物局合作维护古迹。教堂坐落在克拉尼亚与多利亚纳之间，石板屋面上的圆顶从冷杉林中露出来。',
    },
  },
  pyli: {
    url: 'https://dimospylis.gr/',
    role: {
      en: 'The Municipality of Pyli is the local contact for public access and municipal services.',
      el: 'Ο Δήμος Πύλης είναι ο αρμόδιος φορέας επικοινωνίας για τη δημόσια πρόσβαση και τις δημοτικές υπηρεσίες.',
      zh: '公共通行和市政设施可向皮利市政府查询。',
    },
  },
  trikala: {
    url: 'https://trikalacity.gr/',
    role: {
      en: 'The Municipality of Trikala is responsible for public space and municipal services in this area.',
      el: 'Ο Δήμος Τρικκαίων είναι αρμόδιος για τον δημόσιο χώρο και τις δημοτικές υπηρεσίες στην περιοχή.',
      zh: '街区公共空间及市政服务由特里卡拉市政府负责。',
    },
  },
  cityVenue: {
    url: 'https://trikalacity.gr/',
    role: {
      en: 'The Municipality of Trikala oversees this municipal venue.',
      el: 'Ο Δήμος Τρικκαίων εποπτεύει τον δημοτικό αυτό χώρο.',
      zh: '这处市立场馆由特里卡拉市政府负责。',
    },
  },
  antiquities: {
    url: 'https://www.culture.gov.gr/',
    role: {
      en: 'The Ephorate of Antiquities of Trikala, part of the Greek Ministry of Culture, oversees monument protection and access arrangements.',
      el: 'Η Εφορεία Αρχαιοτήτων Τρικάλων του Υπουργείου Πολιτισμού είναι αρμόδια για την προστασία του μνημείου και τις ρυθμίσεις πρόσβασης.',
      zh: '古迹保护与参观安排由希腊文化部特里卡拉古物局负责。',
    },
  },
  meteora: {
    url: 'https://whc.unesco.org/en/list/455/',
    role: {
      en: 'The monastic community sets its visiting hours. The Greek Ministry of Culture oversees monument protection through its regional antiquities service.',
      el: 'Η μοναστική κοινότητα καθορίζει το ωράριο. Το Υπουργείο Πολιτισμού εποπτεύει την προστασία των μνημείων μέσω της περιφερειακής αρχαιολογικής υπηρεσίας.',
      zh: '院内接待时段由本修道院安排，古迹保护由希腊文化部的地方古物机构负责。',
    },
  },
  porta: {
    url: 'https://api.et.gr/apiFEK/2/2026/6405/pdf#page=25',
    role: {
      en: 'The Ephorate of Antiquities of Trikala protects the church, and Dousiko Monastery arranges visits inside.',
      el: 'Η Εφορεία Αρχαιοτήτων Τρικάλων προστατεύει τον ναό και η Μονή Δουσίκου οργανώνει την επίσκεψη στο εσωτερικό.',
      zh: '特里卡拉古物局负责教堂古迹保护，室内参观由杜西科修道院安排。',
    },
  },
  dousiko: {
    url: 'https://www.meteorapyligeopark.gr/en/item/monastery-of-dousiko-pyli/',
    role: {
      en: 'The Dousiko monastic community arranges services and visitor access.',
      el: 'Η αδελφότητα της Μονής Δουσίκου οργανώνει τις ακολουθίες και την πρόσβαση των επισκεπτών.',
      zh: '礼拜与访客接待由杜西科修道院管理。',
    },
  },
  university: {
    url: 'https://www.auth.gr/press/anakoinosi-apth-schetika-me-ti-leitoyrg/',
    role: {
      en: 'Aristotle University of Thessaloniki manages the Pertouli University Forest. The ski centre publishes its own operating notices.',
      el: 'Το Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης διαχειρίζεται το Πανεπιστημιακό Δάσος Περτουλίου. Το χιονοδρομικό έχει δικές του ανακοινώσεις.',
      zh: '佩尔图利大学林区由塞萨洛尼基亚里士多德大学管理，滑雪中心另行发布运营公告。',
    },
  },
  goura: {
    url: 'https://www.elameteoratrikala.com/en/pyli/see-and-do/holy-monastery-of-gouras',
    role: {
      en: 'The community of Goura Monastery arranges services and visitor access inside the grounds.',
      el: 'Η κοινότητα της Μονής Γκούρας οργανώνει τις ακολουθίες και την πρόσβαση των επισκεπτών στον περίβολο.',
      zh: '院内礼拜与访客接待由古拉修道院安排。',
    },
  },
  folk: {
    url: 'https://www.elameteoratrikala.com/en/pyli/see-and-do/pyli-folk-museum',
    role: {
      en: 'Visitor arrangements are made with the Pyli Folk Museum, which houses the private collection of Nikolaos Mardanis.',
      el: 'Η επίσκεψη οργανώνεται με το Λαογραφικό Μουσείο Πύλης, που στεγάζει την ιδιωτική συλλογή του Νικολάου Μαρδάνη.',
      zh: '参观联络由皮利民俗馆处理，馆内陈列尼科劳斯·马尔达尼斯的私人收藏。',
    },
  },
  ski: {
    url: 'https://www.pertouliski.gr/',
    role: {
      en: 'Pertouli Ski Center Single-Member P.C. operates the centre and publishes lift and piste updates.',
      el: 'Η PERTOULI SKI CENTER ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε. διαχειρίζεται το κέντρο και ενημερώνει για πίστες και αναβατήρες.',
      zh: '雪场由 Pertouli Ski Center 单一股东公司运营，雪道和缆车公告由雪场发布。',
    },
  },
  refuge: {
    url: 'https://www.koziakasrefuge.gr/',
    role: {
      en: 'The Koziakas Refuge operator manages access to the hut and overnight bookings.',
      el: 'Ο διαχειριστής του Καταφυγίου Κόζιακα ρυθμίζει την πρόσβαση και τις κρατήσεις διανυκτέρευσης.',
      zh: '山屋的开放和留宿预订由科济阿卡斯山屋运营方负责。',
    },
  },
  synagogue: {
    url: 'https://www.kis.gr/en/communities/trikala/history',
    role: {
      en: 'The Jewish Community of Trikala is the contact for worship and arranged visits.',
      el: 'Η Ισραηλιτική Κοινότητα Τρικάλων είναι αρμόδια για τη λατρεία και τις οργανωμένες επισκέψεις.',
      zh: '礼拜和预约参观由特里卡拉犹太社群联络安排。',
    },
  },
  geology: {
    url: 'https://dimosmeteoron.com/index.php/toyrismos/plirofories/aksizei-na-episkefteite/mouseia/mouseio-geologikon-sximatismon-meteoron',
    role: {
      en: 'The Municipality of Meteora provides visitor information for the geological museum in Kastraki.',
      el: 'Ο Δήμος Μετεώρων παρέχει πληροφορίες επίσκεψης για το γεωλογικό μουσείο στο Καστράκι.',
      zh: '卡斯特拉基地质馆的接待信息由梅黛奥拉市政府公布。',
    },
  },
  naturalHistory: {
    url: 'https://meteoramuseum.gr/',
    role: {
      en: 'The Natural History Museum of Meteora and Mushroom Museum handles admission and group visits.',
      el: 'Το Μουσείο Φυσικής Ιστορίας Μετεώρων και Μουσείο Μανιταριών οργανώνει την είσοδο και τις ομαδικές επισκέψεις.',
      zh: '入馆与团体接待由梅黛奥拉自然史与蘑菇博物馆处理。',
    },
  },
  education: {
    url: 'https://www.elameteoratrikala.com/en/meteora/see-and-do/book-museum',
    role: {
      en: 'The Hellenic Culture Museum team handles visitor and school-group arrangements.',
      el: 'Η ομάδα του Μουσείου Ελληνικής Παιδείας οργανώνει τις ατομικές και σχολικές επισκέψεις.',
      zh: '个人参观和学校团体接待由希腊教育文化博物馆安排。',
    },
  },
  mill: {
    url: 'https://www.elameteoratrikala.com/en/pyli/see-and-do/milos-palaiokarias-dipla-sto-potami',
    role: {
      en: 'Ask the mill staff about demonstrations. The Municipality of Pyli is the local contact for access in Kato Palaiokarya.',
      el: 'Για επιδείξεις ρωτήστε στο προσωπικό του μύλου. Για την τοπική πρόσβαση στην Κάτω Παλαιοκαρυά απευθυνθείτε στον Δήμο Πύλης.',
      zh: '水磨演示由现场人员安排，下帕莱奥卡里亚的进出道路可向皮利市政府查询。',
    },
  },
} satisfies Record<string, Authority>;

const group: Record<string, keyof typeof authorities> = {
  'doliana-holy-cross': 'doliana',
  'krania-folk-museum': 'kraniaMuseum',
  'michos-bridge': 'michos',
  'porta-panagia': 'porta',
  'dousiko-monastery': 'dousiko',
  'palaiokarya-bridge': 'pyli',
  elati: 'pyli',
  pertouli: 'pyli',
  'pertouli-meadows': 'university',
  neraidochori: 'pyli',
  ropoto: 'pyli',
  'koziakas-hiking': 'pyli',
  'suspension-footbridge': 'pyli',
  'goura-monastery': 'goura',
  'pyli-folk-museum': 'folk',
  'agios-vissarion-lake': 'pyli',
  'palaiokarya-watermill': 'mill',
  'lake-gitzi': 'trikala',
  'pertouli-ski-centre': 'ski',
  'koziakas-refuge': 'refuge',
  'mpei-cave': 'pyli',
  'trikala-central-bridge': 'trikala',
  'trikala-fortress': 'antiquities',
  'matsopoulos-mill': 'cityVenue',
  'agios-georgios-park': 'trikala',
  varousi: 'trikala',
  manavika: 'trikala',
  'tsitsanis-museum': 'cityVenue',
  'kursum-mosque': 'antiquities',
  'trikala-sports-museum': 'cityVenue',
  'profitis-ilias-hill': 'trikala',
  'trikala-synagogue': 'synagogue',
  'asklipiou-bridge': 'trikala',
  'kalambaka-dormition-church': 'antiquities',
  'great-meteoron': 'meteora',
  'meteora-holy-trinity': 'meteora',
  'meteora-st-stephen': 'meteora',
  'varlaam-monastery': 'meteora',
  'agios-nikolaos-anapafsas': 'meteora',
  'rousanou-monastery': 'meteora',
  'meteora-natural-history-museum': 'naturalHistory',
  'hellenic-culture-museum': 'education',
  'meteora-geology-museum': 'geology',
};

export function getPlaceAuthority(slug: string): Authority | undefined {
  return authorities[group[slug]];
}
