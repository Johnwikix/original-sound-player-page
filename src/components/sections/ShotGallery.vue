<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useReveal } from '../../composables/useReveal'
import type { GalleryShot } from '../../data/lightrhymesData'

defineProps<{
  shots: GalleryShot[]
  columns?: 2 | 3
  featureFirst?: boolean
}>()

const { locale } = useI18n()
const { elementRef, isVisible } = useReveal()
</script>

<template>
  <div
    ref="elementRef"
    class="gallery reveal-base"
    :class="[`cols-${columns ?? 3}`, { revealed: isVisible, 'feature-first': featureFirst }]"
  >
    <figure
      v-for="(shot, index) in shots"
      :key="shot.image"
      class="shot"
      data-reveal-child
      :style="{ '--i': index }"
    >
      <div class="shot-frame">
        <img
          :src="shot.image"
          :alt="locale === 'en' ? shot.altEn : shot.alt"
          width="1920"
          height="1080"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption class="shot-caption">
        <strong class="shot-title">{{ locale === 'en' ? shot.titleEn : shot.title }}</strong>
        <span class="shot-text">{{ locale === 'en' ? shot.captionEn : shot.caption }}</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  gap: var(--space-5);
}

.gallery.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gallery.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* 首张通栏，避免奇数张截图在末行留出空位 */
.gallery.feature-first .shot:first-child {
  grid-column: 1 / -1;
}

.gallery.feature-first .shot:first-child .shot-frame {
  aspect-ratio: 21 / 9;
}

.shot {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.shot-frame {
  border-radius: var(--r-md);
  overflow: hidden;
  border: 1px solid var(--border-default);
  background: var(--bg-sunken);
  aspect-ratio: 16 / 9;
  transition: transform var(--duration-base) var(--ease-out);
}

@media (hover: hover) {
  .shot-frame:hover {
    transform: translateY(-3px);
  }
}

.shot-frame img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.shot-caption {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.shot-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.shot-text {
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-muted);
}

@media (max-width: 980px) {
  .gallery.cols-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .gallery.cols-3,
  .gallery.cols-2 {
    grid-template-columns: minmax(0, 1fr);
  }

  .gallery.feature-first .shot:first-child .shot-frame {
    aspect-ratio: 16 / 9;
  }
}
</style>
