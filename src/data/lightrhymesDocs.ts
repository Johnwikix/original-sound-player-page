import type { DocChapter } from './docTypes'

/**
 * LightRhymes 映律的设置指南。
 * 条目与分组依据 Spectrum 仓库 View/WindowSettingsPage.xaml 与 Strings 目录下的 resw 资源文件，
 * 因此名称与实际界面一致。
 */
export const lightrhymesDocs: DocChapter[] = [
  {
    key: 'lr-getting-started',
    number: '00',
    icon: '🚀',
    title: '快速上手',
    titleEn: 'Getting Started',
    intro: '系统要求、安装方式、首次启动与第一个可视化窗口。',
    introEn: 'System requirements, installation, first launch, and your first visualizer window.',
    items: [
      {
        name: '系统要求',
        nameEn: 'System Requirements',
        type: 'text',
        description:
          'Windows 10 1809（10.0.17763.0）或更高版本，仅支持 x64。极光之环、音域回响和辞曲新境在普通显卡上即可运行；光迹万象需要支持 DXR 的显卡。',
        descriptionEn:
          'Windows 10 version 1809 (10.0.17763.0) or later, x64 only. Aurora Ring, Sonic Topography and Folia run on ordinary GPUs; Rayscape requires DXR-capable hardware.',
      },
      {
        name: '安装方式',
        nameEn: 'Installation',
        type: 'text',
        description:
          '从 Microsoft Store 安装可获得自动更新，商店版本以 MSIX 分发。也可以按仓库说明从源码构建 Release NativeAOT 版本，入口为 bin/publish/win-x64/Spectrum.exe。',
        descriptionEn:
          'Install from Microsoft Store for automatic updates; the Store build ships as MSIX. You can also build a Release NativeAOT version from source as described in the repository, with bin/publish/win-x64/Spectrum.exe as the entry point.',
      },
      {
        name: '播放来源',
        nameEn: 'Playback Source',
        type: 'text',
        description:
          'LightRhymes 映律不播放音乐。它通过 WASAPI 环回捕获系统音频，并从 SMTC 读取当前曲目、封面与播放进度，所以任何公开系统媒体信息的播放器都可以驱动它。',
        descriptionEn:
          'LightRhymes does not play music. It captures system audio through WASAPI loopback and reads the current track, cover and playback position from SMTC, so any player that publishes system media info can drive it.',
      },
      {
        name: '与 Sincerus 溯音配合',
        nameEn: 'Using with Sincerus',
        type: 'text',
        description:
          '播放来源为 Sincerus 溯音时，LightRhymes 映律会按播放器的设置只读获取歌词，并沿用播放器配置的时间偏移；歌词匹配不到时再查找本地缓存与在线来源。',
        descriptionEn:
          'When Sincerus is the playback source, LightRhymes reads lyrics in the player\'s configured order using read-only access and honors the player\'s timing offset; it falls back to its own cache and online providers when no match is found.',
      },
      {
        name: '第一个窗口',
        nameEn: 'Your First Window',
        type: 'text',
        description:
          '启动后以 1024×1024 小组件打开，尺寸按目标显示器工作区调整。标题栏可切换场景、锁定窗口、全屏和打开设置；快捷键 Ctrl+←/→ 循环切换主效果，L 锁定或解锁，F 切换全屏。',
        descriptionEn:
          'A new window opens as a 1024×1024 widget fitted to the target display\'s work area. The title bar switches scenes, locks the window, toggles fullscreen and opens settings; Ctrl+←/→ cycles main effects, L locks or unlocks, F toggles fullscreen.',
      },
      {
        name: '切换壁纸模式',
        nameEn: 'Switching to Wallpaper Mode',
        type: 'text',
        description:
          '在标题栏点击壁纸按钮，或在托盘的窗口菜单中勾选「壁纸模式」。壁纸绘制在目标显示器的桌面图标下方，每台显示器同时使用一个壁纸窗口。',
        descriptionEn:
          'Click the wallpaper button in the title bar, or check "Wallpaper mode" in the window\'s tray menu. Wallpaper renders behind the desktop icons on the target display, with one wallpaper window per display.',
      },
    ],
  },
  {
    key: 'lr-general-effect',
    number: '01',
    icon: '🎛️',
    title: '通用 · 效果',
    titleEn: 'General · Effect',
    intro: '选择当前窗口使用哪一种可视化效果。',
    introEn: 'Choose which visualization effect the current window uses.',
    items: [
      {
        name: '效果页面',
        nameEn: 'Effect Page',
        type: 'select',
        description:
          '在极光之环、音域回响、辞曲新境和光迹万象之间切换。每个窗口独立保存自己的效果选择，切换不会影响其他窗口。',
        descriptionEn:
          'Switch between Aurora Ring, Sonic Topography, Folia and Rayscape. Each window saves its own effect choice, and switching does not affect other windows.',
        options: ['极光之环', '音域回响', '辞曲新境', '光迹万象'],
        optionsEn: ['Aurora Ring', 'Sonic Topography', 'Folia', 'Rayscape'],
      },
      {
        name: '效果设置分类',
        nameEn: 'Effect Settings Tabs',
        type: 'text',
        description:
          '设置侧栏顶部可以切换编辑目标（某个可视化窗口），每个窗口下有通用、极光之环、音域回响、辞曲新境和光迹万象五个分类，「关于」位于侧栏底部。',
        descriptionEn:
          'The top of the settings sidebar switches the editing target (a specific visualizer window). Each window has General, Aurora Ring, Sonic Topography, Folia and Rayscape tabs, with About at the bottom of the sidebar.',
      },
    ],
  },
  {
    key: 'lr-general-quality',
    number: '02',
    icon: '🖼️',
    title: '通用 · 画质与渲染',
    titleEn: 'General · Quality & Rendering',
    intro: 'HDR、抗锯齿、渲染比例、刷新率与着色器缓存。GPU 画质适用于音域回响、辞曲新境与光迹万象。',
    introEn:
      'HDR, anti-aliasing, render scale, refresh rate and shader cache. GPU quality applies to Sonic Topography, Folia and Rayscape.',
    items: [
      {
        name: 'HDR',
        nameEn: 'HDR',
        type: 'toggle',
        description:
          '为支持的 GPU 效果启用 HDR。当前显示器须在 Windows 中启用 HDR；极光之环始终保持 SDR。',
        descriptionEn:
          'Enable HDR for supported GPU effects. HDR must be enabled for the current display in Windows; Aurora Ring always stays SDR.',
      },
      {
        name: '当前输出',
        nameEn: 'Current Output',
        type: 'text',
        description:
          '显示当前窗口在 HDR10、SDR、不可用与失败之间的实际状态。开关是用户意图，这一项是实际输出结果，两者分开记录。',
        descriptionEn:
          'Reports the actual state of the current window: HDR10, SDR, unavailable or failed. The toggle is user intent and this line is the actual output; the two are tracked separately.',
      },
      {
        name: '白点亮度',
        nameEn: 'White Point Brightness',
        type: 'slider',
        description:
          '可视化效果中普通白色的参考亮度。媒体卡片等界面元素由 Windows 按 SDR 亮度合成。范围 80–4000 nit。',
        descriptionEn:
          'The reference brightness of ordinary white in the visualization. UI elements such as media cards are composited by Windows at SDR brightness. Range 80–4000 nits.',
        range: { min: 80, max: 4000, step: 10, unit: 'nit' },
      },
      {
        name: '最大亮度',
        nameEn: 'Maximum Brightness',
        type: 'slider',
        description:
          'HDR 高光的亮度上限。请按显示器的实际峰值设置，设定值至少等于白点。范围 80–4000 nit。',
        descriptionEn:
          'The upper bound for HDR highlights. Set it to your display\'s actual peak; the value must be at least the white point. Range 80–4000 nits.',
        range: { min: 80, max: 4000, step: 10, unit: 'nit' },
      },
      {
        name: '抗锯齿',
        nameEn: 'Anti-aliasing',
        type: 'select',
        description:
          'FXAA / SMAA 处理画面边缘；XeSS / FSR / DLSS 使用时域重建，需要效果提供深度与运动矢量。不支持时自动回退到 FXAA，并保留已保存的选择。',
        descriptionEn:
          'FXAA and SMAA smooth edges; XeSS, FSR and DLSS use temporal reconstruction and require depth and motion vectors from the effect. Unsupported modes fall back to FXAA while keeping the saved choice.',
        options: ['关闭', 'FXAA 3.11', 'SMAA 1x', 'XeSS', 'FSR 3.1', 'DLSS'],
        optionsEn: ['Off', 'FXAA 3.11', 'SMAA 1x', 'XeSS', 'FSR 3.1', 'DLSS'],
      },
      {
        name: 'DLSS 模型预设',
        nameEn: 'DLSS Model Preset',
        type: 'select',
        description:
          '明确选择 J、K、L 或 M，K 为默认。仅在选择 DLSS 时使用；模型选择独立于渲染比例，可能受驱动覆盖。',
        descriptionEn:
          'Explicitly choose J, K, L or M; K is the default. Used only when DLSS is selected. The model choice is independent of render scale and may be overridden by the driver.',
        options: ['J', 'K', 'L', 'M'],
      },
      {
        name: '渲染比例',
        nameEn: 'Render Scale',
        type: 'slider',
        description:
          '按输出宽高的比例渲染，适用于所有抗锯齿算法。范围 1–100%。',
        descriptionEn:
          'Render at a percentage of the output width and height. Applies to every anti-aliasing mode. Range 1–100%.',
        range: { min: 1, max: 100, step: 1, unit: '%' },
      },
      {
        name: '当前 GPU 渲染状态',
        nameEn: 'Current GPU Rendering Status',
        type: 'text',
        description:
          '显示所选算法是否已生效、是否回退到 FXAA，或当前为 Win2D 效果（极光之环）。已保存的 GPU 画质设置会在切换到 GPU 效果时生效。',
        descriptionEn:
          'Shows whether the selected algorithm is active, whether it fell back to FXAA, or whether the current effect is a Win2D effect (Aurora Ring). Saved GPU quality settings take effect when you switch to a GPU effect.',
      },
      {
        name: '刷新率',
        nameEn: 'Refresh Rate',
        type: 'select',
        description:
          '应用帧率上限，默认 60，预设最高 240。无限帧率会取消应用定时限速，实际呈现仍受 GPU 和显示系统影响。',
        descriptionEn:
          'The application frame limit, 60 by default with presets up to 240. Unlimited removes the app-side limiter; actual presentation still depends on the GPU and display system.',
        options: ['60', '120', '144', '165', '240', '无限帧率'],
        optionsEn: ['60', '120', '144', '165', '240', 'Unlimited'],
      },
      {
        name: '垂直同步',
        nameEn: 'Vertical Sync',
        type: 'toggle',
        description:
          '让 D3D12 可视化与显示器刷新同步。关闭后，呈现仍可能受系统合成器限制。极光之环始终开启垂直同步。',
        descriptionEn:
          'Synchronize D3D12 visuals with the display refresh. When off, presentation may still be limited by the system compositor. Aurora Ring always keeps vertical sync on.',
      },
      {
        name: '着色器管理',
        nameEn: 'Shader Management',
        type: 'text',
        description:
          '缓存位于程序目录。源码或编译选项变化时更新字节码；显卡、驱动或系统变化时重建相关管线。「清理并重建」会重新编译内置着色器，GPU 效果在安全边界自动重新载入。',
        descriptionEn:
          'The cache lives in the program directory. Bytecode updates when source or compile options change; pipelines are rebuilt when the GPU, driver or system changes. "Clear and rebuild" recompiles the built-in shaders, and GPU effects reload at a safe boundary.',
      },
    ],
  },
  {
    key: 'lr-general-audio',
    number: '03',
    icon: '🔊',
    title: '通用 · 音频与外观',
    titleEn: 'General · Audio & Appearance',
    intro: '环回采样率、频谱条数、主窗口材质与底部字幕。',
    introEn: 'Loopback sample rate, spectrum bar count, main window material and bottom subtitles.',
    items: [
      {
        name: '音频设备采样率（Hz）',
        nameEn: 'Audio Device Sample Rate (Hz)',
        type: 'text',
        description:
          '显示当前 WASAPI 环回采集使用的采样率，由系统音频设备决定，无需手动设置。',
        descriptionEn:
          'Reports the sample rate currently used for WASAPI loopback capture. It is determined by the system audio device and needs no manual setting.',
      },
      {
        name: '频谱条数',
        nameEn: 'Spectrum Bar Count',
        type: 'slider',
        description: '控制频谱分析输出的条数，影响极光之环等频谱类效果的密度。',
        descriptionEn:
          'Controls how many bars the spectrum analysis outputs, affecting the density of spectrum-based effects such as Aurora Ring.',
      },
      {
        name: '主窗口材质',
        nameEn: 'Main Window Material',
        type: 'select',
        description: '设置窗口使用的背景材质与不透明度。',
        descriptionEn: 'Sets the backdrop material and opacity used by the window.',
      },
      {
        name: '底部字幕',
        nameEn: 'Bottom Subtitles',
        type: 'toggle',
        description:
          '在画面下方显示当前歌词与译文。极光之环和音域回响各自还有独立的字幕开关。',
        descriptionEn:
          'Show the current lyric line and its translation along the bottom. Aurora Ring and Sonic Topography each have their own subtitle toggle as well.',
      },
      {
        name: '字幕字体',
        nameEn: 'Subtitle Font',
        type: 'text',
        description:
          '字幕使用本机安装的字体，缺字由系统字体回退处理。该设置与辞曲新境的舞台字体相互独立。',
        descriptionEn:
          'Subtitles use fonts installed on the machine, with system fallback for missing glyphs. This setting is independent of the Folia stage font.',
      },
      {
        name: '字幕字号',
        nameEn: 'Subtitle Font Size',
        type: 'slider',
        description: '范围 12–48 px。辞曲新境的舞台字体另有 50–200% 缩放。',
        descriptionEn:
          'Range 12–48 px. The Folia stage font has its own 50–200% scale.',
        range: { min: 12, max: 48, step: 1, unit: 'px' },
      },
    ],
  },
  {
    key: 'lr-general-lyrics',
    number: '04',
    icon: '📝',
    title: '通用 · 歌词来源与缓存',
    titleEn: 'General · Lyrics Source & Cache',
    intro: '歌词从哪里来、匹配失败怎么办、缓存存在哪里。',
    introEn: 'Where lyrics come from, what to do when matching fails, and where the cache lives.',
    items: [
      {
        name: '歌曲歌词',
        nameEn: 'Song Lyrics',
        type: 'text',
        description:
          '按 Sincerus 溯音的设置读取歌词，必要时查找 LightRhymes 映律缓存或在线匹配。在线来源依次为 QQ 音乐逐字、酷狗逐字、网易云音乐逐行和 LRCLIB，支持 KRC、QRC、LRC、TTML 以及译文。',
        descriptionEn:
          'Reads lyrics in the order configured in Sincerus, falling back to the LightRhymes cache or online matching. Online sources are QQ Music word timings, Kugou word timings, NetEase Music line timings and LRCLIB, with support for KRC, QRC, LRC and TTML plus translations.',
      },
      {
        name: '重新匹配',
        nameEn: 'Match Again',
        type: 'text',
        description:
          '手动触发一次歌词查找。就绪后卡片下方会标明来源：Sincerus 溯音、LightRhymes 映律缓存或在线匹配；未找到时显示歌曲信息，获取失败时可再次重新匹配。',
        descriptionEn:
          'Trigger a lyric lookup manually. Once ready, the line under the card names the source: Sincerus, the LightRhymes cache, or an online match. If nothing is found the song info is shown instead, and a failed lookup can be retried.',
      },
      {
        name: '缓存网络歌词',
        nameEn: 'Cache Online Lyrics',
        type: 'toggle',
        description:
          '按歌曲名称、艺术家和专辑保存成功获取的歌词，默认开启，只保存成功结果。对 Sincerus 溯音的歌词和设置采用只读访问。',
        descriptionEn:
          'Store successful lookups by title, artist and album. Enabled by default and only keeps successful results. Access to Sincerus lyrics and settings is read-only.',
      },
      {
        name: '缓存目录',
        nameEn: 'Cache Folder',
        type: 'text',
        description:
          '每个窗口单独设置。留空使用 LightRhymes 映律的应用数据目录；更改目录会保留原位置的缓存。',
        descriptionEn:
          'Set per window. Leave it empty to use the LightRhymes app data folder; changing the folder keeps existing files in place.',
      },
    ],
  },
  {
    key: 'lr-general-advanced',
    number: '05',
    icon: '⚙️',
    title: '通用 · 高级',
    titleEn: 'General · Advanced',
    intro: '调试覆盖层、后台运行、精准定位、诊断日志与重置。',
    introEn: 'Debug overlay, background running, precise location, diagnostic logs and reset.',
    items: [
      {
        name: '调试覆盖层',
        nameEn: 'Debug Overlay',
        type: 'toggle',
        description:
          '显示渲染与提交速率、CPU/GPU 占用率、频率、功耗、温度、显存/内存及输出状态。FXAA 耗时包含输出编码。排查性能问题时先打开它。',
        descriptionEn:
          'Show render and submit rates, CPU/GPU utilization, clocks, power, temperature, VRAM/RAM usage and output status. FXAA time includes output encoding. Turn it on first when diagnosing performance.',
      },
      {
        name: '关闭后在后台运行',
        nameEn: 'Keep Running in the Background',
        type: 'toggle',
        description: '关闭此窗口后可通过托盘恢复窗口，此窗口的壁纸继续运行。',
        descriptionEn:
          'After closing the window you can restore it from the tray, and this window\'s wallpaper keeps running.',
      },
      {
        name: '使用精准地理位置',
        nameEn: 'Use Precise Location',
        type: 'toggle',
        description:
          '使用 Windows 定位计算光迹万象动态时段的日月位置。默认关闭；关闭或定位不可用时，按系统时区估算（北纬 30° 与时区中央经线）。坐标仅在内存中使用。',
        descriptionEn:
          'Use Windows location to position the sun and moon during dynamic time modes in Rayscape. Off by default; when off or unavailable, positions are estimated from the system time zone (30° N and the zone\'s central meridian). Coordinates are held in memory only.',
      },
      {
        name: '诊断日志',
        nameEn: 'Diagnostic Logs',
        type: 'text',
        description:
          '记录启动、壁纸挂接和异常详情。复现问题后打开日志目录，把日志文件提供给开发者。',
        descriptionEn:
          'Records startup, wallpaper attachment and exception details. After reproducing a problem, open the log directory and send the files to the developer.',
      },
      {
        name: '重置窗口设置',
        nameEn: 'Reset Window Settings',
        type: 'text',
        description:
          '恢复此窗口的默认可视化设置并关闭壁纸模式，保留窗口名称、位置和首选显示器。',
        descriptionEn:
          'Restore this window\'s default visualization settings and turn off wallpaper mode, keeping the window name, position and preferred display.',
      },
    ],
  },
  {
    key: 'lr-aurora',
    number: '06',
    icon: '🟣',
    title: '极光之环',
    titleEn: 'Aurora Ring',
    intro: '基于 Win2D 的 SDR 频谱小组件，频谱采用 SMTC 专辑封面配色。',
    introEn:
      'A Win2D spectrum widget in SDR whose palette comes from the album cover provided by SMTC.',
    items: [
      {
        name: '频谱样式',
        nameEn: 'Spectrum Style',
        type: 'select',
        description: '选择环形频谱的绘制样式。节拍会触发涟漪圆环，封面随低音缩放。',
        descriptionEn:
          'Choose how the ring spectrum is drawn. Beats send ripples through the ring, and the cover pulses with the bass.',
      },
      {
        name: '频谱幅度系数 / 幅度根指数系数',
        nameEn: 'Spectrum Amplitude / Amplitude Root Exponent',
        type: 'slider',
        description: '调节频谱高度的整体幅度与指数响应，决定低音量与高音量之间的差异。',
        descriptionEn:
          'Adjust the overall amplitude and exponent response of the spectrum, shaping how quiet and loud passages differ.',
      },
      {
        name: '频谱平滑系数',
        nameEn: 'Spectrum Smoothness',
        type: 'slider',
        description: '控制频谱随时间变化的平滑程度。数值越高越柔和，响应越慢。',
        descriptionEn:
          'Controls how smoothly the spectrum changes over time. Higher values look softer and respond more slowly.',
      },
      {
        name: '频谱不透明度',
        nameEn: 'Spectrum Opacity',
        type: 'slider',
        description: '调节频谱绘制的不透明度。',
        descriptionEn: 'Adjusts the opacity of the spectrum drawing.',
      },
      {
        name: '旋转速度',
        nameEn: 'Rotation Speed',
        type: 'slider',
        description: '控制封面与圆环的旋转速度。',
        descriptionEn: 'Controls the rotation speed of the cover and ring.',
      },
      {
        name: '图片不透明度',
        nameEn: 'Picture Opacity',
        type: 'slider',
        description: '调节专辑封面绘制的不透明度。',
        descriptionEn: 'Adjusts the opacity of the album cover.',
      },
      {
        name: '文字阴影 / 文字不透明度',
        nameEn: 'Text Shadow / Text Opacity',
        type: 'slider',
        description: '控制曲目信息与字幕文字的阴影强度和不透明度。',
        descriptionEn:
          'Controls the shadow strength and opacity of the track info and subtitle text.',
      },
      {
        name: '歌词字幕',
        nameEn: 'Lyrics Subtitle',
        type: 'toggle',
        description:
          '在画面下方显示当前歌词与译文，字体与字号在「通用」中独立设置。',
        descriptionEn:
          'Show the current lyric line and its translation at the bottom. The font and size are set separately under General.',
      },
    ],
  },
  {
    key: 'lr-sonic',
    number: '07',
    icon: '🏔️',
    title: '音域回响',
    titleEn: 'Sonic Topography',
    intro: '在独立的 D3D12 + ComputeSharp 渲染线程中绘制起伏地形，支持 SDR 与 HDR10。',
    introEn:
      'Audio-driven terrain drawn on a dedicated D3D12 + ComputeSharp render thread, with SDR and HDR10 support.',
    items: [
      {
        name: '颜色主题',
        nameEn: 'Color Theme',
        type: 'select',
        description: '选择地形的配色方案。',
        descriptionEn: 'Choose the terrain color scheme.',
      },
      {
        name: '音频响应强度',
        nameEn: 'Audio Response Strength',
        type: 'slider',
        description: '调节地形随实时音频起伏的幅度。',
        descriptionEn: 'Adjusts how strongly the terrain reacts to real-time audio.',
      },
      {
        name: '响应范围',
        nameEn: 'Response Range',
        type: 'slider',
        description: '限定参与响应的频率范围，让地形只对低频或高频敏感。',
        descriptionEn:
          'Limits the frequency range that drives the response, making the terrain sensitive to only lows or only highs.',
      },
      {
        name: '地形网格',
        nameEn: 'Terrain Grid Size',
        type: 'slider',
        description: '控制地形的网格密度。网格越密，地形细节越多，GPU 开销也越高。',
        descriptionEn:
          'Controls the terrain grid density. A denser grid shows more detail at a higher GPU cost.',
      },
      {
        name: '效果选项',
        nameEn: 'Effect Options',
        type: 'toggle',
        description:
          '空闲波浪、节拍波纹与流星效果可分别开关。空闲波浪在没有音频时保持画面缓慢流动。',
        descriptionEn:
          'Idle waves, beat ripples and meteors can be toggled individually. Idle waves keep the scene moving slowly when there is no audio.',
      },
      {
        name: '峰值强调色 / 强调色强度',
        nameEn: 'Peak Accent Color / Accent Intensity',
        type: 'color',
        description: '为频谱峰值设置强调色，并控制其强度。',
        descriptionEn: 'Sets the accent color for spectrum peaks and controls its intensity.',
      },
      {
        name: '自动旋转 / 旋转速度',
        nameEn: 'Auto Rotate / Rotate Speed',
        type: 'toggle',
        description: '让地形缓慢自转，并设置转速。',
        descriptionEn: 'Slowly rotates the terrain and sets the rotation speed.',
      },
      {
        name: '歌词字幕',
        nameEn: 'Lyrics Subtitle',
        type: 'toggle',
        description:
          '在画面下方显示当前歌词与译文，字体与字号在「通用」中独立设置。',
        descriptionEn:
          'Show the current lyric line and its translation at the bottom. The font and size are set separately under General.',
      },
    ],
  },
  {
    key: 'lr-folia',
    number: '08',
    icon: '🎭',
    title: '辞曲新境',
    titleEn: 'Folia',
    intro: '基于 D3D12 的 GPU 歌词舞台，提供 17 种歌词模式、5 种动态背景和 5 种封面滤镜。',
    introEn:
      'A D3D12 GPU lyric stage with 17 lyric modes, 5 animated backgrounds and 5 cover filters.',
    items: [
      {
        name: '歌词模式',
        nameEn: 'Lyric Mode',
        type: 'select',
        description:
          '切换歌词的排版、运动与光效。共 17 种：流光、心境、云阶、烟岚、清唱、倾斜、环抱、印象、镜台、钟摆、商籁、凝彩、绘光、隐喻、雾笺、花火、文闪。选中后只显示该模式的专属设置。',
        descriptionEn:
          'Switch the layout, motion and lighting of the lyrics. 17 modes: Classic, Cadenza, Partita, Fume, Cappella, Tilt, Claddagh, Monet, Diorama, Pendolo, Sonnet, Tempera, Lumiere, Metaphor, Nebbia, Hanabi and Wenflash. Only the selected mode\'s settings are shown.',
      },
      {
        name: '动态背景',
        nameEn: 'Animated Background',
        type: 'select',
        description: '选择通用、流动渐变、印象、封面滤镜或星空背景。',
        descriptionEn:
          'Choose between Common, Latent, Monet, Cover filter and Sora backgrounds.',
        options: ['通用', '流动渐变', '印象', '封面滤镜', '星空'],
        optionsEn: ['Common', 'Latent', 'Monet', 'Cover filter', 'Sora'],
      },
      {
        name: '封面滤镜',
        nameEn: 'Cover Filter',
        type: 'select',
        description: '对封面图应用抖色、长虹玻璃、纸张肌理、半调网点或镜头畸变。',
        descriptionEn:
          'Apply dithering, fluted glass, paper texture, halftone dots or lens distortion to the cover image.',
        options: ['抖色', '长虹玻璃', '纸张肌理', '半调网点', '镜头畸变'],
        optionsEn: ['Dithering', 'Fluted glass', 'Paper texture', 'Halftone dots', 'Lens distortion'],
      },
      {
        name: '歌词大小 / 歌词字体 / 字重',
        nameEn: 'Lyric Size / Lyric Font / Font Weight',
        type: 'slider',
        description:
          '歌词大小为相对原始布局的 50–200%；字体使用本机安装的字体，缺字由系统回退；字重 100 为细，900 为黑。',
        descriptionEn:
          'Lyric size is 50–200% of the original layout; fonts come from the machine with system fallback; weight 100 is thin and 900 is black.',
        range: { min: 50, max: 200, step: 5, unit: '%' },
      },
      {
        name: '主题来源 / 明暗版本',
        nameEn: 'Theme Source / Theme Variant',
        type: 'select',
        description:
          '自动生成配色，可选封面配色或原版预设，并选择深色（午夜墨染）或浅色（日光素白）。窗口缩放或切换效果不会随机换色，可用「重新生成」手动换一批配色。',
        descriptionEn:
          'Palettes are generated automatically from the cover or from presets, with a dark (Midnight ink) or light (Daylight white) variant. Resizing the window or switching effects never re-rolls colors; use "Regenerate" to pick a new palette manually.',
        options: ['封面配色', '原版预设'],
        optionsEn: ['Cover palette', 'Original presets'],
      },
      {
        name: '长音节强调色',
        nameEn: 'Prolonged Syllable Colors',
        type: 'toggle',
        description:
          '根据音节时长自动选择延长音，并生成与主题协调的颜色。普通行级歌词不推断强调色。',
        descriptionEn:
          'Automatically picks prolonged syllables by duration and generates colors that harmonize with the theme. Ordinary line-level lyrics get no accent.',
      },
      {
        name: '音频响应',
        nameEn: 'Audio Response',
        type: 'select',
        description:
          '调节舞台和动态背景随实时音频变化的幅度。选择「自定义」可在支持的模式和背景中分别细调。',
        descriptionEn:
          'Adjusts how strongly the stage and animated background react to real-time audio. Choose "Custom" to fine-tune supported modes and backgrounds individually.',
        options: ['关闭', '柔和', '标准', '强烈', '自定义'],
        optionsEn: ['Off', 'Soft', 'Standard', 'Strong', 'Custom'],
      },
      {
        name: '镜头动效',
        nameEn: 'Camera Motion',
        type: 'select',
        description: '控制凝彩和商籁的镜头运动及段落转场，可选完整或减弱。',
        descriptionEn:
          'Controls camera movement and section transitions for Tempera and Sonnet, with Full or Reduced options.',
        options: ['完整', '减弱'],
        optionsEn: ['Full', 'Reduced'],
      },
      {
        name: '实时增强',
        nameEn: 'Realtime Motion',
        type: 'toggle',
        description:
          '增强通用背景的频谱缩放，并开启商籁、镜台、钟摆等模式的声音瞬态动效。钟摆的音频动效需要开启此项。',
        descriptionEn:
          'Enhances spectrum scaling in the common background and enables transient audio motion in modes such as Sonnet, Diorama and Pendolo. Pendolo\'s audio motion requires this to be on.',
      },
    ],
  },
  {
    key: 'lr-rayscape',
    number: '09',
    icon: '🌃',
    title: '光迹万象',
    titleEn: 'Rayscape',
    intro: '基于硬件光线追踪（DXR）与路径追踪的实时立体场景，带昼夜天气、歌词灯牌与频谱响应。',
    introEn:
      'Real-time 3D scenes powered by hardware ray tracing (DXR) and path tracing, with dynamic weather, lyric signage and audio-reactive lighting.',
    items: [
      {
        name: '光线追踪状态',
        nameEn: 'Ray Tracing Status',
        type: 'text',
        description:
          '显示硬件能力与实际运行的降噪和重建状态，例如「正在使用硬件路径追踪和 DLSS 光线重建」。硬件要求为 DXR Tier 1.0 与 Shader Model 6.3；支持 DXR 1.1 与 Shader Model 6.5 的设备可使用内联射线查询。显卡不支持 DXR 时舞台会停用，仍可在「通用」中开启底部字幕。',
        descriptionEn:
          'Reports hardware capability and the active denoising and reconstruction modes, for example "Using hardware path tracing and DLSS Ray Reconstruction". Requirements are DXR Tier 1.0 and Shader Model 6.3; devices with DXR 1.1 and Shader Model 6.5 can use inline ray queries. On unsupported GPUs the stage is disabled, but bottom subtitles under General remain available.',
      },
      {
        name: '场景',
        nameEn: 'Scene',
        type: 'select',
        description:
          '四套布景可手动选取或按歌曲自动选择。街区有车辆、发光招牌、雨地积水和玻璃反射；邮轮带波浪驱动的船体运动、甲板歌词屏，两舷客舱窗格随频谱点亮。',
        descriptionEn:
          'Four scenes can be picked manually or chosen by song. Street scenes feature moving vehicles, emissive signs, puddles and glass reflections. The cruise ship moves with the waves, shows lyrics on its deck screens and lights cabin windows on both sides with the spectrum.',
        options: ['按歌曲自动选择', '便利店街角', '加油站停车场', '九龙城寨酒吧', '海上邮轮'],
        optionsEn: ['Choose by song', 'Convenience store', 'Gas station', 'Kowloon bar', 'Ocean cruise'],
      },
      {
        name: '时段',
        nameEn: 'Time of Day',
        type: 'select',
        description:
          '支持跟随设备时钟、四分钟昼夜循环和固定时段（白天、黄昏、夜晚）。太阳和月亮轨迹按设备日期计算。',
        descriptionEn:
          'Follow the device clock, run a four-minute day–night cycle, or fix the time to day, dusk or night. Sun and moon tracks are computed from the device date.',
        options: ['自动', '昼夜循环（4 分钟）', '白天', '黄昏', '夜晚'],
        optionsEn: ['Auto', 'Day–night cycle (4 min)', 'Day', 'Dusk', 'Night'],
      },
      {
        name: '天气',
        nameEn: 'Weather',
        type: 'select',
        description: '支持自动、晴、雨、雪、雾。',
        descriptionEn: 'Choose Auto, Clear, Rain, Snow or Fog.',
        options: ['自动', '晴', '雨', '雪', '雾'],
        optionsEn: ['Auto', 'Clear', 'Rain', 'Snow', 'Fog'],
      },
      {
        name: '缓慢运镜',
        nameEn: 'Camera Drift',
        type: 'toggle',
        description: '让镜头在场景中缓慢移动，关闭后机位固定。',
        descriptionEn:
          'Lets the camera drift slowly through the scene. When off, the camera stays fixed.',
      },
      {
        name: '广告牌歌词',
        nameEn: 'Billboard Lyrics',
        type: 'text',
        description:
          '单独设置当前窗口各场景的广告牌字体与字重（100 为细，400 为常规，900 为黑），与辞曲新境的舞台字体互不影响。',
        descriptionEn:
          'Set the billboard font and weight per window for every scene (100 thin, 400 regular, 900 black), independently of the Folia stage font.',
      },
      {
        name: '镜头焦距',
        nameEn: 'Focal Length',
        type: 'slider',
        description:
          '按 35 mm 全画幅的 24 mm 成像高度换算。焦距越长，取景越紧。范围 28–105 mm，默认 55 mm。',
        descriptionEn:
          'Converted from a 24 mm imaging height on a 35 mm full-frame sensor. Longer focal lengths frame tighter. Range 28–105 mm, 55 mm by default.',
        range: { min: 28, max: 105, step: 1, unit: 'mm' },
      },
      {
        name: '每像素采样数（SPP）',
        nameEn: 'Samples per Pixel (SPP)',
        type: 'slider',
        description: '每帧每个渲染像素的光照采样次数。提高可减少噪点。范围 1–16，默认 1。',
        descriptionEn:
          'Lighting samples per rendered pixel per frame. Raising it reduces noise. Range 1–16, 1 by default.',
        range: { min: 1, max: 16, step: 1 },
      },
      {
        name: '最大反弹次数',
        nameEn: 'Maximum Bounces',
        type: 'slider',
        description:
          '单条光路允许的反射或折射次数。提高可保留更多间接光。范围 1–32，默认 8。',
        descriptionEn:
          'How many reflections or refractions a single light path may take. Raising it keeps more indirect light. Range 1–32, 8 by default.',
        range: { min: 1, max: 32, step: 1 },
      },
      {
        name: '路径追踪降噪',
        nameEn: 'Path Tracing Denoiser',
        type: 'select',
        description:
          '默认自动选择：兼容设备优先使用 DLSS Ray Reconstruction，其余设备使用 NRD。也可手动选择 NRD、DLSS Ray Reconstruction 或无降噪；光线重建失败时可回退 NRD。',
        descriptionEn:
          'Auto prefers DLSS Ray Reconstruction on supported hardware and uses NRD elsewhere. You can also pick NRD, DLSS Ray Reconstruction or no denoising; Ray Reconstruction failures fall back to NRD.',
        options: ['自动（优先 DLSS RR）', 'NRD', 'DLSS Ray Reconstruction', '无降噪'],
        optionsEn: ['Auto (prefer DLSS RR)', 'NRD', 'DLSS Ray Reconstruction', 'None'],
      },
      {
        name: '色散 / 景深模糊 / 泛光',
        nameEn: 'Dispersion / Depth of Field / Bloom',
        type: 'toggle',
        description:
          '三项镜头效果可单独开关。泛光控制亮部光晕和横向光晕。',
        descriptionEn:
          'Three lens effects with individual toggles. Bloom controls the glow around highlights and the horizontal flare.',
      },
      {
        name: '频谱响应强度',
        nameEn: 'Spectrum Response Strength',
        type: 'slider',
        description:
          '调节城市频谱牌、九龙窗户颜色以及邮轮窗格和装饰灯对音乐的响应强度。设为 0 时关闭音频响应。',
        descriptionEn:
          'Adjusts how strongly the city spectrum displays, Kowloon window colors, and the cruise ship\'s windows and decorative lights react to music. Set it to 0 to turn off audio response.',
      },
      {
        name: '使用独立画质设置',
        nameEn: 'Override GPU Quality',
        type: 'toggle',
        description:
          '默认开启，渲染比例为 67%。开启后可单独设置光迹万象的抗锯齿、DLSS 模型预设和渲染比例；关闭时沿用通用 GPU 画质。抗锯齿在使用 NRD 或无降噪时生效，自动模式按 GPU 选择可用的超分算法，超分不可用时回退 FXAA。',
        descriptionEn:
          'Enabled by default at 67% render scale. When on, set anti-aliasing, the DLSS model preset and render scale for Rayscape alone; when off, General GPU quality applies. Anti-aliasing applies with NRD or no denoising; Auto picks a supported upscaler for your GPU and falls back to FXAA when upscaling is unavailable.',
      },
    ],
  },
  {
    key: 'lr-windows',
    number: '10',
    icon: '🪟',
    title: '窗口管理与壁纸',
    titleEn: 'Windows & Wallpaper',
    intro: '新建、重命名、显示、隐藏与关闭可视化窗口，为每个窗口选择显示器、小组件或壁纸模式。',
    introEn:
      'Create, rename, show, hide and close visualizer windows, and pick a display plus widget or wallpaper mode for each one.',
    items: [
      {
        name: '窗口管理',
        nameEn: 'Manage Windows',
        type: 'text',
        description:
          '从托盘的「设置」进入「窗口管理」，可以新建、重命名、显示、隐藏和关闭可视化窗口。这些窗口各自保存效果、画质、位置与外观。',
        descriptionEn:
          'Open Settings from the tray and use Manage windows to create, rename, show, hide or close visualizer windows. Each window saves its own effect, quality, placement and appearance.',
      },
      {
        name: '显示器与模式',
        nameEn: 'Display & Mode',
        type: 'select',
        description:
          '为每个窗口选择显示器，并切换小组件与壁纸模式。显示器断开时回退小组件，重新连上后可恢复壁纸。',
        descriptionEn:
          'Choose a display for each window and switch between widget and wallpaper. A window falls back to widget mode if its display disconnects and can resume wallpaper when it reconnects.',
        options: ['自动', '显示器 1', '显示器 2'],
        optionsEn: ['Automatic', 'Display 1', 'Display 2'],
      },
      {
        name: '壁纸遮挡',
        nameEn: 'Wallpaper Occlusion',
        type: 'text',
        description:
          '壁纸绘制在目标显示器的桌面图标下方。同屏最大化或全屏窗口完整覆盖壁纸时自动暂停渲染，避免浪费 GPU。',
        descriptionEn:
          'Wallpaper renders behind the desktop icons on the target display. Rendering pauses automatically when a maximized or fullscreen window on the same display fully covers the wallpaper, so no GPU time is wasted.',
      },
      {
        name: '托盘菜单',
        nameEn: 'Tray Menus',
        type: 'text',
        description:
          '托盘的各窗口菜单可切换效果与壁纸模式、解锁窗口、新建窗口或打开设置。',
        descriptionEn:
          'Each window\'s tray menu switches its effect and wallpaper mode, unlocks the window, creates a new window or opens settings.',
      },
      {
        name: '小组件操作',
        nameEn: 'Widget Controls',
        type: 'text',
        description:
          '小组件支持悬停显示标题栏、全屏和锁定穿透点击。锁定后窗口置顶且不拦截鼠标；锁定非透明 GPU 效果时会保留系统原生窗口边框。',
        descriptionEn:
          'Widgets support a hover title bar, fullscreen and click-through lock. When locked the window stays on top without intercepting the mouse; locking a non-transparent GPU effect keeps the native system window border.',
      },
    ],
  },
]
