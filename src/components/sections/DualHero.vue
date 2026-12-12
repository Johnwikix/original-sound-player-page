<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ShaderBackground from './ShaderBackground.vue'
import { heroFragmentSource } from './shaders/hero'
import { products } from '../../data/products'

const { t, locale } = useI18n()
const panels = computed(() => [
  {
    id: 'sincerus' as const,
    image: `${import.meta.env.BASE_URL}screenshots/${locale.value === 'en' ? 'en/' : ''}playing-lyrics.jpg`,
    alt: t('sincerus.showcase_alt'),
  },
  {
    id: 'lightrhymes' as const,
    image: `${import.meta.env.BASE_URL}lightrhymes/rayscape-cruise-night.jpg`,
    alt: t('lightrhymes.hero_alt'),
  },
])
</script>

<template>
  <section class="hero-section">
    <div class="hero-bg" aria-hidden="true">
      <ShaderBackground :fragment-source="heroFragmentSource" />
      <div class="hero-scrim"></div>
    </div>

    <div class="hero-content">
      <div class="hero-eyebrow">
        {{ t('home.hero.eyebrow') }}
      </div>

      <h1 class="hero-title">{{ t('home.hero.title') }}</h1>

      <p class="hero-subtitle">{{ t('home.hero.subtitle') }}</p>

      <div class="hero-panels">
        <article v-for="panel in panels" :key="panel.id" class="panel" :data-product="panel.id">
          <router-link :to="products[panel.id].route" class="panel-shot">
            <img
              :src="panel.image"
              :alt="panel.alt"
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
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M0 0h7.5v7.5H0zM8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zm8.5 0H16V16H8.5z" />
                </svg>
                {{ t('home.products.store') }}
              </a>
            </div>
          </div>
        </article>
      </div>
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
  padding: calc(env(safe-area-inset-top, 0px) + var(--header-height) + clamp(28px, 4svh, 56px))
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
  /* 让波纹落在标题和截图之间，不随移动端叠放的卡片一起下移。 */
  inset: 0 0 auto;
  height: clamp(390px, 53svh, 660px);
  z-index: 0;
  pointer-events: none;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at center, rgb(5 5 7 / 62%) 12%, transparent 68%),
    linear-gradient(180deg, transparent 64%, var(--bg-base) 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: calc(var(--container-max) - 2 * var(--space-6));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  text-align: center;
}

.hero-eyebrow {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.045em;
}

.hero-title {
  font-size: clamp(32px, 5.2vw, 68px);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--text-primary);
  margin: 0;
  text-wrap: balance;
  background: linear-gradient(180deg, #ffffff 20%, #b9c2cc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: title-rise 0.55s var(--ease-out) both;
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
  font-size: clamp(15px, 1.25vw, 17px);
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 46em;
  margin: 0;
  text-shadow: 0 1px 4px var(--bg-base);
  text-wrap: balance;
}

.hero-panels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  width: 100%;
  margin-top: var(--space-4);
  text-align: left;
}

.panel {
  display: flex;
  flex-direction: column;
  border-radius: 20px;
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
    transform: translateY(-2px);
  }
}

.panel-shot {
  display: block;
  aspect-ratio: 16 / 9;
  background: var(--bg-sunken);
  overflow: hidden;
}

.panel-shot:focus-visible {
  outline-offset: -3px;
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
  gap: 10px;
  padding: clamp(18px, 1.7vw, 24px);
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
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.3;
}

.panel-tag {
  font-size: 13px;
  color: var(--brand-bright);
  margin: 2px 0 0;
  letter-spacing: 0.02em;
}

.panel-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0;
  text-wrap: balance;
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
  padding: 0 20px;
  border-radius: var(--r-full);
  background: var(--brand);
  color: var(--on-brand);
  font-size: 14px;
  font-weight: 600;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.panel-cta:hover,
.panel-cta:focus-visible {
  background: var(--brand-hover);
  transform: translateY(-1px);
}

.panel-cta:focus-visible {
  outline-color: #ffffff;
}

.panel-store {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
}

.panel-store:hover,
.panel-store:focus-visible {
  color: var(--text-primary);
}

@media (min-width: 901px) and (max-height: 800px) {
  .hero-section {
    padding-top: calc(env(safe-area-inset-top, 0px) + var(--header-height) + 18px);
    padding-bottom: var(--space-6);
  }
  .hero-content {
    gap: var(--space-3);
    max-width: clamp(910px, 130svh, 1040px);
  }
  .hero-title {
    font-size: clamp(44px, 6.8svh, 54px);
  }
  .hero-panels {
    margin-top: var(--space-2);
  }
  .panel-body {
    padding: 16px 20px;
    gap: 8px;
  }
  .panel-actions {
    margin-top: 4px;
  }
}

@media (max-width: 900px) {
  .hero-panels {
    grid-template-columns: minmax(0, 1fr);
    max-width: 620px;
  }
  .hero-bg {
    height: 410px;
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding-inline: var(--space-4);
    padding-bottom: var(--space-7);
  }
  .hero-content {
    gap: var(--space-3);
  }
  .hero-title {
    font-size: clamp(26px, 8vw, 42px);
  }
  .hero-panels {
    margin-top: var(--space-2);
  }
  .panel-body {
    padding: var(--space-4);
  }
  .panel-name {
    font-size: 19px;
  }
  .panel-actions {
    gap: var(--space-2);
    justify-content: space-between;
  }
  .panel-cta,
  .panel-store {
    gap: 6px;
    padding-inline: 10px;
    font-size: 13px;
  }
}
@media (max-width: 379px) {
  .panel-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .panel-cta,
  .panel-store {
    justify-content: center;
  }
}
</style>
