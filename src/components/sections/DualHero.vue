<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ShaderBackground from './ShaderBackground.vue'
import { heroFragmentSource } from './shaders/hero'
import { products } from '../../data/products'

const { t } = useI18n()
const title = ref<HTMLElement | null>(null)

onMounted(() => {
  // 渐变文字依赖 background-clip: text；对子 span 做 transform 动画会使
  // Chrome 丢弃父级裁剪背景，标题整块不可见。改为对 h1 整体做入场动画。
  title.value?.classList.add('animate-in')
})

const panels = [
  { id: 'sincerus' as const, image: `${import.meta.env.BASE_URL}screenshots/playing-lyrics.jpg` },
  {
    id: 'lightrhymes' as const,
    image: `${import.meta.env.BASE_URL}lightrhymes/rayscape-cruise-night.jpg`,
  },
]
</script>

<template>
  <section class="hero-section">
    <div class="hero-bg" aria-hidden="true">
      <ShaderBackground :fragment-source="heroFragmentSource" />
      <div class="hero-scrim"></div>
    </div>

    <div class="hero-content">
      <div class="hero-eyebrow">
        <span class="eyebrow-dot"></span>
        {{ t('home.hero.eyebrow') }}
      </div>

      <h1 class="hero-title" ref="title">{{ t('home.hero.title') }}</h1>

      <p class="hero-subtitle">{{ t('home.hero.subtitle') }}</p>

      <div class="hero-panels">
        <article v-for="panel in panels" :key="panel.id" class="panel" :data-product="panel.id">
          <router-link :to="products[panel.id].route" class="panel-shot">
            <img
              :src="panel.image"
              alt=""
              width="1920"
              height="1080"
              loading="eager"
              decoding="async"
            />
          </router-link>

          <div class="panel-body">
            <div class="panel-head">
              <img :src="products[panel.id].logo" alt="" width="40" height="40" />
              <div>
                <h2 class="panel-name">{{ t(`brand.${panel.id}`) }}</h2>
                <p class="panel-tag">{{ t(`home.products.${panel.id}.tag`) }}</p>
              </div>
            </div>

            <p class="panel-desc">{{ t(`home.products.${panel.id}.desc`) }}</p>

            <p class="panel-meta">{{ t(`home.products.${panel.id}.meta`) }}</p>

            <div class="panel-actions">
              <router-link :to="products[panel.id].route" class="panel-cta">
                {{ t(`home.products.${panel.id}.cta`) }}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </router-link>
              <a
                :href="products[panel.id].storeUrl"
                rel="nofollow noopener noreferrer"
                target="_blank"
                class="panel-store"
              >
                {{ t('home.products.store') }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <div class="scroll-indicator" aria-hidden="true">
      <span class="scroll-text">{{ t('home.hero.scroll') }}</span>
      <span class="scroll-arrow"></span>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + var(--header-height) + var(--space-7))
    var(--space-6) calc(env(safe-area-inset-bottom, 0px) + var(--space-8));
  overflow: hidden;
}

@supports not (height: 100svh) {
  .hero-section {
    min-height: 100vh;
  }
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 0%, transparent 30%, var(--bg-base) 85%),
    linear-gradient(180deg, transparent 45%, var(--bg-base) 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-5);
  text-align: center;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border-default);
  border-radius: var(--r-full);
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  letter-spacing: 0.06em;
}

.eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

.hero-title {
  font-size: clamp(40px, 7vw, 88px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: var(--text-primary);
  margin: 0;
  text-wrap: balance;
  background: linear-gradient(180deg, #ffffff 20%, #b9c2cc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-title:not(.animate-in) {
  opacity: 0;
  transform: translateY(20px);
}

.hero-title.animate-in {
  animation: title-rise 0.7s var(--ease-out) both;
}

@keyframes title-rise {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-title {
    opacity: 1 !important;
    transform: none !important;
    animation: none !important;
  }
}

.hero-subtitle {
  font-size: clamp(15px, 1.4vw, 19px);
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 720px;
  margin: 0;
  text-wrap: pretty;
}

.hero-panels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  width: 100%;
  margin-top: var(--space-3);
  text-align: left;
}

.panel {
  display: flex;
  flex-direction: column;
  border-radius: var(--r-lg);
  border: 1px solid var(--border-default);
  background: var(--bg-glass);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  overflow: hidden;
  transition:
    border-color var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}

@media (hover: hover) {
  .panel:hover {
    border-color: var(--brand-border);
    transform: translateY(-4px);
  }
}

.panel-shot {
  display: block;
  aspect-ratio: 16 / 9;
  background: var(--bg-sunken);
  overflow: hidden;
}

.panel-shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.panel-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-5);
  flex: 1;
}

.panel-head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.panel-head img {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  flex-shrink: 0;
}

.panel-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.3;
}

.panel-tag {
  font-size: 12px;
  color: var(--brand-bright);
  margin: 2px 0 0;
  letter-spacing: 0.02em;
}

.panel-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0;
  flex: 1;
}

.panel-meta {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  margin: 0;
}

.panel-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.panel-cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--r-full);
  background: var(--brand);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.panel-cta:hover,
.panel-cta:focus-visible {
  background: var(--brand-bright);
  transform: translateY(-1px);
}

.panel-cta:focus-visible {
  outline-color: #ffffff;
}

.panel-store {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 var(--space-3);
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
}

.panel-store:hover,
.panel-store:focus-visible {
  color: var(--text-primary);
}

.scroll-indicator {
  position: absolute;
  bottom: calc(env(safe-area-inset-bottom, 0px) + var(--space-5));
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  z-index: 1;
}

.scroll-text {
  font-size: 11px;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

.scroll-arrow {
  width: 1px;
  height: 28px;
  background: linear-gradient(180deg, var(--text-faint), transparent);
  position: relative;
  overflow: hidden;
}

.scroll-arrow::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: var(--text-primary);
  animation: scroll-line 2s ease-in-out infinite;
}

@keyframes scroll-line {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(200%);
  }
}

@media (max-width: 900px) {
  .hero-panels {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding-left: var(--space-4);
    padding-right: var(--space-4);
  }

  .panel-body {
    padding: var(--space-4);
  }

  .panel-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .panel-cta {
    justify-content: center;
  }

  .panel-store {
    justify-content: center;
  }

  .scroll-indicator {
    display: none;
  }
}
</style>
