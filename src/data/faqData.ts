export type FaqItem = {
  id: number
  question: string
  questionEn: string
  steps: string[]
  stepsEn: string[]
  links?: { label: string; labelEn: string; url: string }[]
  note?: string
  noteEn?: string
}

export const faqData: FaqItem[] = [
  {
    id: 1,
    question: '无法从微软商店下载程序？',
    questionEn: "Can't download the app from Microsoft Store?",
    steps: [
      '方式一：从 GitHub Releases 下载测试版本安装包（免费提供，仅供测试与评估使用）。压缩包内包含自签名的 .msix 安装包、.cer 证书文件与安装脚本，需先信任证书才能安装。',
      '脚本安装（推荐）：解压压缩包，在解压目录中打开 PowerShell，执行 powershell -ExecutionPolicy Bypass -File .\\Install.ps1。脚本会自动将证书安装到受信任存储并部署应用，按提示确认管理员权限（UAC）即可；升级新版本时可追加 -Force 参数。',
      '手动信任证书安装：双击压缩包内的 .cer 文件 → 「安装证书」→ 存储位置选择「本地计算机」→ 勾选「将所有的证书都放入下列存储」→ 选择「受信任人」，完成后再双击 .msix 安装包完成安装。',
      '方式二：从 rg-adguard.net 下载离线 msix。访问商店链接生成工具，粘贴 Microsoft Store 中本应用的链接（https://apps.microsoft.com/detail/9NFW1RPPT999），选择对应的架构（x64）和通道（RP），生成离线 .msix 安装包链接并下载安装。',
      '方式三：直接从源码构建。克隆本应用的 GitHub 源码仓库，按照仓库中的说明自行编译（源码依据 AGPL-3.0 许可开放）。',
    ],
    stepsEn: [
      'Option 1: Download the test build package from GitHub Releases (free of charge, for testing and evaluation only). The zip contains a self-signed .msix package, a .cer certificate file, and install scripts; the certificate must be trusted before installation.',
      'Script install (recommended): extract the zip, open PowerShell in the extracted folder, and run "powershell -ExecutionPolicy Bypass -File .\\Install.ps1". The script installs the certificate into the trusted store and deploys the app automatically; just confirm the UAC prompt. Append -Force when upgrading to a newer version.',
      'Manual certificate trust: double-click the .cer file in the zip → "Install Certificate" → store location "Local Machine" → check "Place all certificates in the following store" → select "Trusted People". Then double-click the .msix package to install it.',
      "Option 2: Download the offline .msix from rg-adguard.net. Visit the store link generator, paste the application's Store link (https://apps.microsoft.com/detail/9NFW1RPPT999), select the architecture (x64) and channel (RP), then generate the offline .msix package link and install it.",
      'Option 3: Build directly from source. Clone the GitHub source repository and compile it yourself following the instructions in the repo (source code is licensed under AGPL-3.0).',
    ],
    links: [
      {
        label: 'GitHub Releases',
        labelEn: 'GitHub Releases',
        url: 'https://github.com/Johnwikix/original-sound-hq-player/releases',
      },
      { label: 'rg-adguard.net', labelEn: 'rg-adguard.net', url: 'https://store.rg-adguard.net' },
      {
        label: '源码仓库',
        labelEn: 'Source Repository',
        url: 'https://github.com/Johnwikix/original-sound-hq-player',
      },
    ],
  },
  {
    id: 2,
    question: '应用无法启动？',
    questionEn: "App won't launch?",
    steps: [
      '请检查您的系统是否满足最低要求：Windows 10 版本 2004 或更高。',
      '如果满足最低要求，请从 Microsoft Learn 下载 C++ Runtime (Desktop Bridge) 与最新 Windows App SDK 的 x64 依赖，使用管理员权限安装。',
      '如果问题仍然存在，请打开日志目录查看崩溃日志（设置 → 关于 → 日志路径）。',
      '日志路径：%USERPROFILE%\\Documents\\OriginalSoundPlayer\\Logs，按 Win + R 输入该路径可直接打开。',
    ],
    stepsEn: [
      'Check if your system meets the minimum requirements: Windows 10, version 2004 or later.',
      'If you meet the requirements, download the x64 dependencies of C++ Runtime (Desktop Bridge) and the latest Windows App SDK from Microsoft Learn, then install them with administrator privileges.',
      'If the problem persists, open the log directory (Settings → About → Log Path) to check the crash log.',
      'Log path: %USERPROFILE%\\Documents\\OriginalSoundPlayer\\Logs (press Win + R and enter the path to open it directly).',
    ],
    links: [
      {
        label: 'C++ Runtime (Desktop Bridge)',
        labelEn: 'C++ Runtime (Desktop Bridge)',
        url: 'https://learn.microsoft.com/en-us/troubleshoot/developer/visualstudio/cpp/libraries/c-runtime-packages-desktop-bridge',
      },
      {
        label: 'Windows App SDK 下载',
        labelEn: 'Windows App SDK Downloads',
        url: 'https://learn.microsoft.com/zh-cn/windows/apps/windows-app-sdk/downloads',
      },
    ],
  },
  {
    id: 3,
    question: 'Win10 系统缺少字体图标？',
    questionEn: 'Missing font icons on Windows 10?',
    steps: [
      'Segoe Fluent Icons 与 Segoe MDL2 Assets 是 Windows 系统字体，Win10 早期版本可能未预装。',
      '请从以下官方地址下载并安装这两个字体包。',
      '安装完成后重启应用即可正常显示图标。',
    ],
    stepsEn: [
      'Segoe Fluent Icons and Segoe MDL2 Assets are Windows system fonts. They may not be pre-installed on earlier versions of Windows 10.',
      'Download and install the two font packages from the official links below.',
      'Restart the application after installation to display icons properly.',
    ],
    links: [
      {
        label: 'Segoe Fluent Icons',
        labelEn: 'Segoe Fluent Icons',
        url: 'https://aka.ms/SegoeFluentIcons',
      },
      { label: 'Segoe MDL2 Assets', labelEn: 'Segoe MDL2 Assets', url: 'https://aka.ms/segoemdl2' },
    ],
  },
  {
    id: 4,
    question: '亚克力效果没有生效？',
    questionEn: "Acrylic effects aren't working?",
    steps: [
      '请检查 Windows 系统设置 → 辅助功能 → 视觉效果 → 透明效果是否已开启。',
      '如果安装了第三方系统美化软件（如 StartAllBack、Rainmeter、TranslucentTB 等），可能会与系统的透明效果产生冲突，请尝试关闭或卸载。',
      '如果仍然无效，请尝试在设置 → 外观 → 背景材质中切换为「云母 Mica」或「亚克力 Acrylic」。',
    ],
    stepsEn: [
      'Check Windows Settings → Accessibility → Visual effects → Transparency effects to ensure it is enabled.',
      'If you have third-party system beautification software installed (such as StartAllBack, Rainmeter, TranslucentTB, etc.), it may conflict with the system transparency effects. Try disabling or uninstalling them.',
      'If the issue persists, try switching the backdrop to "Mica" or "Acrylic" in Settings → Appearance → Backdrop Type.',
    ],
  },
  {
    id: 5,
    question: '添加完文件夹后不显示音乐？',
    questionEn: "Music isn't showing up after I add a folder?",
    steps: [
      '请确认您在文件夹选择对话框中真的点击了「选择文件夹」按钮，而不是仅仅打开浏览。',
      '您也可以直接将文件夹拖拽到主页面的「添加文件夹」区域。',
      '在「设置 → 高级」中开启「文件夹监听」，可让应用自动同步文件夹内的变化，无需手动重新扫描。',
      '支持的音频格式包括：FLAC、WAV、MP3、DSF、APE、M4A、WMV、AIFF、OGA 等。',
    ],
    stepsEn: [
      'Make sure you actually clicked the "Select Folder" button in the folder picker dialog, not just browsing into it.',
      'You can also drag and drop a folder directly onto the "Add Folder" area on the main page.',
      'Enable "Folder Watch" in Settings → Advanced to let the app automatically sync changes in the folder without manual rescan.',
      'Supported audio formats include: FLAC, WAV, MP3, DSF, APE, M4A, WMV, AIFF, OGA, and more.',
    ],
  },
  {
    id: 6,
    question: '应用运行时出现怪异行为？',
    questionEn: 'App behaving strangely?',
    steps: [
      '关闭应用进程（在任务管理器中结束 OriginalSound HIFI Player.exe）。',
      '按 Win + R 打开「运行」，输入 %USERPROFILE%\\Documents\\OriginalSoundPlayer\\Settings 后回车，打开设置所在目录。',
      '删除（或重命名备份）Settings.json 文件。',
      '重新启动应用。首次启动会使用默认设置，所有自定义项将被重置。',
    ],
    stepsEn: [
      'Close the application (end OriginalSound HIFI Player.exe in Task Manager).',
      'Press Win + R, enter %USERPROFILE%\\Documents\\OriginalSoundPlayer\\Settings and press Enter to open the settings directory.',
      'Delete (or rename as backup) the Settings.json file.',
      'Restart the application. The app will start with default settings; all custom preferences will be reset.',
      'If the issue persists, send the log to dannypan9709@foxmail.com.',
    ],
  },
  {
    id: 7,
    question: '歌词和翻译显示异常？',
    questionEn: 'Lyrics and translation display incorrectly?',
    steps: [
      '在播放页面右键点击歌曲封面，进入「音乐属性」窗口。',
      '在底部歌词编辑区域，将原始歌词填写在 Lrc 标签页的文本框中。',
      '将翻译歌词（与原始 LRC 使用相同的时间戳）填写在「Lrc 翻译」标签页的文本框中。',
      '点击右侧的 💾 保存按钮。',
      '如果使用本地 .lrc 文件，翻译文件应命名为 {原文件名}_Translated.lrc，放在同一目录下。',
      '应用会自动按时间戳匹配原始歌词和翻译，分别显示在主歌词（上方较大）和翻译（下方较小）位置。',
    ],
    stepsEn: [
      'Right-click the album art on the playing page, then select "Music Properties".',
      'In the lyrics editing section at the bottom, enter the original lyrics in the Lrc tab.',
      'Enter the translated lyrics (using the same timestamps as the original) in the "Lrc Translation" tab.',
      'Click the 💾 save button on the right.',
      'If using local .lrc files, name the translation file {original_filename}_Translated.lrc and place it in the same directory.',
      'The app automatically matches original and translated lines by timestamp and displays them in two lines (original above, translation below in smaller text).',
    ],
    note: '歌词的「翻译文本」需要单独填写在「Lrc 翻译」标签页中，与原始 Lrc 使用相同的时间戳即可自动匹配。',
    noteEn:
      'The translation text must be entered separately in the "Lrc Translation" tab. Use the same timestamps as the original Lrc for automatic matching.',
  },
  {
    id: 8,
    question: '如何把音乐传到安卓手机或 Walkman？',
    questionEn: 'How do I transfer music to an Android phone or a Walkman?',
    steps: [
      '连接设备后，在曲库页顶部的设备下拉框中选择目标设备；可移动磁盘与无盘符的安卓手机（MTP 内部存储与 SD 卡）都会列出。',
      '选中歌曲后右键选择「发送至USB设备」→ 选择设备 → 选择发送方式：原始格式直传，或转码为 WAV、FLAC、ALAC、MP3、AAC、OGG、OPUS（有损格式可选码率）。',
      '原文、翻译与音译三类歌词会随音频一起写入；转码失败时自动回退原始格式。',
      '发送前会预检目标路径，与其他来源的同名文件冲突时会跳过并提示，不会覆盖已有内容。',
      '发送完成后，曲库中对应歌曲会带上设备存在标记；再次扫描设备还能导入设备中已有的音乐。',
    ],
    stepsEn: [
      'Connect the device, then pick it in the device drop-down at the top of the library page. Removable disks and drive-less Android phones (MTP internal storage and SD cards) are both listed.',
      'Select tracks, right-click and choose "Send to USB Device" → pick the device → choose how to send: the original format, or a transcode to WAV, FLAC, ALAC, MP3, AAC, OGG or OPUS (with a bitrate choice for lossy formats).',
      'Original, translation and pronunciation lyrics are written next to the audio; transcoding failures fall back to the original format.',
      'Target paths are checked before writing. Files that would conflict with same-named content from another source are skipped with a notice instead of being overwritten.',
      'After the transfer, the affected songs are marked as present on the device. Scanning the device again also imports the music it already holds.',
    ],
    note: '手机需保持解锁并已授权 USB 文件传输，部分机型还需要在「开发者选项」中开启 USB 调试。',
    noteEn:
      'The phone must stay unlocked with USB file transfer authorized; some models also require USB debugging to be enabled in the developer options.',
  },
  {
    id: 9,
    question: '如何接入 WebDAV 音乐源？',
    questionEn: 'How do I add a WebDAV music source?',
    steps: [
      '在「添加文件夹」页的来源菜单中选择 WebDAV，填写服务器地址、账号与密码（匿名访问可留空账号），点击「保存并扫描」。',
      '连接成功后会在目录浏览器中选择存放音乐的目录；播放器会增量扫描该目录，自动读取标题、艺术家、专辑与内嵌封面，并匹配同名 .lrc 歌词。',
      '远程曲目使用 HTTP Range 流式播放，断流恢复后从上次进度继续；可开启音频缓存并设置容量上限，完整缓存的歌曲离线也能播放。',
      'HTTPS 自签名证书需要确认指纹后才能连接；来源离线时会实时标记并弱化显示，需要联网的操作自动置灰。',
      '来源列表可随时新增、修改或删除，并可按来源筛选浏览（全部／本地／单个 WebDAV 来源）。',
    ],
    stepsEn: [
      'In the "Add Folder" page, choose WebDAV from the source menu, fill in the server address, account and password (leave the account empty for anonymous access), then click "Save and Scan".',
      'Once connected, pick the folder that holds your music in the directory browser. The player scans it incrementally, reads title, artist, album and embedded cover art automatically, and matches same-named .lrc lyrics.',
      'Remote tracks stream over HTTP Range and resume from the last position after a drop. An optional audio cache with a size limit keeps fully cached tracks playable offline.',
      'HTTPS self-signed certificates require fingerprint confirmation before connecting. Offline sources are marked live and dimmed, and online-only actions are disabled automatically.',
      'Sources can be added, edited, or removed at any time, and browsing can be filtered by source (all / local / a single WebDAV source).',
    ],
    note: '远程目录为只读，HTTP 连接不加密，请优先使用 HTTPS。',
    noteEn: 'Remote folders are read-only and plain HTTP is not encrypted — prefer HTTPS.',
  },
  {
    id: 10,
    question: '同一首歌有多个文件时怎么办？',
    questionEn: 'What happens when the same song has several files?',
    steps: [
      '标题、专辑与艺术家署名一致的重复文件会自动归组为同一首歌的多个版本，曲库中只显示一条，音频文件不会被删除或改写。',
      '在歌曲详情的「版本」页可以查看组内全部版本、设为首选、关联已有版本或拆出为独立歌曲，并可撤销上一次分组操作。',
      '文件丢失的版本会置灰并可移除，不影响同一首歌的收藏、歌单位置与共享歌词。',
      '普通播放优先使用可用的本地文件，其次是完整缓存与在线版本，同类版本优先选择更高音质；也可以在详情中直接播放指定版本。',
    ],
    stepsEn: [
      'Duplicate files with matching title, album and artist credits are grouped automatically as multiple versions of one song. The library shows a single entry, and audio files are never deleted or rewritten.',
      'The "Versions" page in song details lists every version in the group and lets you set a preferred one, link existing versions, or split a version into a standalone song — the last grouping action can be undone.',
      'Versions whose files are missing are greyed out and can be removed without affecting the song\'s favorites, playlist entries, or shared lyrics.',
      'Normal playback prefers an available local file, then a fully cached or online copy, and picks the higher-quality source among equivalents. A specific version can also be played directly from the details view.',
    ],
  },
  {
    id: 11,
    question: '试用与完整版有什么区别？',
    questionEn: 'What is the difference between the trial and the full version?',
    steps: [
      '自 v1.2.3.0 起，Microsoft Store 渠道转为收费模式：安装即开始免费试用，试用期内全部功能开放（试用时长以商店页面为准）。',
      '试用到期后的表现因渠道而异：Microsoft Store 版本受商店试用政策限制将无法启动；GitHub Release 版本（含自行构建的版本）不受此限制，仍可正常播放本地音乐。',
      '基础播放、十段均衡器与其余 DSP 音效（响度归一化、统一前级增益、声道与耳机效果等）保持免费。',
      '完整版解锁：卷积校正、DSD 位流输出（DoP 与 Native）、5.1 多声道 PCM 输出、Atmos（E-AC-3/JOC）HDMI 位流直通。',
      '非 Microsoft Store 渠道的版本无法通过商店确认许可，同样按未授权处理；需要完整版请通过 Microsoft Store 获取。',
      '受限期间原有设置不会被修改或清除，购买完成后原设置自动恢复生效。',
    ],
    stepsEn: [
      'Starting with v1.2.3.0 the Microsoft Store channel is paid: installing starts a free trial with every feature available (trial length as shown on the Store listing).',
      'What happens after the trial ends depends on the channel: the Microsoft Store build is blocked from launching by the Store trial policy, while the GitHub Release build (and self-built versions) keeps playing your local music.',
      'Core playback, the 10-band equalizer, and the remaining DSP effects (loudness normalization, unified preamp, channel and headphone effects) stay free.',
      'The full version unlocks: convolution correction, DSD bitstream output (DoP and Native), 5.1 multichannel PCM output, and Atmos (E-AC-3/JOC) HDMI bitstream passthrough.',
      'Builds obtained outside the Microsoft Store cannot verify a Store license and are treated as unlicensed in the same way; use the Microsoft Store version to access the full-version features.',
      'While restricted, your existing settings are never modified or erased — they take effect again automatically once the purchase completes.',
    ],
  },
  {
    id: 12,
    question: '如何联系开发者？',
    questionEn: 'How to contact the developer?',
    steps: ['可通过邮箱 dannypan9709@foxmail.com 反馈问题或建议。'],
    stepsEn: ['Send feedback or suggestions to dannypan9709@foxmail.com.'],
  },
  {
    id: 13,
    question: '有交流讨论群吗？',
    questionEn: 'QQ discussion groups (Chinese users)',
    steps: ['欢迎加入 QQ 群 1：1009034363', '若群 1 已满，请加 QQ 群 2：1033738779'],
    stepsEn: [],
  },
]
