<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import DualHero from '../components/sections/DualHero.vue'
import SynergySection from '../components/sections/SynergySection.vue'
import ProductSpotlight, {
  type SpotlightHighlight,
} from '../components/sections/ProductSpotlight.vue'
import VideoShowcase from '../components/sections/VideoShowcase.vue'
import { featuresData } from '../data/featuresData'
import { effects } from '../data/lightrhymesData'

const { locale, t } = useI18n()
const base = import.meta.env.BASE_URL

useHead(() => ({
  title: t('site.title'),
  meta: [{ name: 'description', content: t('site.description') }],
}))

const isEn = computed(() => locale.value === 'en')

const sincerusHighlights = computed<SpotlightHighlight[]>(() =>
  featuresData.slice(0, 3).map((f) => ({
    title: isEn.value ? f.titleEn : f.title,
    desc: isEn.value ? f.contentEn : f.content,
  })),
)

const lightrhymesHighlights = computed<SpotlightHighlight[]>(() =>
  effects.map((e) => ({
    title: isEn.value ? e.nameEn : e.name,
    desc: isEn.value ? e.summaryEn : e.summary,
  })),
)

const sincerusImage = computed(() => `${base}screenshots/${isEn.value ? 'en/' : ''}playing-lyrics.jpg`)
const lightrhymesImage = computed(() => `${base}lightrhymes/rayscape-cruise-night.jpg`)
</script>

<template>
  <PageLayout>
    <DualHero />
    <SynergySection />

    <ProductSpotlight
      product="sincerus"
      :image="sincerusImage"
      :image-alt="t('sincerus.showcase_alt')"
      :highlights="sincerusHighlights"
    />

    <ProductSpotlight
      product="lightrhymes"
      :image="lightrhymesImage"
      :image-alt="t('lightrhymes.hero_alt')"
      :highlights="lightrhymesHighlights"
      reverse
    />

    <VideoShowcase />
  </PageLayout>
</template>
