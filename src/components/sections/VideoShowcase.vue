<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useReveal } from '../../composables/useReveal'

const { t } = useI18n()
const { elementRef, isVisible } = useReveal()

// 官方嵌入参数：默认 1080P、去弹幕、可关闭自动播放
// bvid 即 BV 号；high_quality=1 走 B 站的高清源
const BVID = 'BV13ehE6DErQ'
const videoSrc = `https://player.bilibili.com/player.html?bvid=${BVID}&autoplay=0&muted=0&danmaku=0&high_quality=1&p=1`
const bilibiliUrl = `https://www.bilibili.com/video/${BVID}`
</script>

<template>
  <section class="video-section">
    <div ref="elementRef" class="video-container reveal-base" :class="{ revealed: isVisible }">
      <div class="section-header" data-reveal-child :style="{ '--i': 0 }">
        <div class="section-eyebrow">{{ t('home.video.eyebrow') }}</div>
        <h2 class="section-title">{{ t('home.video.title') }}</h2>
        <p class="section-subtitle">{{ t('home.video.subtitle') }}</p>
      </div>

      <div class="video-frame" data-reveal-child :style="{ '--i': 1 }">
        <div class="video-frame-glow" aria-hidden="true"></div>
        <iframe
          :src="videoSrc"
          class="video-iframe"
          :title="t('home.video.iframe_title')"
          scrolling="no"
          frameborder="0"
          allow="autoplay; encrypted-media; fullscreen"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>

      <div class="video-meta" data-reveal-child :style="{ '--i': 2 }">
        <a class="video-source" :href="bilibiliUrl" target="_blank" rel="noopener noreferrer">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          {{ t('home.video.cta_bilibili') }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.video-section {
  padding: var(--space-9) var(--space-6);
  position: relative;
}

.video-container {
  max-width: var(--container-max);
  margin: 0 auto;
}

.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto var(--space-7);
}

.section-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: var(--space-3);
}

.section-title {
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
  text-wrap: balance;
  word-break: break-word;
}

.section-subtitle {
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0;
}

/* 视频外框：呼应 ProductShowcase 的"窗口"质感 */
.video-frame {
  position: relative;
  max-width: 1080px;
  margin: 0 auto;
  border-radius: var(--r-lg);
  overflow: hidden;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  box-shadow:
    0 0 80px rgba(131, 54, 230, 0.12),
    0 30px 80px rgba(0, 0, 0, 0.5);
  aspect-ratio: 16 / 9;
  transition: transform var(--duration-base) var(--ease-out);
}

@media (hover: hover) {
  .video-frame:hover {
    transform: translateY(-4px);
  }
}

/* 紫色光晕与截图一致 */
.video-frame-glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(131, 54, 230, 0.06), transparent 50%);
  pointer-events: none;
  z-index: 1;
}

.video-iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

/* 视频下方信息条：与 Showcase 的徽章呼气 */
.video-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
  font-size: 13px;
  color: var(--text-muted);
}

.video-source {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--r-full);
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.video-source svg {
  color: var(--accent);
}

.video-source:hover,
.video-source:focus-visible {
  color: var(--accent);
  border-color: rgba(131, 54, 230, 0.4);
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .video-section {
    padding: var(--space-8) var(--space-4);
  }
}

@media (max-width: 480px) {
  .video-meta {
    flex-direction: column;
    align-items: stretch;
  }
  .video-source {
    justify-content: center;
  }
}
</style>
