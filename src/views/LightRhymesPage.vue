<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import ProductHero from '../components/sections/ProductHero.vue'
import ShotGallery from '../components/sections/ShotGallery.vue'
import ProductCrossLink from '../components/sections/ProductCrossLink.vue'
import {
  effects,
  rayscapeShots,
  foliaShots,
  capabilities,
  rayscapeSpecs,
} from '../data/lightrhymesData'
import { useReveal } from '../composables/useReveal'
import { useMessageList } from '../composables/useMessageList'

const { locale, t } = useI18n()
const base = import.meta.env.BASE_URL
const isEn = computed(() => locale.value === 'en')

useHead(() => ({
  title: `${t('lightrhymes.title')} · ${t('brand.short')}`,
  meta: [{ name: 'description', content: t('lightrhymes.subtitle') }],
}))

const heroImage = `${base}lightrhymes/rayscape-cruise-night.jpg`
const windowImage = `${base}lightrhymes/window-management.jpg`

const metas = computed(() => [
  t('lightrhymes.meta.effects'),
  t('lightrhymes.meta.hdr'),
  t('lightrhymes.meta.wallpaper'),
])

const pricingPoints = useMessageList('lightrhymes.pricing.points')

const effectsReveal = useReveal()
const rayscapeReveal = useReveal()
const foliaReveal = useReveal()
const capsReveal = useReveal()
const windowsReveal = useReveal()
const pricingReveal = useReveal()
</script>

<template>
  <PageLayout>
    <div data-product="lightrhymes">
      <ProductHero
        product="lightrhymes"
        :image="heroImage"
        :image-alt="t('lightrhymes.hero_alt')"
        :metas="metas"
      />

      <!-- 四种可视化效果 -->
      <section class="block">
        <div
          ref="effectsReveal.elementRef"
          class="block-container reveal-base"
          :class="{ revealed: effectsReveal.isVisible }"
        >
          <header class="block-header" data-reveal-child :style="{ '--i': 0 }">
            <p class="block-eyebrow">{{ t('lightrhymes.effects.eyebrow') }}</p>
            <h2 class="block-title">{{ t('lightrhymes.effects.title') }}</h2>
            <p class="block-subtitle">{{ t('lightrhymes.effects.subtitle') }}</p>
          </header>

          <div class="effect-grid">
            <article
              v-for="(effect, index) in effects"
              :key="effect.id"
              class="effect-card"
              data-reveal-child
              :style="{ '--i': index + 1 }"
            >
              <div class="effect-frame">
                <img
                  :src="effect.image"
                  :alt="isEn ? effect.altEn : effect.alt"
                  width="1920"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="effect-body">
                <div class="effect-head">
                  <h3 class="effect-name">{{ isEn ? effect.nameEn : effect.name }}</h3>
                  <span class="effect-tag">{{ isEn ? effect.tagEn : effect.tag }}</span>
                </div>
                <p class="effect-detail">{{ isEn ? effect.detailEn : effect.detail }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 光迹万象 -->
      <section class="block block-alt">
        <div
          ref="rayscapeReveal.elementRef"
          class="block-container reveal-base"
          :class="{ revealed: rayscapeReveal.isVisible }"
        >
          <header class="block-header" data-reveal-child :style="{ '--i': 0 }">
            <p class="block-eyebrow">{{ t('lightrhymes.rayscape.eyebrow') }}</p>
            <h2 class="block-title">{{ t('lightrhymes.rayscape.title') }}</h2>
            <p class="block-subtitle">{{ t('lightrhymes.rayscape.subtitle') }}</p>
          </header>

          <ShotGallery :shots="rayscapeShots" :columns="2" feature-first />

          <div class="specs" data-reveal-child :style="{ '--i': 1 }">
            <h3 class="specs-title">{{ t('lightrhymes.rayscape.specs_title') }}</h3>
            <dl class="specs-grid">
              <div v-for="spec in rayscapeSpecs" :key="spec.label" class="spec">
                <dt>{{ isEn ? spec.labelEn : spec.label }}</dt>
                <dd>{{ isEn ? spec.valueEn : spec.value }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- 辞曲新境 -->
      <section class="block">
        <div
          ref="foliaReveal.elementRef"
          class="block-container reveal-base"
          :class="{ revealed: foliaReveal.isVisible }"
        >
          <header class="block-header" data-reveal-child :style="{ '--i': 0 }">
            <p class="block-eyebrow">{{ t('lightrhymes.folia.eyebrow') }}</p>
            <h2 class="block-title">{{ t('lightrhymes.folia.title') }}</h2>
            <p class="block-subtitle">{{ t('lightrhymes.folia.subtitle') }}</p>
          </header>

          <ShotGallery :shots="foliaShots" :columns="3" />

          <p class="gallery-note">{{ t('lightrhymes.gallery.note') }}</p>
        </div>
      </section>

      <!-- 底层能力 -->
      <section class="block block-alt">
        <div
          ref="capsReveal.elementRef"
          class="block-container reveal-base"
          :class="{ revealed: capsReveal.isVisible }"
        >
          <header class="block-header" data-reveal-child :style="{ '--i': 0 }">
            <p class="block-eyebrow">{{ t('lightrhymes.capabilities.eyebrow') }}</p>
            <h2 class="block-title">{{ t('lightrhymes.capabilities.title') }}</h2>
            <p class="block-subtitle">{{ t('lightrhymes.capabilities.subtitle') }}</p>
          </header>

          <div class="cap-grid">
            <article
              v-for="(cap, index) in capabilities"
              :key="cap.title"
              class="cap-card"
              data-reveal-child
              :style="{ '--i': index + 1 }"
            >
              <h3 class="cap-title">{{ isEn ? cap.titleEn : cap.title }}</h3>
              <p class="cap-body">{{ isEn ? cap.bodyEn : cap.body }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- 多窗口与壁纸 -->
      <section class="block">
        <div
          ref="windowsReveal.elementRef"
          class="block-container reveal-base"
          :class="{ revealed: windowsReveal.isVisible }"
        >
          <div class="windows-grid">
            <div class="windows-text" data-reveal-child :style="{ '--i': 0 }">
              <h2 class="block-title">{{ t('lightrhymes.windows.title') }}</h2>
              <p class="windows-p">{{ t('lightrhymes.windows.p1') }}</p>
              <p class="windows-p">{{ t('lightrhymes.windows.p2') }}</p>
              <p class="windows-p">{{ t('lightrhymes.windows.p3') }}</p>
            </div>
            <div class="windows-visual" data-reveal-child :style="{ '--i': 1 }">
              <div class="windows-frame">
                <img
                  :src="windowImage"
                  :alt="t('lightrhymes.windows.image_alt')"
                  width="1920"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 定价与支持 -->
      <section class="block block-alt">
        <div
          ref="pricingReveal.elementRef"
          class="block-container reveal-base"
          :class="{ revealed: pricingReveal.isVisible }"
        >
          <div class="pricing" data-reveal-child :style="{ '--i': 0 }">
            <h2 class="block-title">{{ t('lightrhymes.pricing.title') }}</h2>
            <p class="pricing-body">{{ t('lightrhymes.pricing.body') }}</p>
            <ul class="pricing-list">
              <li v-for="(point, index) in pricingPoints" :key="index">
                <span class="pricing-mark" aria-hidden="true"></span>
                {{ point }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ProductCrossLink from="lightrhymes" to="sincerus" />
    </div>
  </PageLayout>
</template>

<style scoped>
.block {
  padding: var(--space-9) var(--space-6);
}

.block-alt {
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
}

.block-container {
  max-width: var(--container-max);
  margin: 0 auto;
}

.block-header {
  max-width: 760px;
  margin-bottom: var(--space-7);
}

.block-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-bright);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin: 0 0 var(--space-3);
}

.block-title {
  font-size: clamp(26px, 3.4vw, 42px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
  text-wrap: balance;
}

.block-subtitle {
  font-size: 16px;
  line-height: 1.75;
  color: var(--text-secondary);
  margin: 0;
}

/* ---- Effects ---- */
.effect-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
}

.effect-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--r-lg);
  border: 1px solid var(--border-default);
  background: var(--bg-elevated);
  overflow: hidden;
  transition:
    border-color var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}

