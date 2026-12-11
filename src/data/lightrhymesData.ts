/**
 * LightRhymes 映律的展示数据：四种效果、画廊与硬件要求。
 * 文案依据 Spectrum 仓库 README 与 Strings 目录下的 resw 资源文件。
 */

const base = `${import.meta.env.BASE_URL}lightrhymes/`

export type Effect = {
  id: string
  name: string
  nameEn: string
  tag: string
  tagEn: string
  summary: string
  summaryEn: string
  detail: string
  detailEn: string
  image: string
  alt: string
  altEn: string
}

export const effects: Effect[] = [
  {
    id: 'aurora',
    name: '极光之环',
    nameEn: 'Aurora Ring',
    tag: '默认 · Win2D · SDR',
    tagEn: 'Default · Win2D · SDR',
    summary: '环形频谱小组件，频谱采用专辑封面配色。',
    summaryEn: 'A ring spectrum widget whose palette comes from the album cover.',
    detail:
      '基于 Win2D 的 SDR 频谱小组件。频谱采用 SMTC 专辑封面配色，节拍触发涟漪圆环，封面随低音缩放。可在画面下方显示同步字幕。',
    detailEn:
      'A Win2D spectrum widget in SDR. Its palette comes from the album cover provided by SMTC, beats send ripples through the ring, and the cover pulses with the bass. Synced subtitles can be shown along the bottom.',
    image: `${base}aurora-ring.jpg`,
    alt: '极光之环的圆形频谱、专辑封面和同步字幕',
    altEn: 'Aurora Ring displays a circular spectrum, album art and synchronized subtitles',
  },
  {
    id: 'sonic',
    name: '音域回响',
    nameEn: 'Sonic Topography',
    tag: 'D3D12 · SDR / HDR10',
    tagEn: 'D3D12 · SDR / HDR10',
    summary: '随音乐起伏的地形，配节拍涟漪与流星粒子。',
    summaryEn: 'Audio-driven terrain with beat ripples and meteor particles.',
    detail:
      '在独立的 D3D12 + ComputeSharp 渲染线程中绘制起伏地形、节拍涟漪与流星粒子，支持 SDR 和 HDR10。可分别开关空闲波浪、节拍波纹与流星效果。',
    detailEn:
      'Draws audio-driven terrain, beat ripples and meteor particles on a dedicated D3D12 + ComputeSharp render thread, with SDR and HDR10 support. Idle waves, beat ripples and meteors toggle individually.',
    image: `${base}sonic-topography.jpg`,
    alt: '音域回响的紫色地形和音频驱动的亮色起伏',
    altEn: 'Sonic Topography renders a purple terrain with bright audio-driven waves',
  },
  {
    id: 'folia',
    name: '辞曲新境',
    nameEn: 'Folia',
    tag: 'D3D12 · 17 歌词模式',
    tagEn: 'D3D12 · 17 lyric modes',
    summary: 'GPU 歌词舞台，17 种歌词模式与 5 种动态背景。',
    summaryEn: 'A GPU lyric stage with 17 lyric modes and 5 animated backgrounds.',
    detail:
      '基于 D3D12 的 GPU 歌词舞台，提供 17 种歌词模式、5 种动态背景和 5 种封面滤镜。支持封面配色与预设主题、长音节强调色，以及舞台字体、缩放和字重设置。',
    detailEn:
      'A D3D12 GPU lyric stage with 17 lyric modes, 5 animated backgrounds and 5 cover filters. It offers cover-derived palettes and preset themes, prolonged-syllable accent colors, and separate controls for stage font, scale and weight.',
    image: `${base}folia-diorama.jpg`,
    alt: '辞曲新境镜台模式中的逐字渐变歌词与浮动几何体',
    altEn: 'Diorama highlights individual words among floating shapes',
  },
  {
    id: 'rayscape',
    name: '光迹万象',
    nameEn: 'Rayscape',
    tag: 'DXR 路径追踪',
    tagEn: 'DXR path tracing',
    summary: '硬件光线追踪的立体场景，带昼夜天气与歌词灯牌。',
    summaryEn: 'Hardware path-traced 3D scenes with dynamic weather and lyric signage.',
    detail:
      '独立的硬件路径追踪效果。便利店街角、加油站停车场、九龙城寨酒吧和海上邮轮均可显示同步歌词，支持小组件和多显示器壁纸模式。',
    detailEn:
      'A dedicated hardware path-tracing effect. The convenience store, gas station, Kowloon bar and ocean cruise display synced lyrics in a widget or as wallpaper on the selected monitor.',
    image: `${base}rayscape-cruise-night.jpg`,
    alt: '光迹万象的海上邮轮在晴夜亮起舷窗，甲板屏显示同步歌词',
    altEn:
      'The Rayscape cruise ship lights up on a clear night with synchronized lyrics on its deck screen',
  },
]

