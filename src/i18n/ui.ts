export const ui: Record<string, string> = {
  'site.name': '上银幕 · To the Screen',
  'site.tagline': '把片子放上银幕：找影院 · DCP 制作 · 放映验证（大连）',
  'nav.home': '首页',
  'nav.findCinema': '如何找影院',
  'nav.dcp': 'DCP 制作',
  'nav.subtitles': '字幕工作流',
  'nav.legal': '法律风险',
  'nav.about': '关于',
  'home.hero.title': '上银幕 · To the Screen',
  'home.hero.subtitle': '分享非商业放映的完整链路：如何找影院（重点）、DCP 与字幕制作（可外包）、影院放映验证，以及法律注意事项。',
  'home.howto.title': '如何做 · 从素材到大银幕',
  'home.howto.intro': '流程：找影院 → DCP 制作 → 播放器检查 → 影院放映验证。最关键的一步是找影院；DCP-o-matic 制作 OV/VF、字幕封装、播放器检查，都可以交给别人制作。',
  'home.howto.ctaCinema': '如何找影院（重点）',
  'home.howto.ctaDcp': 'DCP 制作指南（可外包）',
  'home.howto.ctaSubtitles': '字幕工作流（可外包）',
  'home.risk.title': '风险叙述 · 放映的法律风险',
  'home.risk.intro': '公映许可证与放映授权是两项独立要求；非营利 ≠ 合法，固定社群 ≠ 私人家庭。五个分析维度、影院与组织者的责任、可能的处罚，都在这里。',
  'home.risk.cta': '阅读风险分析',
  'home.skills.title': '项目 Skills',
  'home.skills.desc': '本项目的全部 skill 文件（Agent Skills 格式），可在 GitHub 查看或下载。',
  'section.coming': '内容建设中，敬请期待。',
  'sections.cinemas.title': '如何找影院',
  'sections.cinemas.desc': '大众点评询问、找小影院、注意观众质量、找熟人——找影院的方法与注意事项。',
  'sections.dcp.title': 'DCP 制作',
  'sections.dcp.desc': '如何把素材制作成合规、可播放的 OV/VF DCP（这些环节可以外包）。',
  'sections.subtitles.title': '字幕工作流',
  'sections.subtitles.desc': '不同字幕格式（SRT/ASS/PGS 等）的处理与封装工作流（可外包）。',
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
