<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import ProductHero from '../components/sections/ProductHero.vue'
import FeaturesSection from '../components/sections/FeaturesSection.vue'
import StatsSection from '../components/sections/StatsSection.vue'
import ProductCrossLink from '../components/sections/ProductCrossLink.vue'
import { useMessageList } from '../composables/useMessageList'

const { locale, t } = useI18n()
const base = import.meta.env.BASE_URL

useHead(() => ({
  title: `${t('sincerus.title')} · ${t('brand.short')}`,
  meta: [{ name: 'description', content: t('sincerus.subtitle') }],
}))

const heroImage = computed(() => `${base}screenshots/${locale.value === 'en' ? 'en/' : ''}playing-lyrics.jpg`)

const metas = computed(() => [
  `WinUI 3`,
  `15 ${t('sincerus.meta.formats')}`,
  t('sincerus.meta.audio'),
])

const fullItems = useMessageList('sincerus.pricing.full')
</script>

<template>
  <PageLayout>
    <div data-product="sincerus">
      <ProductHero
        product="sincerus"
        :image="heroImage"
        :image-alt="t('sincerus.showcase_alt')"
        :metas="metas"
        rename
      />

      <FeaturesSection />

      <StatsSection />

      <section class="pricing-section">
        <div class="pricing-container">
          <h2 class="pricing-title">{{ t('sincerus.pricing.title') }}</h2>
          <p class="pricing-body">{{ t('sincerus.pricing.body') }}</p>

          <div class="pricing-card">
            <h3 class="pricing-card-title">{{ t('sincerus.pricing.full_title') }}</h3>
            <ul class="pricing-list">
              <li v-for="(item, index) in fullItems" :key="index">
                <span class="pricing-mark" aria-hidden="true"></span>
                {{ item }}
              </li>
            </ul>
          </div>

          <p class="pricing-note">{{ t('sincerus.pricing.note') }}</p>
        </div>
      </section>

      <ProductCrossLink from="sincerus" to="lightrhymes" />
    </div>
  </PageLayout>
</template>

<style scoped>
.pricing-section {
  padding: var(--space-9) var(--space-6);
}

.pricing-container {
  max-width: var(--container-narrow);
  margin: 0 auto;
}

.pricing-title {
  font-size: clamp(26px, 3.4vw, 40px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
  text-wrap: balance;
}

.pricing-body {
  font-size: 16px;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0 0 var(--space-6);
}

.pricing-card {
  padding: var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--brand-border);
  background: linear-gradient(180deg, var(--brand-soft), transparent 120%);
}

.pricing-card-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
}

.pricing-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
}

.pricing-list li {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
  font-size: 15px;
  line-height: 1.7;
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

.pricing-note {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-muted);
  margin: var(--space-6) 0 0;
}

@media (max-width: 720px) {
  .pricing-section {
    padding: var(--space-8) var(--space-4);
  }

  .pricing-card {
    padding: var(--space-5);
  }
}
</style>
