export type Feature = {
  id: number
  title: string
  titleEn: string
  content: string
  contentEn: string
  image: string
  imageEn: string
  accent: 'amber' | 'cyan' | 'violet'
}

const base = (import.meta.env.BASE_URL || '/') + 'screenshots/'

export const featuresData: Feature[] = [
  {
    id: 1,
    title: 'HDR 播放页与逐字歌词',
    titleEn: 'HDR Now Playing & Synced Lyrics',
    content:
      '在支持 HDR 的显示器上查看着色器背景、标题与逐字歌词。可调参考白点与峰值，选择实时随封面配色的动态着色器，并在歌词上应用浮动、视差或频谱辉光。支持双语 TTML 歌词和本地音译。',
    contentEn:
      'See shader backgrounds, titles, and synced lyrics in HDR on compatible displays. Adjust reference white and peak brightness, choose dynamic cover-based shaders, and configure lyric motion, parallax, and spectrum glow. Bilingual TTML lyrics and local romanization are supported.',
    image: `${base}playing-lyrics.jpg`,
    imageEn: `${base}en/playing-lyrics.jpg`,
    accent: 'violet',
  },
  {
    id: 2,
    title: '十段均衡器与快速音效',
    titleEn: '10-band EQ & Sound Presets',
    content:
      '独立调整十段均衡器的增益与 Q 值，或在播放栏选择音乐厅混响、清晰人声与温暖低频等预设。可按 EBU R128 分析整曲响度并应用固定增益。统一前级增益可按合成频响峰值自动补偿，动态压限器可设置峰值上限。',
    contentEn:
      'Adjust gain and Q across ten bands, or choose Concert Hall reverb, clear vocals, and warm bass from the playback bar. EBU R128 loudness analysis applies a fixed gain to each track. The preamp can compensate for the combined response peak, and the dynamic compressor has an adjustable peak limit.',
    image: `${base}equalizer.jpg`,
    imageEn: `${base}en/equalizer.jpg`,
    accent: 'cyan',
  },
  {
    id: 3,
    title: '卷积校正',
    titleEn: 'Convolution Correction',
    content:
      '绘制 2–32 点校正曲线或导入耳机/房间校正 WAV 脉冲响应（IR），生成最小相位 FIR 实时卷积；支持按输出设备绑定独立校正、编辑即时生效与命名预设管理，内置合成频响实时预览；没有音频输出时也能离线编辑草稿。',
    contentEn:
      'Draw a 2–32 point correction curve or import headphone/room WAV impulse responses (IR) for real-time minimum-phase FIR convolution. Bind corrections to output devices, edit live, manage named presets, and preview the combined response in real time — drafts can be edited offline even without an active audio output.',
    image: `${base}convolution.jpg`,
    imageEn: `${base}en/convolution.jpg`,
    accent: 'amber',
  },
  {
    id: 7,
    title: '本地与网络曲库',
    titleEn: 'Local and Network Music Library',
    content:
      '管理本地文件与 WebDAV、Jellyfin、Navidrome、飞牛音乐曲目。可同步收藏、导入或配对歌单并上报播放。可归组管理同一首歌的版本，并缓存 WebDAV 音频供离线播放。支持本地 CUE 整轨分曲入库、播放和导出。',
    contentEn:
      'Organize local files and music from WebDAV, Jellyfin, Navidrome, or FeiNiu Music. Sync favorites, import or pair playlists, and report plays on supported servers. Group different versions of the same song and cache WebDAV tracks for offline playback. Import, play, and export individual tracks from local CUE albums.',
    image: `${base}library-sources.jpg`,
    imageEn: `${base}en/library-sources.jpg`,
    accent: 'amber',
  },
  {
    id: 4,
    title: '播放统计与听歌报告',
    titleEn: 'Listening Stats & Reports',
    content:
      '查看收听热力图、活跃时段和歌曲、艺人、专辑榜单。可回顾本月、本年和历期的听歌报告，预览并导出 1080 × 1350 PNG 总结图。',
    contentEn:
      'View your listening heatmap, active hours, and top tracks, artists, and albums. Browse monthly and yearly reports for current or past periods and export a 1080 × 1350 PNG summary.',
    image: `${base}listening-report.jpg`,
    imageEn: `${base}en/listening-report.jpg`,
    accent: 'cyan',
  },
  {
    id: 5,
    title: '桌面歌词与任务栏控制',
    titleEn: 'Desktop Lyrics & Taskbar Controls',
    content:
      '桌面歌词支持逐字或逐行、原文与翻译双行显示、描边与动态特效。可切换为任务栏歌词，在任务栏看实时频谱、调音量、切换设备、锁定或缩放歌词，并在应用图标上查看播放进度。',
    contentEn:
      'Show synced lyrics and translations in a floating overlay with custom effects. Switch to taskbar lyrics to see the live spectrum, adjust volume, select an output, lock or resize lyrics, and check progress on the taskbar app icon.',
    image: `${base}desktop-lyrics-wide.jpg`,
    imageEn: `${base}en/desktop-lyrics-wide.jpg`,
    accent: 'violet',
  },
  {
    id: 6,
    title: '高保真输出与曲间过渡',
    titleEn: 'Hi-Fi Output & Track Transitions',
    content:
      '支持 WASAPI 独占或共享、ASIO、DoP 与 DSD Native 位流输出。支持普通、无缝、固定交叉淡化和智能过渡，淡化时长可调，适用于兼容的本地与网络混播队列。',
    contentEn:
      'Choose WASAPI exclusive or shared mode, ASIO, DoP, or native DSD. Normal, gapless, fixed crossfade, and smart transitions are available, with adjustable crossfade and support for compatible mixed local and remote queues.',
    image: `${base}audio-output.jpg`,
    imageEn: `${base}en/audio-output.jpg`,
    accent: 'amber',
  },
]

export type Stat = {
  value: string
  label: string
  labelEn: string
}

export const statsData: Stat[] = [
  { value: '15', label: '音频格式', labelEn: 'Audio Formats' },
  { value: '7', label: '着色器背景', labelEn: 'Shader Backgrounds' },
  { value: '13', label: '全局快捷键', labelEn: 'Global Hotkeys' },
  { value: '7', label: '界面语言', labelEn: 'Interface Languages' },
]
