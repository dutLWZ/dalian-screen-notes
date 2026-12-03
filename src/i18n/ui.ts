export const ui: Record<string, string> = {
  'site.name': '上银幕 · To the Screen',
  'site.tagline': '把片子放上银幕：非商业放映的 DCP 制作与影院验证（大连）',
  'nav.home': '首页',
  'nav.tests': '验证记录',
  'nav.dcp': 'DCP 制作',
  'nav.subtitles': '字幕工作流',
  'nav.dalianCinemas': '大连影院',
  'nav.legal': '法律风险',
  'nav.about': '关于',
  'home.hero.title': '上银幕 · To the Screen',
  'home.hero.subtitle': '记录个人制作的 DCP 经过真实影院放映链路后的画面、声音、字幕实际效果；分享制作方法、大连本地放映资源与法律注意事项。',
  'home.howto.title': '如何做 · 从素材到大银幕',
  'home.howto.intro': '素材检查 → DCP-o-matic 制作 OV/VF → 字幕封装 → 播放器检查 → 影院真实放映验证。全部方法来自本站的实际项目经验。',
  'home.howto.ctaDcp': 'DCP 制作指南',
  'home.howto.ctaSubtitles': '字幕工作流',
  'home.howto.ctaTests': '我的验证记录',
  'home.howto.ctaCinemas': '大连影院',
  'home.howto.latest': '最近验证：',
  'home.risk.title': '风险叙述 · 放映的法律风险',
  'home.risk.intro': '公映许可证与放映授权是两项独立要求；非营利 ≠ 合法，固定社群 ≠ 私人家庭。五个分析维度、影院与组织者的责任、可能的处罚，都在这里。',
  'home.risk.cta': '阅读风险分析',
  'home.skills.title': '项目 Skills',
  'home.skills.desc': '本项目的全部 skill 文件（Agent Skills 格式），可在 GitHub 查看或下载。',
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
};

export function t(key: string): string {
  return ui[key] ?? key;
}

export function path(p = ''): string {
  let base = import.meta.env.BASE_URL ?? '/';
  if (!base.endsWith('/')) base += '/';
  const rest = p ? `${p}/` : '';
  let url = `${base}${rest}`;
  url = url.replace(/\/{2,}/g, '/');
  return url;
}
