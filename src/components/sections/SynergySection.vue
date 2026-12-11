<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { products } from '../../data/products'
import { useReveal } from '../../composables/useReveal'

const { t } = useI18n()
const { elementRef, isVisible } = useReveal()

const steps = ['s1', 's2', 's3', 's4'] as const
</script>

<template>
  <section class="synergy-section">
    <div ref="elementRef" class="synergy-container reveal-base" :class="{ revealed: isVisible }">
      <div class="section-header" data-reveal-child :style="{ '--i': 0 }">
        <div class="section-eyebrow">{{ t('home.synergy.eyebrow') }}</div>
        <h2 class="section-title">{{ t('home.synergy.title') }}</h2>
        <p class="section-subtitle">{{ t('home.synergy.subtitle') }}</p>
      </div>

      <ol class="synergy-flow">
        <li
          v-for="(step, index) in steps"
          :key="step"
          class="synergy-step"
          data-reveal-child
          :style="{ '--i': index + 1 }"
        >
          <span class="step-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="step-title">{{ t(`home.synergy.${step}_title`) }}</h3>
          <p class="step-desc">{{ t(`home.synergy.${step}_desc`) }}</p>
        </li>
      </ol>

      <p class="synergy-note" data-reveal-child :style="{ '--i': 5 }">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        {{ t('home.synergy.note') }}
      </p>

      <div class="synergy-links" data-reveal-child :style="{ '--i': 6 }">
        <router-link :to="products.sincerus.route" class="synergy-link">
          {{ t('home.products.sincerus.cta') }}
        </router-link>
        <router-link :to="products.lightrhymes.route" class="synergy-link">
          {{ t('home.products.lightrhymes.cta') }}
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.synergy-section {
  padding: var(--space-9) var(--space-6);
  position: relative;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
}

.synergy-container {
  max-width: var(--container-max);
  margin: 0 auto;
}

.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto var(--space-8);
}

.section-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent-2);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: var(--space-3);
}

.section-title {
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
  text-wrap: balance;
}

.section-subtitle {
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.7;
  margin: 0;
}

.synergy-flow {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4);
  counter-reset: none;
}

.synergy-step {
  position: relative;
  padding: var(--space-5);
  border-radius: var(--r-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-base);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.step-index {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--text-faint);
}

.step-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.step-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-muted);
  margin: 0;
}

.synergy-note {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: var(--space-2);
  margin: var(--space-6) auto 0;
  max-width: 720px;
  font-size: 14px;
  color: var(--text-secondary);
  text-align: left;
}

.synergy-note svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--accent-2);
}

.synergy-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.synergy-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 var(--space-5);
  border-radius: var(--r-full);
  border: 1px solid var(--border-default);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.synergy-link:hover,
.synergy-link:focus-visible {
  border-color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}

@media (max-width: 980px) {
  .synergy-flow {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .synergy-section {
    padding: var(--space-8) var(--space-4);
  }

  .synergy-flow {
    grid-template-columns: minmax(0, 1fr);
  }

  .synergy-links {
    flex-direction: column;
    align-items: stretch;
  }

  .synergy-link {
    justify-content: center;
  }
}
</style>