export type GalleryShot = {
  image: string
  title: string
  titleEn: string
  caption: string
  captionEn: string
  alt: string
  altEn: string
}

export const rayscapeShots: GalleryShot[] = [
  {
    image: `${base}rayscape-cruise-night.jpg`,
    title: '海上邮轮 · 夜',
    titleEn: 'Ocean Cruise · Night',
    caption: '两舷客舱窗格随频谱点亮，甲板屏显示同步歌词。',
    captionEn: 'Cabin windows on both sides light up with the spectrum while the deck screen shows synced lyrics.',
    alt: '晴夜海面上的邮轮，舷窗亮起，甲板屏显示歌词',
    altEn: 'A cruise ship on a clear night with lit cabin windows and lyrics on the deck screen',
  },
  {
    image: `${base}rayscape-cruise.jpg`,
    title: '海上邮轮 · 日落',
    titleEn: 'Ocean Cruise · Sunset',
    caption: '船体随波浪起伏，甲板歌词屏在日落光线下依然清晰。',
    captionEn: 'The hull moves with the waves and the deck lyric screen stays legible at sunset.',
    alt: '晴天日落下的邮轮、起伏的海面和甲板歌词屏',
    altEn: 'The cruise ship sails through a clear sunset with lyrics on its deck screen',
  },
  {
    image: `${base}rayscape-convenience-store.jpg`,
    title: '便利店街角',
    titleEn: 'Convenience Store',
    caption: '雨水、路面倒影、发光灯箱与同步歌词。',
    captionEn: 'Rain, wet street reflections, lit signs and synchronized lyrics.',
    alt: '便利店场景中的雨水、路面倒影、发光灯箱与同步歌词',
    altEn: 'Rain, wet street reflections, lit signs and synchronized lyrics at the convenience store',
  },
  {
    image: `${base}rayscape-gas-station.jpg`,
    title: '加油站停车场',
    titleEn: 'Gas Station',
    caption: '黄昏下的加油站、车辆、湿润路面与灯牌。',
    captionEn: 'The gas station at dusk with cars, a wet forecourt and illuminated signs.',
    alt: '黄昏下的加油站、车辆、湿润路面与灯牌',
    altEn: 'The gas station at dusk with cars, a wet forecourt and illuminated signs',
  },
  {
    image: `${base}rayscape-kowloon-bar.jpg`,
    title: '九龙城寨酒吧',
    titleEn: 'Kowloon Bar',
    caption: '霓虹街道与场景内的歌词灯牌。',
    captionEn: 'A neon street with lyric signage embedded in the scene.',
    alt: '九龙城寨酒吧的霓虹街道与场景歌词',
    altEn: 'The Kowloon bar street with neon lighting and synchronized lyrics',
  },
]

export const foliaShots: GalleryShot[] = [
  {
    image: `${base}folia-diorama.jpg`,
    title: '镜台',
    titleEn: 'Diorama',
    caption: '逐字渐变歌词与浮动几何体。',
    captionEn: 'Word-by-word gradient lyrics among floating shapes.',
    alt: '镜台模式中的逐字渐变歌词与浮动几何体',
    altEn: 'Diorama highlights individual words among floating shapes',
  },
  {
    image: `${base}folia-fume.jpg`,
    title: '烟岚',
    titleEn: 'Fume',
    caption: '几何背景上漂移的歌词。',
    captionEn: 'Lyrics drifting across a geometric backdrop.',
    alt: '烟岚模式中的几何背景与漂移歌词',
    altEn: 'Fume drifts lyrics across a geometric backdrop',
  },
  {
    image: `${base}folia-sonnet.jpg`,
    title: '商籁',
    titleEn: 'Sonnet',
    caption: '发光字形、圆形舞台与动态标线。',
    captionEn: 'Glowing glyphs on a circular stage with animated guides.',
    alt: '商籁模式中的发光字形、圆形舞台与动态标线',
    altEn: 'Sonnet arranges glowing lyrics on a circular stage with animated guides',
  },
  {
    image: `${base}folia-nebbia.jpg`,
    title: '雾笺',
    titleEn: 'Nebbia',
    caption: '透过雾面显现的手写歌词。',
    captionEn: 'Handwritten lyrics appearing through the mist.',
    alt: '雾笺模式中透过雾面显现的手写歌词',
    altEn: 'Handwritten lyrics appear through the mist in Nebbia',
  },
  {
    image: `${base}folia-pendolo.jpg`,
    title: '钟摆',
    titleEn: 'Pendolo',
    caption: '圆盘、轨迹线与歌词。',
    captionEn: 'A circular dial, orbital lines and lyrics.',
    alt: '钟摆模式中的圆盘、轨迹线与歌词',
    altEn: 'Pendolo displays lyrics beside a circular dial and orbital lines',
  },
  {
    image: `${base}folia-hanabi.jpg`,
    title: '花火',
    titleEn: 'Hanabi',
    caption: '胶片边框、歌词与绽放光迹。',
    captionEn: 'A filmstrip frame with lyrics and blooming light trails.',
    alt: '花火模式中的胶片边框、歌词和绽放光迹',
    altEn: 'Hanabi sets lyrics and light trails inside a filmstrip frame',
  },
]

