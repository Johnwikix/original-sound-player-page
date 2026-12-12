<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { products, type ProductId } from '../../data/products'
import { useReveal } from '../../composables/useReveal'

const props = defineProps<{
  from: ProductId
  to: ProductId
}>()

const { t } = useI18n()
const { elementRef, isVisible } = useReveal()
</script>

<template>
  <section class="crosslink" :data-product="props.to">
    <div ref="elementRef" class="crosslink-container reveal-base" :class="{ revealed: isVisible }">
      <div class="crosslink-card" data-reveal-child :style="{ '--i': 0 }">
        <img :src="products[props.to].logo" alt="" width="56" height="56" />
        <div class="crosslink-text">
          <h2 class="crosslink-title">{{ t(`${props.from}.related.title`) }}</h2>
          <p class="crosslink-body">{{ t(`${props.from}.related.body`) }}</p>
        </div>
        <router-link :to="products[props.to].route" class="crosslink-cta">
          {{ t(`${props.from}.related.cta`) }}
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
      </div>
    </div>
  </section>
</template>

<style scoped>
.crosslink {
  padding: 0 var(--space-6) var(--space-9);
}

.crosslink-container {
  max-width: var(--container-max);
  margin: 0 auto;
}

.crosslink-card {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--brand-border);
  background:
    radial-gradient(ellipse 60% 100% at 0% 50%, var(--brand-soft), transparent 70%),
    var(--bg-elevated);
}

.crosslink-card img {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  flex-shrink: 0;
}

.crosslink-text {
  flex: 1;
  min-width: 0;
}

.crosslink-title {
  font-size: clamp(20px, 2.4vw, 26px);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 var(--space-2);
}

.crosslink-body {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0;
}

.crosslink-cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 46px;
  padding: 0 var(--space-5);
  border-radius: var(--r-full);
  background: var(--brand);
  color: var(--on-brand);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.crosslink-cta:hover,
.crosslink-cta:focus-visible {
  background: var(--brand-hover);
  transform: translateY(-1px);
}

.crosslink-cta:focus-visible {
  outline-color: #ffffff;
}

@media (max-width: 820px) {
  .crosslink {
    padding: 0 var(--space-4) var(--space-8);
  }

  .crosslink-card {
    flex-direction: column;
    align-items: flex-start;
    padding: var(--space-5);
    gap: var(--space-4);
  }

  .crosslink-cta {
    width: 100%;
    justify-content: center;
  }
}
</style>
