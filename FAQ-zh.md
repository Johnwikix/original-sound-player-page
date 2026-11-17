# FAQ

## 1. 无法从微软商店下载程序？

1. 从 GitHub Releases 下载测试版本安装包（免费提供，仅供测试与评估使用）：https://github.com/Johnwikix/original-sound-hq-player/releases
   - 压缩包内为自签名 msix，可使用附带脚本安装：解压后在目录内执行 `powershell -ExecutionPolicy Bypass -File .\Install.ps1`（自动安装证书并部署应用，按提示确认 UAC；升级加 `-Force`）。
   - 或手动信任证书：双击 `.cer` → 安装证书 → 存储位置「本地计算机」→ 勾选「将所有的证书都放入下列存储」→ 选择「受信任人」，再双击 `.msix` 完成安装。
2. 或访问 https://store.rg-adguard.net 输入应用的商店链接（https://apps.microsoft.com/detail/9NFW1RPPT999）下载离线的 msix 安装包。
3. 或直接从源码构建：克隆 https://github.com/Johnwikix/original-sound-hq-player 并按仓库说明自行编译（源码依据 AGPL-3.0 许可开放）。

---

## 2. 应用无法启动？

1. 请检查您的系统是否满足最低要求：Windows 10 版本 2004 或更高。
2. 如果满足最低要求，请尝试从 [C++ Runtime packages for Desktop Bridge](https://learn.microsoft.com/en-us/troubleshoot/developer/visualstudio/cpp/libraries/c-runtime-packages-desktop-bridge) 和 [最新 Windows 应用 SDK 下载](https://learn.microsoft.com/zh-cn/windows/apps/windows-app-sdk/downloads) 下载您的 x64 架构对应的依赖，并使用管理员权限安装。
3. 如果问题仍然存在，可按 `Win + R` 打开「运行」并输入 `%USERPROFILE%\Documents\OriginalSoundPlayer\Logs` 进入日志目录查看崩溃日志。

---

## 3. Win10 系统缺少字体图标？

1. 请从 https://aka.ms/SegoeFluentIcons 和 https://aka.ms/segoemdl2 下载图标和字体。

---

## 4. 亚克力效果没有生效？

1. 请检查系统设置 → 辅助功能 → 视觉效果 → 透明效果是否开启。
2. 如果安装了自定义系统美化可能会有冲突，请卸载美化。

---

## 5. 添加完文件夹后不显示音乐？

1. 请确认您是否真的点击了选择文件夹。![QA5](pic/QA5.png)
2. 您也可以拖动文件夹到此页面。

---

## 6. 如何把音乐传到安卓手机或 Walkman？

1. 连接设备后，在曲库页顶部的设备下拉框中选择目标设备；可移动磁盘与无盘符的安卓手机（MTP 内部存储与 SD 卡）都会列出。
2. 选中歌曲后右键选择「发送至USB设备」→ 选择设备 → 选择发送方式：原始格式直传，或转码为 WAV、FLAC、ALAC、MP3、AAC、OGG、OPUS（有损格式可选码率）。
3. 原文、翻译与音译三类歌词会随音频一起写入；转码失败时自动回退原始格式。
4. 发送前会预检目标路径，与其他来源的同名文件冲突时会跳过并提示，不会覆盖已有内容。
5. 发送完成后，曲库中对应歌曲会带上设备存在标记；再次扫描设备还能导入设备中已有的音乐。

> 手机需保持解锁并已授权 USB 文件传输，部分机型还需要在「开发者选项」中开启 USB 调试。

---

## 7. 如何接入 WebDAV 音乐源？

1. 在「添加文件夹」页的来源菜单中选择 WebDAV，填写服务器地址、账号与密码（匿名访问可留空账号），点击「保存并扫描」。
2. 连接成功后会在目录浏览器中选择存放音乐的目录；播放器会增量扫描该目录，自动读取标题、艺术家、专辑与内嵌封面，并匹配同名 `.lrc` 歌词。
3. 远程曲目使用 HTTP Range 流式播放，断流恢复后从上次进度继续；可开启音频缓存并设置容量上限，完整缓存的歌曲离线也能播放。
4. HTTPS 自签名证书需要确认指纹后才能连接；来源离线时会实时标记并弱化显示，需要联网的操作自动置灰。

> 远程目录为只读，HTTP 连接不加密，请优先使用 HTTPS。

---

## 8. 同一首歌有多个文件时怎么办？

1. 标题、专辑与艺术家署名一致的重复文件会自动归组为同一首歌的多个版本，曲库中只显示一条，音频文件不会被删除或改写。
2. 在歌曲详情的「版本」页可以查看组内全部版本、设为首选、关联已有版本或拆出为独立歌曲，并可撤销上一次分组操作。
3. 文件丢失的版本会置灰并可移除，不影响同一首歌的收藏、歌单位置与共享歌词。
4. 普通播放优先使用可用的本地文件，其次是完整缓存与在线版本，同类版本优先选择更高音质；也可以在详情中直接播放指定版本。

---

## 9. 试用与完整版有什么区别？

1. 自 v1.2.3.0 起，Microsoft Store 渠道转为收费模式：安装即开始免费试用，试用期内全部功能开放（试用时长以商店页面为准）。
2. 试用到期后的表现因渠道而异：Microsoft Store 版本受商店试用政策限制将无法启动；GitHub Release 版本（含自行构建的版本）不受此限制，仍可正常播放本地音乐。
3. 基础播放、十段均衡器与其余 DSP 音效（响度归一化、统一前级增益、声道与耳机效果等）保持免费。
4. 完整版解锁：卷积校正、DSD 位流输出（DoP 与 Native）、5.1 多声道 PCM 输出、Atmos（E-AC-3/JOC）HDMI 位流直通。
5. 非 Microsoft Store 渠道的版本无法通过商店确认许可，同样按未授权处理；需要完整版请通过 Microsoft Store 获取。

---

## 10. 如何联系开发者？

- 邮箱：dannypan9709@foxmail.com
- QQ 群：一群 `1009034363`，二群 `1033738779`