export type Capability = {
  title: string
  titleEn: string
  body: string
  bodyEn: string
}

export const capabilities: Capability[] = [
  {
    title: '歌词匹配',
    titleEn: 'Lyrics matching',
    body: '根据 SMTC 的歌曲信息匹配歌词。播放来源为 Sincerus 溯音时优先按其设置只读获取，再查找本地缓存与在线来源。',
    bodyEn:
      'Lyrics are matched from SMTC song info. With Sincerus as the source, LightRhymes reads them in the player\'s configured order using read-only access, then checks its cache and online providers.',
  },
  {
    title: 'GPU 字形',
    titleEn: 'GPU glyphs',
    body: '采用带边缘纠错和高斯阴影的半精度 MTSDF，跨歌曲复用图集，必要时在后台回退 CPU 生成。',
    bodyEn:
      'Half-precision MTSDF with edge correction and Gaussian shadows. Atlases are reused across songs, with background CPU generation when needed.',
  },
  {
    title: 'HDR10 输出',
    titleEn: 'HDR10 output',
    body: '白点和峰值亮度范围均为 80–4000 nit。应用按窗口所在显示器探测 HDR 能力，必要时回退 SDR。',
    bodyEn:
      'White point and peak brightness both range from 80 to 4,000 nits. The app detects the window\'s display and falls back to SDR when HDR is unavailable.',
  },
  {
    title: '抗锯齿与时域重建',
    titleEn: 'AA and temporal reconstruction',
    body: '可选关闭、FXAA 3.11、SMAA 1x、XeSS、FSR 3.1 或 DLSS，DLSS 可选 J / K / L / M 模型。超分初始化失败时回退 FXAA。',
    bodyEn:
      'Choose Off, FXAA 3.11, SMAA 1x, XeSS, FSR 3.1 or DLSS, with J / K / L / M presets for DLSS. Initialization failures fall back to FXAA.',
  },
  {
    title: '多窗口与壁纸',
    titleEn: 'Multiple windows and wallpaper',
    body: '每个窗口各自保存效果、画质、位置与外观，可选择显示器并在小组件与壁纸之间切换。',
    bodyEn:
      'Each window saves its own effect, quality, placement and appearance, and can pick a display and switch between widget and wallpaper.',
  },
  {
    title: '设置与诊断',
    titleEn: 'Settings and diagnostics',
    body: '调试覆盖层显示渲染与提交速率、CPU/GPU 时间、硬件占用、功耗、温度、显存、渲染尺寸及实际重建模式。',
    bodyEn:
      'The debug overlay reports render and submit rates, CPU and GPU timings, utilization, power, temperature, VRAM, render dimensions and the active reconstruction mode.',
  },
]

export type Spec = { label: string; labelEn: string; value: string; valueEn: string }

export const rayscapeSpecs: Spec[] = [
  { label: '硬件要求', labelEn: 'Hardware', value: 'DXR Tier 1.0 + SM 6.3', valueEn: 'DXR Tier 1.0 + SM 6.3' },
  { label: '进阶能力', labelEn: 'Optional', value: 'DXR 1.1 + SM 6.5 内联射线查询', valueEn: 'DXR 1.1 + SM 6.5 inline ray queries' },
  { label: '布景', labelEn: 'Scenes', value: '4 套，可按歌曲自动选择', valueEn: '4, selectable by song' },
  { label: '时段与天气', labelEn: 'Time & weather', value: '时钟 / 4 分钟昼夜 / 固定；晴雨雪雾', valueEn: 'Clock / 4-min cycle / fixed; clear, rain, snow, fog' },
  { label: '降噪', labelEn: 'Denoising', value: '自动 → DLSS RR，否则 NRD', valueEn: 'Auto → DLSS RR, else NRD' },
  { label: '默认渲染比例', labelEn: 'Default render scale', value: '67%（独立画质）', valueEn: '67% (separate quality)' },
  { label: '镜头焦距', labelEn: 'Focal length', value: '28–105 mm，默认 55 mm', valueEn: '28–105 mm, 55 mm default' },
  { label: '采样', labelEn: 'Sampling', value: '1–16 SPP · 1–32 次反弹', valueEn: '1–16 SPP · 1–32 bounces' },
]
