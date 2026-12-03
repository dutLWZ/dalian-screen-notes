export const defaultLocale = 'zh';
export const locales = ['zh', 'en'] as const;
export type Locale = (typeof locales)[number];

const ui: Record<Locale, Record<string, string>> = {
  zh: {
    'site.name': '银幕质检 · Screen QA',
    'site.tagline': '非商业放映的 DCP 制作与影院验证（大连）',
    'nav.home': '首页',
    'nav.tests': '验证记录',
    'nav.dcp': 'DCP 制作',
    'nav.subtitles': '字幕工作流',
    'nav.dalianCinemas': '大连影院',
    'nav.legal': '法律风险',
    'nav.about': '关于',
    'home.hero.title': '银幕质检 · Screen QA',
    'home.hero.subtitle': '记录个人制作的 DCP 经过真实影院放映链路后的画面、声音、字幕实际效果；分享 DCP 与字幕制作方法、大连本地放映资源与法律注意事项。',
    'home.hero.cta': '查看验证记录',
    'home.sections.title': '栏目',
    'home.latest.title': '最新验证记录',
    'home.latest.more': '查看全部',
    'section.coming': '内容建设中，敬请期待。',
    'sections.tests.title': '验证记录',
    'sections.tests.desc': '影片画面、声音、字幕在真实影院 DCP 放映后的实际验证结果。',
    'sections.dcp.title': 'DCP 制作',
    'sections.dcp.desc': '如何把素材制作成合规、可播放的 OV/VF DCP。',
    'sections.subtitles.title': '字幕工作流',
    'sections.subtitles.desc': '不同字幕格式（SRT/ASS/PGS 等）的处理与封装工作流。',
    'sections.cinemas.title': '大连影院',
    'sections.cinemas.desc': '如何寻找可放映的影院、本地放映资源与注意事项（大众点评指路）。',
    'sections.legal.title': '法律风险',
    'sections.legal.desc': '中国大陆非商业性电影放映的法律风险分析与注意事项。',
    'sections.about.title': '关于',
    'sections.about.desc': '项目说明、验证方法论与投稿指南。',
  },
  en: {
    'site.name': 'Screen QA · 银幕质检',
    'site.tagline': 'DCP authoring & cinema verification for non-commercial screenings (Dalian)',
    'nav.home': 'Home',
    'nav.tests': 'Verification',
    'nav.dcp': 'DCP Authoring',
    'nav.subtitles': 'Subtitles',
    'nav.dalianCinemas': 'Dalian Cinemas',
    'nav.legal': 'Legal Notes',
    'nav.about': 'About',
    'home.hero.title': 'Screen QA · 银幕质检',
    'home.hero.subtitle': 'How personally authored DCPs actually behave through a real cinema projection chain — picture, sound, subtitles — plus DCP/subtitle workflows, Dalian screening resources, and legal notes.',
    'home.hero.cta': 'Browse verification records',
    'home.sections.title': 'Sections',
    'home.latest.title': 'Latest verification records',
    'home.latest.more': 'View all',
    'section.coming': 'Content is under construction.',
    'sections.tests.title': 'Verification',
    'sections.tests.desc': 'Real-world verification of picture, sound, and subtitles after cinema DCP projection.',
    'sections.dcp.title': 'DCP Authoring',
    'sections.dcp.desc': 'How to turn source material into compliant, playable OV/VF DCPs.',
    'sections.subtitles.title': 'Subtitle Workflows',
    'sections.subtitles.desc': 'Workflows for different subtitle formats (SRT/ASS/PGS and more).',
    'sections.cinemas.title': 'Dalian Cinemas',
    'sections.cinemas.desc': 'How to find cinemas for test screenings, local resources and notes (via Dianping search).',
    'sections.legal.title': 'Legal Notes',
    'sections.legal.desc': 'Legal risk analysis and notes for non-commercial film screenings in mainland China.',
    'sections.about.title': 'About',
    'sections.about.desc': 'About this project, verification methodology, and contribution guide.',
  },
};

export function useTranslations(locale: string) {
  const dict = ui[locale as Locale] ?? ui[defaultLocale];
  return (key: string): string => dict[key] ?? ui[defaultLocale][key] ?? key;
}

export function localize(locale: string, path = ''): string {
  let base = import.meta.env.BASE_URL ?? '/';
  if (!base.endsWith('/')) base += '/';
  const prefix = locale === defaultLocale ? '' : `${locale}/`;
  const p = path ? `${path}/` : '';
  let url = `${base}${prefix}${p}`;
  url = url.replace(/\/{2,}/g, '/');
  return url;
}
