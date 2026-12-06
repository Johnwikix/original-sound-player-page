# Sincerus 溯音官网

原音 HQ 播放器现已更名为 **Sincerus 溯音**。这是播放器及映律（LightRhymes）的中英文产品网站，包含功能介绍、使用指南、常见问题和应用随附的法律文件。

- [产品官网](https://johnwikix.github.io/original-sound-player-page/)
- [播放器项目](https://github.com/Johnwikix/original-sound-hq-player)
- [映律项目](https://github.com/Johnwikix/SpectrumVisualization)

## Sincerus 溯音 1.4.0.0

在同一个曲库里播放本地音乐、WebDAV 和来自 Jellyfin、Navidrome 或飞牛音乐的曲目。Sincerus 支持 WASAPI 独占、ASIO、DSD 位流输出和按设备绑定的 FIR 卷积校正。

本次功能介绍补充媒体服务器收藏、歌单和播放同步，本地 CUE 专辑分轨播放与导出，HDR 播放页、快速音效，以及月度、年度听歌报告和任务栏进度。

可以给同一首歌归组、切换首选版本，或把音乐及匹配的歌词发送到安卓设备和 Walkman。WebDAV 支持音频缓存，已完整缓存的歌曲可离线播放。

## 映律

映律响应系统音频，可显示同步歌词并作为多显示器的动态壁纸。四种可视化效果包括频谱、地形、GPU 歌词舞台和支持 DXR 的光迹万象场景。

使用中遇到问题可提交 [GitHub Issue](https://github.com/Johnwikix/original-sound-hq-player/issues)。

## 本地开发

安装依赖后，运行 `npm run dev` 预览。运行 `npm run build` 做类型检查，并将站点和 SPA 的 `404.html` 入口生成到 `docs/`。