@media (hover: hover) {
  .effect-card:hover {
    border-color: var(--brand-border);
    transform: translateY(-3px);
  }
}

.effect-frame {
  aspect-ratio: 16 / 9;
  background: var(--bg-sunken);
  overflow: hidden;
}

.effect-frame img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.effect-body {
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  flex: 1;
}

.effect-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
}

.effect-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.effect-tag {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--brand-bright);
}

.effect-detail {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0;
}

/* ---- Specs ---- */
.specs {
  margin-top: var(--space-7);
  padding: var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--border-default);
  background: var(--bg-base);
}

.specs-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 var(--space-5);
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-5);
  margin: 0;
}

.spec dt {
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: var(--space-1);
}

.spec dd {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

.gallery-note {
  margin: var(--space-6) 0 0;
  font-size: 13px;
  color: var(--text-faint);
}

/* ---- Capabilities ---- */
.cap-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.cap-card {
  padding: var(--space-5);
  border-radius: var(--r-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-base);
}

.cap-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 var(--space-2);
}

.cap-body {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-muted);
  margin: 0;
}

/* ---- Windows ---- */
.windows-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: var(--space-7);
  align-items: center;
}

.windows-p {
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0 0 var(--space-4);
}

.windows-p:last-child {
  margin-bottom: 0;
}

.windows-frame {
  border-radius: var(--r-lg);
  overflow: hidden;
  border: 1px solid var(--border-default);
  background: var(--bg-sunken);
  box-shadow:
    0 0 80px var(--brand-glow),
    var(--shadow-frame);
  aspect-ratio: 16 / 9;
}

.windows-frame img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

/* ---- Pricing ---- */
.pricing {
  max-width: var(--container-narrow);
  margin: 0 auto;
}

.pricing-body {
  font-size: 16px;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0 0 var(--space-5);
}

.pricing-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin: 0;
  padding: var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--brand-border);
  background: linear-gradient(180deg, var(--brand-soft), transparent 120%);
}

.pricing-list li {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-secondary);
}

.pricing-mark {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand);
  box-shadow: 0 0 10px var(--brand);
  margin-top: 9px;
  flex-shrink: 0;
}

@media (max-width: 980px) {
  .effect-grid,
  .cap-grid,
  .windows-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .specs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .block {
    padding: var(--space-8) var(--space-4);
  }
}

@media (max-width: 560px) {
  .specs-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .specs,
  .pricing-list {
    padding: var(--space-5);
  }
}
</style>
