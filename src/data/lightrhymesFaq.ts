import { products } from './products'
import type { FaqItem } from './faqTypes'

/**
 * LightRhymes 映律的常见问题。
 * 内容依据 Spectrum 仓库 README、Changelog 与 Strings 目录下的 resw 资源文件中的实际提示文案。
 */
export const lightrhymesFaq: FaqItem[] = [
  {
    id: 101,
    question: '光迹万象提示显卡不支持 DXR？',
    questionEn: 'Rayscape says my GPU does not support DXR?',
    steps: [
      '光迹万象需要 DXR Tier 1.0 与 Shader Model 6.3；支持 DXR 1.1 与 Shader Model 6.5 的设备可使用内联射线查询。',
      '在「光迹万象 → 光线追踪状态」查看当前显卡能力。显卡不支持 DXR 时舞台会自动停用，这是预期行为。',
      '停用后其余三种效果不受影响：极光之环、音域回响和辞曲新境在普通显卡上即可运行。',
      '停用期间仍可在「通用 → 歌词字幕」开启底部字幕，继续显示同步歌词。',
      '确认显卡驱动为最新版本；部分显卡需要较新的驱动才暴露 DXR 能力。',
    ],
    stepsEn: [
      'Rayscape requires DXR Tier 1.0 and Shader Model 6.3; devices with DXR 1.1 and Shader Model 6.5 can use inline ray queries.',
      'Check your hardware capability under Rayscape → Ray tracing status. The stage is disabled automatically on GPUs without DXR — this is expected.',
      'The other three effects are unaffected: Aurora Ring, Sonic Topography and Folia all run on ordinary GPUs.',
      'You can still enable bottom subtitles under General → Lyrics subtitle to keep synced lyrics on screen.',
      'Make sure your GPU driver is current; some GPUs only expose DXR with a recent driver.',
    ],
    note: '光迹万象另有独立的画质开销。即使硬件支持，也建议先按默认的 67% 渲染比例与 1 SPP 运行，再逐步提高。',
    noteEn:
      'Rayscape has its own rendering cost. Even on supported hardware, start with the default 67% render scale and 1 SPP, then raise them gradually.',
  },
  {
    id: 102,
    question: '必须搭配 Sincerus 溯音才能使用吗？',
    questionEn: 'Do I need Sincerus to use LightRhymes?',
    steps: [
      '不是必须的。LightRhymes 映律不播放音乐，它通过 WASAPI 环回捕获系统音频，并从 SMTC 读取当前曲目、封面与播放进度。',
      '任何公开系统媒体信息的播放器都可以驱动它，例如系统自带播放器、浏览器或网易云音乐桌面版。',
      '搭配 Sincerus 溯音时体验更完整：LightRhymes 映律会按播放器的设置只读获取歌词，并沿用播放器配置的时间偏移。',
      '两者可分别安装、分别更新，互不依赖。',
    ],
    stepsEn: [
      'No. LightRhymes does not play music: it captures system audio through WASAPI loopback and reads the current track, cover and playback position from SMTC.',
      'Any player that publishes system media info can drive it, such as the built-in Windows player, a browser, or a desktop music client.',
      'Pairing with Sincerus gives the fullest experience: LightRhymes reads lyrics in the player\'s configured order using read-only access and honors the player\'s timing offset.',
      'The two apps install and update independently; neither requires the other.',
    ],
    links: [{ label: 'Sincerus 溯音', labelEn: 'Sincerus', url: products.sincerus.route }],
  },
  {
    id: 103,
    question: '歌词一直显示「等待当前播放歌曲」？',
    questionEn: 'Lyrics keep showing "waiting for the current song"?',
    steps: [
      '这个提示表示没有读到系统媒体信息。请确认播放器正在播放，并且允许公开系统媒体信息。',
      '在 Windows「设置 → 隐私和安全性 → 音乐」中确认相关权限已开启。',
      '部分播放器需要在设置中单独开启 SMTC 集成；浏览器播放通常需要页面处于前台。',
      '播放来源为 Sincerus 溯音时，LightRhymes 映律会优先按播放器设置只读获取歌词；获取失败时在「通用 → 歌词来源」点击「重新匹配」。',
      '匹配成功后卡片下方会标明来源：Sincerus 溯音、LightRhymes 映律缓存或在线匹配。',
    ],
    stepsEn: [
      'This message means no system media info was read. Make sure the player is actually playing and allows publishing system media info.',
      'Check the relevant permission under Windows Settings → Privacy & security → Music.',
      'Some players need SMTC integration enabled separately; browser playback usually requires the tab to be in the foreground.',
      'When Sincerus is the source, LightRhymes first reads lyrics in the player\'s configured order; if that fails, click "Match again" under General → Lyrics source.',
      'Once matched, the line under the card names the source: Sincerus, the LightRhymes cache, or an online match.',
    ],
    note: '「缓存网络歌词」默认开启，只保存成功获取的歌词。缓存目录可在各窗口的「通用 → 歌词缓存」中设置。',
    noteEn:
      'Cache online lyrics is on by default and only stores successful lookups. Set its folder per window under General → Lyrics cache.',
  },
  {
    id: 104,
    question: '开启 HDR 后画面没有变化？',
    questionEn: 'Nothing changes after enabling HDR?',
    steps: [
      '确认当前显示器已在 Windows 中启用 HDR（设置 → 系统 → 显示 → HDR）。',
      '极光之环始终保持 SDR，HDR 开关对它无效。HDR 适用于音域回响、辞曲新境和光迹万象等 GPU 效果。',
      '在「通用 → HDR」查看「当前输出」：它显示实际状态，可能为 SDR（HDR 已关闭）、HDR10 已启用、当前显示器未启用 HDR 或渲染器暂时不可用。',
      '开关是用户意图，「当前输出」是实际结果，两者分开记录——先看后者。',
      '按显示器的实际峰值设置「最大亮度」，且不小于「白点亮度」。两者范围均为 80–4000 nit。',
    ],
    stepsEn: [
      'Confirm HDR is enabled for the current display in Windows (Settings → System → Display → HDR).',
      'Aurora Ring always stays SDR, so the HDR toggle has no effect on it. HDR applies to GPU effects such as Sonic Topography, Folia and Rayscape.',
      'Check "Current output" under General → HDR. It reports the actual state: SDR (HDR off), HDR10 active, the display has no HDR, or the renderer is temporarily unavailable.',
      'The toggle is user intent and Current output is the actual result; they are tracked separately — trust the latter.',
      'Set Maximum brightness to your display\'s real peak, and never below White point brightness. Both range from 80 to 4,000 nits.',
    ],
  },
  {
    id: 105,
    question: '壁纸模式没有显示，或切回桌面后消失？',
    questionEn: 'Wallpaper mode does not show, or disappears on the desktop?',
    steps: [
      '壁纸绘制在目标显示器的桌面图标下方，每台显示器同时使用一个壁纸窗口。确认在「窗口管理」中为该窗口选择了正确的显示器。',
      '同屏最大化或全屏窗口完整覆盖壁纸时会自动暂停渲染，这是为了不浪费 GPU；把窗口还原后壁纸会自动恢复。',
      '显示器断开时窗口会回退为小组件，重新连上后可恢复壁纸模式。',
      '如果提示「壁纸模式不可用」，请稍后从托盘的窗口菜单重试。',
      '确认没有其他动态壁纸软件（如 Wallpaper Engine、TranslucentTB 等）占用同一层。',
    ],
    stepsEn: [
      'Wallpaper renders behind the desktop icons on the target display, with one wallpaper window per display. Confirm the window is assigned to the right display under Manage windows.',
      'Rendering pauses automatically when a maximized or fullscreen window on the same display fully covers the wallpaper. Restoring that window resumes it.',
      'A window falls back to widget mode when its display disconnects and can resume wallpaper once it reconnects.',
      'If you see "Wallpaper mode unavailable", retry from the window\'s tray menu a moment later.',
      'Make sure no other live-wallpaper tool (such as Wallpaper Engine or TranslucentTB) is occupying the same layer.',
    ],
  },
  {
    id: 106,
    question: '锁定窗口后点不到了怎么办？',
    questionEn: 'The window is locked and I can no longer click it?',
    steps: [
      '锁定是「置顶 + 点击穿透」：窗口保持在最前，但鼠标点击会穿过它落到下方的窗口上。这是设计行为，不是故障。',
      '从系统托盘找到该窗口的菜单，选择「解锁窗口」即可恢复操作。',
      '在托盘菜单中也可以直接切换该窗口的效果与壁纸模式，无需先解锁。',
      '未锁定时按 L 键可快速锁定或解锁；极光之环锁定后保持无边框透明悬浮，其他 GPU 效果锁定时会保留系统原生窗口边框。',
    ],
    stepsEn: [
      'Locking means always-on-top plus click-through: the window stays in front, but mouse clicks pass through to whatever is underneath. This is by design.',
      'Open that window\'s menu from the system tray and choose "Unlock window" to restore control.',
      'The tray menu can also switch the window\'s effect and wallpaper mode without unlocking first.',
      'When unlocked, press L to lock or unlock quickly. Aurora Ring stays a borderless transparent overlay when locked, while other GPU effects keep the native system window border.',
    ],
  },
  {
    id: 107,
    question: '帧率偏低或 GPU 占用过高？',
    questionEn: 'Low frame rate or high GPU usage?',
    steps: [
      '先在「通用 → 高级」打开「调试覆盖层」，查看渲染与提交速率、CPU/GPU 时间、占用率、功耗、温度、显存与渲染尺寸。',
      '降低「通用 → 渲染比例」。它对所有抗锯齿算法生效，是最直接的降负载手段。',
      '降低「刷新率」上限（默认 60）。「无限帧率」会取消应用侧限速，GPU 占用会明显上升。',
      '光迹万象默认使用独立画质（渲染比例 67%）。进一步降低它，或把「每像素采样数」与「最大反弹次数」调回默认值 1 与 8。',
      '关闭「色散」「景深模糊」「泛光」等镜头效果，并确认路径追踪降噪不是「无降噪」。',
      '同屏最大化窗口覆盖壁纸时渲染会自动暂停；确认没有其他程序占满显卡。',
    ],
    stepsEn: [
      'First turn on the Debug overlay under General → Advanced. It reports render and submit rates, CPU/GPU time, utilization, power, temperature, VRAM and render dimensions.',
      'Lower Render scale under General. It applies to every anti-aliasing mode and is the most direct way to cut load.',
      'Lower the Refresh rate limit (60 by default). Unlimited removes the app-side limiter and raises GPU usage noticeably.',
      'Rayscape uses its own quality by default at 67% render scale. Lower it further, or reset Samples per pixel and Maximum bounces to their defaults of 1 and 8.',
      'Turn off lens effects such as Dispersion, Depth of field and Bloom, and make sure the path tracing denoiser is not set to None.',
      'Rendering pauses when a maximized window covers the wallpaper; also confirm no other app is saturating the GPU.',
    ],
  },
  {
    id: 108,
    question: '选了 DLSS / XeSS 但没有生效？',
    questionEn: 'DLSS or XeSS is selected but has no effect?',
    steps: [
      '查看「通用 → 当前 GPU 渲染状态」。它会显示所选算法已生效、已回退到 FXAA，还是当前为 Win2D 效果。',
      '时域重建（XeSS / FSR / DLSS）需要效果提供深度与运动矢量；不支持时会自动回退到 FXAA，并保留已保存的选择。',
      'GPU 画质适用于音域回响、辞曲新境与光迹万象。极光之环是 Win2D 效果，已保存的 GPU 画质设置会在切换到 GPU 效果时生效。',
      '「所选算法不支持当前输入尺寸，暂用 FXAA」表示渲染比例过低，提高渲染比例后会自动重试。',
      'DLSS 模型预设（K 为默认）独立于渲染比例，且可能被显卡驱动覆盖。',
      '在「通用 → 着色器管理」点击「清理并重建」，重新编译内置着色器并让 GPU 效果重新载入。',
    ],
    stepsEn: [
      'Check Current GPU rendering status under General. It reports whether the selected algorithm is active, has fallen back to FXAA, or whether the current effect is a Win2D effect.',
      'Temporal reconstruction (XeSS, FSR, DLSS) requires depth and motion vectors from the effect. Unsupported modes fall back to FXAA while keeping the saved choice.',
      'GPU quality applies to Sonic Topography, Folia and Rayscape. Aurora Ring is a Win2D effect, and saved GPU quality settings take effect when you switch to a GPU effect.',
      '"The selected algorithm does not support the current input size, using FXAA" means the render scale is too low; raise it and it retries automatically.',
      'The DLSS model preset (K by default) is independent of render scale and may be overridden by the graphics driver.',
      'Click "Clear and rebuild" under General → Shader management to recompile the built-in shaders and reload GPU effects.',
    ],
  },
  {
    id: 109,
    question: '商店版要付费吗？试用会到期吗？',
    questionEn: 'Does the Store version cost money? Does the trial expire?',
    steps: [
      'LightRhymes 映律的获取方式即将调整：Microsoft Store 页面将加入付费选项。',
      '免费试用不设期限。试用不是限时活动，可以长期使用，不会到期失效。',
      '试用版与付费版完全一致。功能、画质、HDR 与壁纸能力、更新节奏都相同，不含水印、时长限制、功能裁剪或画质降级。',
      '付费仅表示支持作者，用于支持项目的持续开发和维护，不代表解锁额外内容。',
      '依 AGPL-3.0 自行从源码构建的版本不涉及商店定价。',
    ],
    stepsEn: [
      'How LightRhymes is distributed is changing: the Microsoft Store listing will add a paid option.',
      'The free trial has no time limit. It is not a limited-time promotion and will not expire.',
      'The trial and the paid version are identical. Features, quality, HDR and wallpaper capability, and update cadence are the same — no watermark, time limit, feature cuts or quality downgrade.',
      'Paying only supports the author and the ongoing development and maintenance of the project. It does not unlock extra content.',
      'Versions you build from source under AGPL-3.0 are not affected by Store pricing.',
    ],
    note: '这与 Sincerus 溯音的授权方式不同：溯音在 Microsoft Store 渠道为限时免费试用，试用结束后需一次性购买完整版。',
    noteEn:
      'This differs from Sincerus: the player uses a time-limited free trial on Microsoft Store, and a one-time purchase is required to continue after the trial.',
    links: [{ label: 'Microsoft Store', labelEn: 'Microsoft Store', url: products.lightrhymes.storeUrl }],
  },
  {
    id: 110,
    question: '支持哪些 Windows 版本？',
    questionEn: 'Which Windows versions are supported?',
    steps: [
      '最低要求为 Windows 10 1809（10.0.17763.0）或更高版本，仅支持 x64 架构。',
      '商店版本以 MSIX 分发，由 Microsoft Store 提供更新。',
      '光迹万象另有 DXR 硬件要求；其余三种效果无额外硬件门槛。',
      'HDR 需要显示器在 Windows 中启用 HDR，未启用时自动回退 SDR。',
    ],
    stepsEn: [
      'The minimum is Windows 10 version 1809 (10.0.17763.0) or later, x64 only.',
      'The Store build ships as MSIX and updates through Microsoft Store.',
      'Rayscape additionally requires DXR-capable hardware; the other three effects have no extra hardware requirement.',
      'HDR requires the display to have HDR enabled in Windows; it falls back to SDR otherwise.',
    ],
  },
  {
    id: 111,
    question: '如何从源码构建？',
    questionEn: 'How do I build from source?',
    steps: [
      '需要 .NET 11 SDK（目标框架 net11.0-windows10.0.26100.0）、Visual Studio 2026 及 Windows App SDK / C++ 工作负载，以及 PowerShell 7。',
      '构建原生桥还需要 VS 2026 C++ x64 工具集 v145 与 Windows SDK。',
      'Debug 构建：dotnet build WinExSpectrumTest.csproj -c Debug -r win-x64 -p:Platform=x64 -p:WindowsPackageType=None -p:PublishAot=false',
      'Release NativeAOT 发布会生成可直接运行的自包含版本，入口为 bin/publish/win-x64/Spectrum.exe。完整命令见仓库 README。',
      '仓库中的 External/Upscalers/Restore.ps1 可按固定上游提交校验并补齐 XeSS / FSR / DLSS 的厂商 SDK 文件。',
    ],
    stepsEn: [
      'You need the .NET 11 SDK (target framework net11.0-windows10.0.26100.0), Visual Studio 2026 with the Windows App SDK and C++ workloads, and PowerShell 7.',
      'Building the native bridge additionally requires the VS 2026 C++ x64 toolset v145 and the Windows SDK.',
      'Debug build: dotnet build WinExSpectrumTest.csproj -c Debug -r win-x64 -p:Platform=x64 -p:WindowsPackageType=None -p:PublishAot=false',
      'The Release NativeAOT publish produces a self-contained build that runs from bin/publish/win-x64/Spectrum.exe. See the repository README for the full command.',
      'External/Upscalers/Restore.ps1 in the repo verifies and restores the vendored XeSS / FSR / DLSS SDK files from pinned upstream commits.',
    ],
    links: [
      { label: 'GitHub 仓库', labelEn: 'GitHub repository', url: products.lightrhymes.repoUrl },
    ],
  },
  {
    id: 112,
    question: '如何反馈问题？',
    questionEn: 'How do I report a problem?',
    steps: [
      '复现问题后，在「通用 → 高级 → 诊断日志」点击「打开日志目录」，日志记录了启动、壁纸挂接和异常详情。',
      '提交 Issue 时附上日志文件、显卡型号、驱动版本、所用效果，以及调试覆盖层的截图。',
      '在 GitHub 仓库提交 Issue。',
      '也可以直接发送邮件到 dannypan9709@foxmail.com。',
    ],
    stepsEn: [
      'After reproducing the problem, click "Open log directory" under General → Advanced → Diagnostic logs. The logs record startup, wallpaper attachment and exception details.',
      'Include the log files, GPU model, driver version, the effect in use and a screenshot of the debug overlay when opening an issue.',
      'Open an issue on the GitHub repository.',
      'You can also email dannypan9709@foxmail.com directly.',
    ],
    links: [
      { label: 'GitHub Issues', labelEn: 'GitHub Issues', url: products.lightrhymes.issuesUrl },
    ],
  },
]
