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
    title: '逐字歌词与着色器背景',
    titleEn: 'Word-by-word Lyrics & Shader Backgrounds',
    content:
      '7 种动态着色器背景（流体、PS3 XMB、旋转网格、液态流、渐变流动、波动、色彩共振）按封面取色实时渲染，支持光波与雾化氛围；播放页逐字歌词逐字点亮、字符浮动缩放，换行采用流波弹簧、逐行错峰等缓动曲线（可调）；原文与翻译双语对照，兼容 TTML 双语歌词，内置本地发音音译引擎。',
    contentEn:
      'Seven dynamic shader backgrounds (Fluid, PS3 XMB, Rotating Mesh, Liquid Flow, Gradient Flow, Wavy, Chromatic Resonance) render live from cover colors with light-wave and fog ambience. Lyrics light up word by word with floating/scaling characters and eased per-line scrolling (FlowWave spring, staggered lines — both adjustable); original and translation are shown side by side, TTML dual-language lyrics are supported, and a local romanization engine is built in.',
    image: `${base}playing-lyrics.jpg`,
    imageEn: `${base}en/playing-lyrics.jpg`,
    accent: 'violet',
  },
  {
    id: 2,
    title: '十段均衡器与响度均一化',
    titleEn: '10-band EQ & Loudness Normalization',
    content:
      '内置自定义十段均衡器，各频段增益与 Q 值独立可调并提供多种预设；按 EBU R128 后台分析整曲响度，平滑应用固定增益并缓存结果，不改文件、不压缩动态；统一前级增益按合成频响峰值自动补偿，动态压限器可设峰值保护上限。',
    contentEn:
      'A custom 10-band equalizer with per-band gain and adjustable Q plus presets. Full-track loudness is analyzed in the background per EBU R128 and applied as a cached fixed gain — files are never modified and dynamics stay intact. A unified preamp auto-compensates from the combined response peak, and the dynamic compressor offers an adjustable peak-protection ceiling.',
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
    id: 4,
    title: '音乐库、版本管理与音乐源',
    titleEn: 'Library, Versions & Remote Sources',
    content:
      '按歌曲、专辑、艺术家、文件夹或收藏夹多维浏览，支持发行年份等排序；标题、专辑与艺术家署名一致的重复文件自动归组为同一首歌的多个版本，可设首选、拆分或移除缺失版本；接入 WebDAV 服务器（NAS、Alist/OpenList 等）与本地音乐同库管理，可选音频缓存离线播放；内置收听热力图、时段活跃度与 Top 榜单统计。',
    contentEn:
      'Browse by songs, albums, artists, folders or favorites with sorting by release year and more; duplicate files with matching title, album and artist credits are grouped as multiple versions of one song — set a preferred version, split groups, or remove missing ones. WebDAV servers (NAS, Alist/OpenList, etc.) are managed alongside local music, with an optional audio cache for offline playback. A listening heatmap, hourly activity chart and Top charts are built in.',
    image: `${base}stats.jpg`,
    imageEn: `${base}en/stats.jpg`,
    accent: 'cyan',
  },
  {
    id: 5,
    title: '桌面歌词与任务栏联动',
    titleEn: 'Desktop Lyrics & Taskbar',
    content:
      '独立桌面歌词窗口悬停在桌面上方：逐字/逐行模式、双行显示（原文+翻译）、描边发光、雾化/飘雪/雨滴特效与自定义配色，锁定不挡操作，看歌词无需切回播放器；任务栏同步显示滚动歌词、实时频谱与播放控制。',
    contentEn:
      'A standalone desktop lyrics overlay with word-by-word or line modes, dual-line display (original + translation), glow and outline, fog/snow/rain effects and custom colors — lockable, click-through, no need to switch back to the player. The taskbar shows scrolling lyrics, a live spectrum, and playback controls.',
    image: `${base}desktop-lyrics-wide.jpg`,
    imageEn: `${base}en/desktop-lyrics-wide.jpg`,
    accent: 'violet',
  },
  {
    id: 6,
    title: '专业输出与多种背景材质',
    titleEn: 'Pro Output & Backdrop Materials',
    content:
      'WASAPI 独占/共享、ASIO、DoP 与 DSD Native 位流输出，实验性 5.1 与 Atmos HDMI 直通；Mica、Acrylic 等 5 种应用背景材质，配合深浅主题与封面取色。',
    contentEn:
      'WASAPI exclusive/shared, ASIO, DoP and DSD Native bitstream output plus experimental 5.1 and Atmos HDMI passthrough; 5 backdrop materials including Mica and Acrylic with dark/light themes and cover tinting.',
    image: `${base}cover-shader.jpg`,
    imageEn: `${base}en/cover-shader.jpg`,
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
  { value: '5', label: '背景材质', labelEn: 'Backdrop Materials' },
]
