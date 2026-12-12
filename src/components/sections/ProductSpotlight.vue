<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { products, type ProductId } from '../../data/products'
import { useReveal } from '../../composables/useReveal'

export type SpotlightHighlight = {
  title: string
  desc: string
}

const props = defineProps<{
  product: ProductId
  image: string
  imageAlt: string
  highlights: SpotlightHighlight[]
  reverse?: boolean
}>()

const { t } = useI18n()
const { elementRef, isVisible } = useReveal()

const meta = computed(() => products[props.product])
</script>

<template>
  <section class="spotlight" :data-product="product">
    <div ref="elementRef" class="spotlight-container reveal-base" :class="{ revealed: isVisible }">
      <div class="spotlight-grid" :class="{ reverse }">
        <div class="spotlight-text" data-reveal-child :style="{ '--i': 0 }">
          <div class="spotlight-eyebrow">{{ t(`home.${product}.eyebrow`) }}</div>
          <h2 class="spotlight-title">{{ t(`home.${product}.title`) }}</h2>
          <p class="spotlight-subtitle">{{ t(`home.${product}.subtitle`) }}</p>

          <ul class="spotlight-highlights">
            <li v-for="(item, index) in highlights" :key="index" class="highlight">
              <span class="highlight-mark" aria-hidden="true"></span>
              <span>
                <strong class="highlight-title">{{ item.title }}</strong>
                <span class="highlight-desc">{{ item.desc }}</span>
              </span>
            </li>
          </ul>

          <div class="spotlight-actions">
            <router-link :to="meta.route" class="spotlight-cta">
              {{ t(`home.${product}.cta`) }}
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
              :href="meta.repoUrl"
              rel="nofollow noopener noreferrer"
              target="_blank"
              class="spotlight-secondary"
            >
              {{ t('home.products.github') }}
            </a>
          </div>
        </div>

        <div class="spotlight-visual" data-reveal-child :style="{ '--i': 1 }">
          <div class="spotlight-frame">
            <img
              :src="image"
              :alt="imageAlt"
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
</template>

<style scoped>
.spotlight {
  padding: var(--space-9) var(--space-6);
  position: relative;
}

.spotlight-container {
  max-width: var(--container-max);
  margin: 0 auto;
}

.spotlight-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: var(--space-7);
  align-items: center;
}

.spotlight-grid.reverse {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
}

.spotlight-grid.reverse .spotlight-text {
  order: 2;
}

.spotlight-grid.reverse .spotlight-visual {
  order: 1;
}

.spotlight-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-bright);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: var(--space-3);
}

.spotlight-title {
  font-size: clamp(28px, 3.6vw, 44px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
  text-wrap: balance;
}

.spotlight-subtitle {
  font-size: 16px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0 0 var(--space-6);
}

.spotlight-highlights {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin: 0 0 var(--space-6);
}

.highlight {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
}

.highlight-mark {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand);
  box-shadow: 0 0 12px var(--brand);
  margin-top: 9px;
  flex-shrink: 0;
}

.highlight-title {
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.highlight-desc {
  display: block;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-muted);
}

.spotlight-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.spotlight-cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-5);
  border-radius: var(--r-full);
  background: var(--brand);
  color: var(--on-brand);
  font-size: 14px;
  font-weight: 600;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.spotlight-cta:hover,
.spotlight-cta:focus-visible {
  background: var(--brand-hover);
  transform: translateY(-1px);
}

.spotlight-cta:focus-visible {
  outline-color: #ffffff;
}

.spotlight-secondary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--r-full);
  border: 1px solid var(--border-default);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.spotlight-secondary:hover,
.spotlight-secondary:focus-visible {
  border-color: var(--brand-border);
  background: rgba(255, 255, 255, 0.04);
}

.spotlight-frame {
  position: relative;
  border-radius: var(--r-lg);
  overflow: hidden;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  box-shadow:
    0 0 80px var(--brand-glow),
    var(--shadow-frame);
  aspect-ratio: 16 / 9;
  transition: transform var(--duration-base) var(--ease-out);
}

@media (hover: hover) {
  .spotlight-frame:hover {
    transform: translateY(-4px);
  }
}

.spotlight-frame img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

@media (max-width: 980px) {
  .spotlight-grid,
  .spotlight-grid.reverse {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
  }

  .spotlight-grid.reverse .spotlight-text,
  .spotlight-grid.reverse .spotlight-visual {
    order: initial;
  }

  .spotlight {
    padding: var(--space-8) var(--space-4);
  }
}

@media (max-width: 640px) {
  .spotlight-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .spotlight-cta,
  .spotlight-secondary {
    justify-content: center;
  }
}
</style>
