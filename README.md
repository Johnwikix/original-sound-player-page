# Sincerus 溯音 & LightRhymes 映律 官方站点

[Sincerus 溯音](https://github.com/Johnwikix/Sincerus) 与 [LightRhymes 映律](https://github.com/Johnwikix/LightRhymes) 的中英文产品官网，包含产品介绍、使用指南、常见问题与应用随附的法律文件。

- [产品官网](https://johnwikix.github.io/sincerus-lightrhymes/)
- [Sincerus 溯音](https://github.com/Johnwikix/Sincerus)
- [LightRhymes 映律](https://github.com/Johnwikix/LightRhymes)

## 两款产品

**Sincerus 溯音** 是 Windows 上的高保真音乐播放器。在同一个曲库里播放本地音乐、WebDAV 以及来自 Jellyfin、Navidrome 或飞牛音乐的曲目，支持 WASAPI 独占、ASIO、DSD 位流输出和按设备绑定的 FIR 卷积校正。

**LightRhymes 映律** 把 DXR 实时路径追踪、同步歌词与实时音频响应融进同一场景的 Windows 动态壁纸应用。四种可视化效果为极光之环、音域回响、辞曲新境和光迹万象，可作为桌面小组件或动态壁纸运行。

两者可以协同使用：Sincerus 负责播放，LightRhymes 只读获取其歌词设置并把声音渲染到屏幕。LightRhymes 也可以单独运行，不依赖 Sincerus。

## 站点结构

| 路径 | 内容 |
| --- | --- |
| `/` | 双产品首页、协同流程、产品聚焦区 |
| `/sincerus` | Sincerus 产品页：功能、统计、定价 |
| `/lightrhymes` | LightRhymes 产品页：四种效果、光迹万象、辞曲新境、底层能力、多窗口与壁纸、定价 |
| `/guide/sincerus` `/guide/lightrhymes` | 使用指南，按产品切换 |
| `/faq/sincerus` `/faq/lightrhymes` | 常见问题，按产品切换 |
| `/terms` `/privacy` `/disclaimer` | 使用条款、隐私政策与免责声明 |

## 本地开发

```bash
npm install
npm run dev        # 本地预览
npm run build      # 类型检查 + 构建到 docs/，并复制 404.html 作为 SPA 入口
```

技术栈：Vue 3 + Vite 7 + TypeScript + vue-router + vue-i18n。

## 修改指引

- 仓库、商店与社交链接集中在 `src/data/products.ts`，地址变动只改这一处。
- 界面文案在 `src/locales/zh.json` 与 `src/locales/en.json`，键名保持一一对应。
- 指南与 FAQ 内容分别在 `src/data/settingsDocs.ts`、`src/data/lightrhymesDocs.ts`、`src/data/faqData.ts`、`src/data/lightrhymesFaq.ts`。
- 部署子路径在 `vite.config.ts` 的 `base`，仓库改名后需同步修改。

## 部署

站点通过 GitHub Pages 从 `docs/` 目录发布。仓库改名为 `sincerus-lightrhymes` 后，线上地址为 `https://johnwikix.github.io/sincerus-lightrhymes/`。
