import CreditsPage from '../../../src/CreditsPage';
import { LANGS, alternatesFor } from '../../seo';
import en from '../../../src/i18n/en.json';
import zh from '../../../src/i18n/zh.json';
import fi from '../../../src/i18n/fi.json';

const TITLES = { zh: zh.credits.title, en: en.credits.title, fi: fi.credits.title };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const lang = LANGS.includes(params.lang) ? params.lang : 'zh';
  return {
    title: `${TITLES[lang]} | Finuo`,
    alternates: alternatesFor(lang, '/credits'),
    robots: { index: false, follow: true },
  };
}

export default function Page() {
  return <CreditsPage />;
}
