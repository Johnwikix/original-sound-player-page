<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import ProductSwitch from '../components/ui/ProductSwitch.vue'
import { faqData } from '../data/faqData'
import { lightrhymesFaq } from '../data/lightrhymesFaq'
import { isProductId, products } from '../data/products'

const route = useRoute()
const { locale, t } = useI18n()

const product = computed(() =>
  isProductId(route.params.product) ? route.params.product : 'sincerus',
)
const sourceFaq = computed(() => (product.value === 'lightrhymes' ? lightrhymesFaq : faqData))

const openId = ref<number | null>(null)

const items = computed(() =>
  sourceFaq.value
    .filter((item) => locale.value !== 'en' || item.stepsEn.length > 0)
    .map((item) => ({
      ...item,
      question: locale.value === 'en' ? item.questionEn : item.question,
      steps: locale.value === 'en' ? item.stepsEn : item.steps,
      note: locale.value === 'en' ? item.noteEn : item.note,
      links: item.links?.map((l) => ({
        ...l,
        label: locale.value === 'en' ? l.labelEn : l.label,
      })),
    })),
)

useHead(() => ({
  title: `${t('faq.title')} · ${t(`brand.${product.value}`)} · ${t('brand.short')}`,
  meta: [{ name: 'description', content: t('faq.subtitle') }],
}))

const toggle = (id: number) => {
  openId.value = openId.value === id ? null : id
}

watch(
  () => route.params.product,
  () => {
    openId.value = null
    window.scrollTo({ top: 0, behavior: 'auto' })
  },
)
</script>

<template>
  <PageLayout>
    <div class="faq-page" :data-product="product">
      <div class="faq-hero">
        <div class="faq-hero-inner">
          <div class="faq-eyebrow">{{ t('faq.eyebrow') }}</div>
          <h1 class="faq-title">{{ t('faq.title') }}</h1>
          <p class="faq-subtitle">{{ t('faq.subtitle') }}</p>

          <ProductSwitch :active="product" base="/faq" />

          <div class="faq-stats">
            <div class="faq-stat">
              <span class="faq-stat-num">{{ items.length }}</span>
              <span class="faq-stat-label">{{ t('faq.stat.questions') }}</span>
            </div>
            <div class="faq-stat-divider"></div>
            <div class="faq-stat">
              <span class="faq-stat-num">{{
                items.reduce((sum, i) => sum + i.steps.length, 0)
              }}</span>
              <span class="faq-stat-label">{{ t('faq.stat.steps') }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="faq-content">
        <div class="faq-list">
          <article
            v-for="item in items"
            :key="item.id"
            class="faq-item"
            :class="{ open: openId === item.id }"
          >
            <button
              class="faq-trigger"
              @click="toggle(item.id)"
              :aria-expanded="openId === item.id"
              :aria-controls="`faq-body-${item.id}`"
              :id="`faq-trigger-${item.id}`"
            >
              <span class="faq-question">{{ item.question }}</span>
              <span class="faq-icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>

            <div
              class="faq-body"
              :class="{ 'is-open': openId === item.id }"
              :id="`faq-body-${item.id}`"
              role="region"
              :aria-labelledby="`faq-trigger-${item.id}`"
              :aria-hidden="openId !== item.id"
              :inert="openId !== item.id"
            >
              <div class="faq-body-inner">
                <ol class="faq-steps">
                  <li
                    v-for="(step, idx) in item.steps"
                    :key="idx"
                    class="faq-step"
                    :style="{ '--i': idx }"
                  >
                    {{ step }}
                  </li>
                </ol>

                <p v-if="item.note" class="faq-note">{{ item.note }}</p>

                <div v-if="item.links && item.links.length" class="faq-links">
                  <div class="links-label">{{ t('faq.references') }}</div>
                  <div class="links-list">
                    <template v-for="link in item.links" :key="link.url">
                      <router-link v-if="link.url.startsWith('/')" :to="link.url" class="faq-link">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                        {{ link.label }}
                      </router-link>
                      <a
                        v-else
                        :href="link.url"
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        class="faq-link"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          aria-hidden="true"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        {{ link.label }}
                      </a>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <aside class="faq-sidebar">
          <div class="sidebar-card">
            <h3 class="sidebar-title">{{ t('faq.sidebar.title') }}</h3>
            <p class="sidebar-text">{{ t('faq.sidebar.text') }}</p>
            <div class="sidebar-actions">
              <router-link :to="`/guide/${product}`" class="sidebar-guide">
                {{ t('faq.sidebar.guide') }}
              </router-link>
              <a
                :href="products[product].issuesUrl"
                target="_blank"
                rel="nofollow noopener noreferrer"
                class="sidebar-link"
              >
                {{ t('faq.sidebar.issue') }} →
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </PageLayout>
</template>

<style scoped>
.faq-page {
  width: 100%;
}

.faq-hero {
  padding: calc(env(safe-area-inset-top, 0px) + var(--header-height) + var(--space-8))
    var(--space-6) var(--space-7);
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
  overflow: hidden;
}

.faq-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at top right, var(--brand-soft), transparent 60%);
  pointer-events: none;
}

