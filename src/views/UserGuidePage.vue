<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import DocSidebar from '../components/doc/DocSidebar.vue'
import SettingItem from '../components/doc/SettingItem.vue'
import ProductSwitch from '../components/ui/ProductSwitch.vue'
import { settingsDocs } from '../data/settingsDocs'
import { lightrhymesDocs } from '../data/lightrhymesDocs'
import { localizeChapter } from '../data/docTypes'
import { isProductId, products } from '../data/products'

const route = useRoute()
const { locale, t } = useI18n()

const product = computed(() => (isProductId(route.params.product) ? route.params.product : 'sincerus'))

const sourceDocs = computed(() => (product.value === 'lightrhymes' ? lightrhymesDocs : settingsDocs))

const chapters = computed(() =>
  sourceDocs.value.map((chapter) => localizeChapter(chapter, t, locale.value)),
)

const chapterRefs = ref<Record<string, HTMLElement | null>>({})
const activeKey = ref(sourceDocs.value[0].key)

const itemCount = computed(() =>
  sourceDocs.value.reduce((sum, chapter) => sum + chapter.items.length, 0),
)

useHead(() => ({
  title: `${t('guide.title')} · ${t(`brand.${product.value}`)} · ${t('brand.short')}`,
  meta: [{ name: 'description', content: t('guide.intro') }],
}))

const handleSelect = (key: string) => {
  activeKey.value = key
  nextTick(() => {
    const el = chapterRefs.value[key]
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100
      window.scrollTo({ top, behavior: 'smooth' })
    }
  })
}

watch(
  () => route.params.product,
  () => {
    activeKey.value = sourceDocs.value[0].key
    chapterRefs.value = {}
    nextTick(() => window.scrollTo({ top: 0, behavior: 'auto' }))
  },
)
</script>

<template>
  <PageLayout>
    <div class="guide-page" :data-product="product">
      <div class="guide-hero">
        <div class="guide-hero-inner">
          <div class="guide-eyebrow">{{ t('guide.eyebrow') }}</div>
          <h1 class="guide-title">{{ t('guide.title') }}</h1>
          <p class="guide-intro">{{ t('guide.intro') }}</p>

          <ProductSwitch :active="product" base="/guide" />

          <div class="guide-stats">
            <div class="guide-stat">
              <div class="stat-num">{{ sourceDocs.length }}</div>
              <div class="stat-label">{{ t('guide.stat.chapters') }}</div>
            </div>
            <div class="guide-stat">
              <div class="stat-num">{{ itemCount }}</div>
              <div class="stat-label">{{ t('guide.stat.settings') }}</div>
            </div>
            <a
              :href="products[product].repoUrl"
              rel="nofollow noopener noreferrer"
              target="_blank"
              class="guide-repo"
            >
              {{ t(`brand.${product}`) }} · GitHub
            </a>
          </div>
        </div>
      </div>

      <div class="guide-content">
        <DocSidebar :chapters="chapters" :active-key="activeKey" @select="handleSelect" />

        <main class="guide-main">
          <section
            v-for="chapter in chapters"
            :id="`chapter-${chapter.key}`"
            :key="chapter.key"
            :ref="
              (el) => {
                chapterRefs[chapter.key] = el as HTMLElement
              }
            "
            class="chapter"
          >
            <header class="chapter-header">
              <div class="chapter-number">{{ chapter.number }}</div>
              <div>
                <h2 class="chapter-title">{{ chapter.title }}</h2>
                <p class="chapter-intro">{{ chapter.intro }}</p>
              </div>
            </header>

            <div class="chapter-items">
              <SettingItem v-for="(item, idx) in chapter.items" :key="idx" :item="item" />
            </div>
          </section>

          <div class="guide-footer">
            <div class="footer-divider"></div>
            <p class="footer-text">{{ t('guide.footer_text') }}</p>
          </div>
        </main>
      </div>
    </div>
  </PageLayout>
</template>

<style scoped>
.guide-page {
  width: 100%;
}

.guide-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + var(--header-height) + var(--space-8))
    var(--space-6) var(--space-7);
  border-bottom: 1px solid var(--border-subtle);
  overflow: hidden;
}

.guide-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at top, var(--brand-soft), transparent 60%);
  pointer-events: none;
}

.guide-hero-inner {
  position: relative;
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-5);
}

.guide-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-bright);
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

.guide-title {
  font-size: clamp(30px, 5vw, 60px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0;
}

.guide-intro {
  font-size: 17px;
  color: var(--text-secondary);
  max-width: 720px;
  line-height: 1.7;
  margin: 0;
}

.guide-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--space-7);
  margin-top: var(--space-2);
}

.guide-stat {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 30px;
  font-weight: 800;
  color: var(--brand-bright);
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: var(--space-2);
}

.guide-repo {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-size: 13px;
  color: var(--text-muted);
}

.guide-repo:hover,
.guide-repo:focus-visible {
  color: var(--text-primary);
}

.guide-content {
  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  gap: var(--space-7);
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-7) var(--space-6);
}

.guide-main {
  min-width: 0;
}

.chapter {
  margin-bottom: var(--space-9);
  scroll-margin-top: calc(var(--header-height) + var(--space-4));
}

.chapter:last-of-type {
  margin-bottom: 0;
}

.chapter-header {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
  padding-bottom: var(--space-5);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--border-subtle);
}

.chapter-header > div:last-child {
  min-width: 0;
}

.chapter-title,
.chapter-intro {
  word-break: break-word;
  overflow-wrap: anywhere;
}

.chapter-number {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: var(--brand-bright);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--brand-border);
  background: var(--brand-soft);
  border-radius: var(--r-sm);
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.chapter-title {
  font-size: clamp(22px, 3vw, 32px);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  line-height: 1.2;
  margin: 0 0 var(--space-2);
}

.chapter-intro {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0;
}

.chapter-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.guide-footer {
  margin-top: var(--space-8);
  text-align: center;
}

.footer-divider {
  width: 80px;
  height: 1px;
  background: var(--border-default);
  margin: 0 auto var(--space-5);
}

.footer-text {
  font-size: 14px;
  color: var(--text-muted);
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.6;
}

@media (max-width: 960px) {
  .guide-content {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
}

@media (max-width: 640px) {
  .guide-hero {
    padding-left: var(--space-4);
    padding-right: var(--space-4);
  }

  .guide-content {
    padding: var(--space-6) var(--space-4);
  }

  .chapter-header {
    gap: var(--space-3);
  }
}
</style>
