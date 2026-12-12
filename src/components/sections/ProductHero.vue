<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { products, type ProductId } from '../../data/products'

defineProps<{
  product: ProductId
  image: string
  imageAlt: string
  metas?: string[]
  rename?: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <section class="product-hero" :data-product="product">
    <div class="product-hero-glow" aria-hidden="true"></div>

    <div class="product-hero-inner">
      <div class="product-hero-head">
        <img :src="products[product].logo" alt="" width="72" height="72" class="product-logo" />

        <div class="product-hero-titles">
          <p class="product-eyebrow">{{ t(`${product}.eyebrow`) }}</p>
          <h1 class="product-title">{{ t(`${product}.title`) }}</h1>
        </div>
      </div>

      <p class="product-subtitle">{{ t(`${product}.subtitle`) }}</p>
      <p v-if="rename" class="product-rename">{{ t(`${product}.rename`) }}</p>

      <div class="product-actions">
        <a
          :href="products[product].storeUrl"
          rel="nofollow noopener noreferrer"
          target="_blank"
          class="btn-primary"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {{ t(`${product}.cta_primary`) }}
        </a>

        <a
          :href="products[product].repoUrl"
          rel="nofollow noopener noreferrer"
          target="_blank"
          class="btn-secondary"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
            />
          </svg>
          {{ t(`${product}.cta_secondary`) }}
        </a>

        <router-link :to="`/guide/${product}`" class="btn-ghost">
          {{ t(`${product}.cta_guide`) }}
        </router-link>

        <router-link :to="`/faq/${product}`" class="btn-ghost">
          {{ t(`${product}.cta_faq`) }}
        </router-link>
      </div>

      <ul v-if="metas?.length" class="product-metas">
        <li v-for="meta in metas" :key="meta">{{ meta }}</li>
      </ul>

      <div class="product-shot">
        <img
          :src="image"
          :alt="imageAlt"
          width="1920"
          height="1080"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.product-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + var(--header-height) + var(--space-7))
    var(--space-6) var(--space-8);
  overflow: hidden;
  border-bottom: 1px solid var(--border-subtle);
}

.product-hero-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 60% 50% at 50% 0%, var(--brand-glow), transparent 70%),
    radial-gradient(ellipse 40% 40% at 85% 20%, rgba(255, 255, 255, 0.03), transparent 70%);
}

.product-hero-inner {
  position: relative;
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.product-hero-head {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.product-logo {
  width: 72px;
  height: 72px;
  border-radius: 18px;
  flex-shrink: 0;
}

.product-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-bright);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin: 0 0 var(--space-2);
}

.product-title {
  font-size: clamp(32px, 5vw, 60px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: var(--text-primary);
  margin: 0;
  text-wrap: balance;
}

.product-subtitle {
  font-size: clamp(15px, 1.4vw, 19px);
  line-height: 1.75;
  color: var(--text-secondary);
  max-width: 820px;
  margin: 0;
}

.product-rename {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0;
}

.product-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.btn-primary,
.btn-secondary,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 46px;
  padding: 0 var(--space-5);
  border-radius: var(--r-full);
  font-size: 14px;
  font-weight: 600;
  transition:
    transform var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}

.btn-primary {
  background: var(--brand);
  color: var(--on-brand);
  box-shadow: 0 4px 20px var(--brand-glow);
}

.btn-primary:hover,
.btn-primary:focus-visible {
  background: var(--brand-hover);
  transform: translateY(-1px);
}

.btn-primary:focus-visible {
  outline-color: #ffffff;
}

.btn-secondary {
  border: 1px solid var(--border-default);
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}

.btn-secondary:hover,
.btn-secondary:focus-visible {
  border-color: var(--brand-border);
  transform: translateY(-1px);
}

.btn-ghost {
  color: var(--text-muted);
  padding: 0 var(--space-3);
}

.btn-ghost:hover,
.btn-ghost:focus-visible {
  color: var(--text-primary);
}

.product-metas {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
}

.product-metas li {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--r-full);
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.03);
}

.product-shot {
  margin-top: var(--space-3);
  border-radius: var(--r-lg);
  overflow: hidden;
  border: 1px solid var(--border-default);
  background: var(--bg-sunken);
  box-shadow:
    0 0 90px var(--brand-glow),
    var(--shadow-frame);
  aspect-ratio: 16 / 9;
}

.product-shot img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

@media (max-width: 720px) {
  .product-hero {
    padding-left: var(--space-4);
    padding-right: var(--space-4);
  }

  .product-hero-head {
    gap: var(--space-4);
  }

  .product-logo {
    width: 56px;
    height: 56px;
    border-radius: 14px;
  }

  .product-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .btn-primary,
  .btn-secondary,
  .btn-ghost {
    padding-inline: var(--space-2);
    font-size: 13px;
  }

  .product-title {
    font-size: clamp(23px, 6.4vw, 32px);
  }

  .product-eyebrow {
    letter-spacing: 0.025em;
  }
}

@media (max-width: 480px) {
  .btn-primary,
  .btn-secondary {
    grid-column: 1 / -1;
  }
}
</style>
