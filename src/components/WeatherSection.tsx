import { getTranslations } from 'next-intl/server';

const forecastUrl = 'https://www.emy.gr/en/forecasts';
const warningsUrl = 'https://www.emy.gr/en/warnings';
const copy = {
  "el": {
    "link": "Προγνώσεις της ΕΜΥ για τη Θεσσαλία",
    "warn": "Προειδοποιήσεις της ΕΜΥ",
    "intro": "Πριν από την επίσκεψή σας, δείτε την περιφερειακή πρόγνωση για τη Θεσσαλία.",
    "note": "Ο ιστότοπος δεν αντλεί αυτόματα δεδομένα καιρού. Οι σύνδεσμοι ανοίγουν τον ιστότοπο της ΕΜΥ."
  },
  "en": {
    "link": "HNMS forecast for Thessaly",
    "warn": "HNMS weather warnings",
    "intro": "Check the regional forecast for Thessaly before visiting the bridge.",
    "note": "This site does not retrieve weather data automatically. The links open the HNMS website."
  },
  "zh": {
    "link": "查看希腊国家气象局的色萨利预报",
    "warn": "查看希腊国家气象局预警",
    "intro": "出发前请查看色萨利地区官方天气预报。",
    "note": "本网站不会自动获取天气数据。点击链接后会前往希腊国家气象局网站。"
  }
};

export default async function WeatherSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'weather' });
  const text = copy[locale as keyof typeof copy] ?? copy.en;
  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>{t('title')}</h2>
        <div className="w-12 h-0.5 mb-4" style={{ background: 'var(--accent)' }} />
        <p className="text-sm mb-10" style={{ color: 'var(--text-muted)' }}>{text.intro}</p>
        <div className="rounded-xl border p-6" style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>
          <p><a href={forecastUrl} rel="noreferrer" className="font-semibold underline">{text.link}</a></p>
          <p className="mt-3"><a href={warningsUrl} rel="noreferrer" className="underline">{text.warn}</a></p>
          <p className="mt-4 text-sm">{text.note}</p>
        </div>
      </div>
    </section>
  );
}