.faq-hero-inner {
  position: relative;
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-5);
}

.faq-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-bright);
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

.faq-title {
  font-size: clamp(30px, 5vw, 60px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0;
}

.faq-subtitle {
  font-size: 17px;
  color: var(--text-secondary);
  max-width: 720px;
  line-height: 1.7;
  margin: 0;
}

.faq-stats {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  margin-top: var(--space-2);
}

.faq-stat {
  display: flex;
  flex-direction: column;
}

.faq-stat-num {
  font-size: 30px;
  font-weight: 800;
  color: var(--brand-bright);
  line-height: 1;
}

.faq-stat-label {
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: var(--space-2);
}

.faq-stat-divider {
  width: 1px;
  height: 32px;
  background: var(--border-default);
}

.faq-content {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-7) var(--space-6);
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: var(--space-6);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.faq-item {
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--r-md);
  overflow: hidden;
  transition: border-color var(--duration-fast) var(--ease-out);
}

.faq-item.open {
  border-color: var(--brand-border);
}

.faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-5);
  background: transparent;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  min-height: 56px;
  color: var(--text-primary);
}

.faq-trigger:hover .faq-question,
.faq-trigger:focus-visible .faq-question {
  color: var(--brand-bright);
}

.faq-question {
  flex: 1;
  min-width: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  word-break: break-word;
}

.faq-icon {
  color: var(--text-muted);
  transition:
    transform 400ms cubic-bezier(0.16, 1, 0.3, 1),
    color var(--duration-base) var(--ease-out);
  flex-shrink: 0;
}

.faq-item.open .faq-icon {
  transform: rotate(180deg);
  color: var(--brand-bright);
}

.faq-body {
  display: grid;
  grid-template-rows: 0fr;
  border-top: 1px solid transparent;
  opacity: 0;
  transition:
    grid-template-rows var(--duration-base) var(--ease-out),
    opacity var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out);
}

.faq-body.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
  border-top-color: var(--border-subtle);
}

.faq-body-inner {
  overflow: hidden;
  min-height: 0;
  padding: 0 var(--space-5);
  transition: padding var(--duration-base) var(--ease-out);
}

.faq-body.is-open .faq-body-inner {
  padding: var(--space-5);
}

.faq-steps {
  list-style: none;
  counter-reset: step;
  padding: 0;
  margin: 0;
}

.faq-step {
  position: relative;
  overflow-wrap: anywhere;
  padding-left: var(--space-7);
  margin-bottom: var(--space-3);
  font-size: 14px;
  line-height: 1.75;
  color: var(--text-secondary);
}

.faq-step:last-child {
  margin-bottom: 0;
}

.faq-step::before {
  counter-increment: step;
  content: counter(step);
  position: absolute;
  left: 0;
  top: 2px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--bg-overlay);
  border: 1px solid var(--border-default);
  color: var(--brand-bright);
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
}

.faq-note {
  margin: var(--space-4) 0 0;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--r-sm);
  border-left: 2px solid var(--brand);
  background: var(--brand-soft);
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-secondary);
}

.faq-links {
  margin-top: var(--space-5);
  padding-top: var(--space-5);
  border-top: 1px solid var(--border-subtle);
}

.links-label {
  font-size: 11px;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: var(--space-3);
}

.links-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
}

.faq-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 13px;
  color: var(--brand-bright);
  transition: color var(--duration-fast) var(--ease-out);
}

.faq-link:hover {
  color: var(--text-primary);
}

.faq-sidebar {
  position: sticky;
  top: calc(env(safe-area-inset-top, 0px) + var(--header-height) + var(--space-5));
  align-self: flex-start;
}

.sidebar-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--r-md);
  padding: var(--space-5);
}

.sidebar-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 var(--space-3);
}

.sidebar-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 var(--space-5);
}

.sidebar-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.sidebar-guide {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--r-full);
  border: 1px solid var(--border-default);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  transition: border-color var(--duration-fast) var(--ease-out);
}

.sidebar-guide:hover,
.sidebar-guide:focus-visible {
  border-color: var(--brand-border);
}

.sidebar-link {
  font-size: 13px;
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-out);
}

.sidebar-link:hover {
  color: var(--text-primary);
}

@media (max-width: 1100px) {
  .faq-content {
    grid-template-columns: minmax(0, 1fr);
  }

  .faq-sidebar {
    position: static;
  }
}

@media (max-width: 640px) {
  .faq-hero {
    padding-left: var(--space-4);
    padding-right: var(--space-4);
  }

  .faq-content {
    padding: var(--space-6) var(--space-4);
  }

  .faq-trigger {
    padding: var(--space-4);
    gap: var(--space-3);
  }

  .faq-question {
    font-size: 15px;
  }

  .faq-step {
    padding-left: var(--space-6);
  }

  .faq-link,
  .sidebar-link {
    min-height: 44px;
    padding: var(--space-2) 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-icon,
  .faq-body,
  .faq-body-inner {
    transition: none !important;
    animation: none !important;
  }
}
</style>
