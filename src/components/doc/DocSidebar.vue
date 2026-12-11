<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { LocalizedChapter } from '../../data/docTypes'

defineProps<{
  chapters: LocalizedChapter[]
  activeKey: string
}>()

const emit = defineEmits<{
  (e: 'select', key: string): void
}>()

const { t } = useI18n()
</script>

<template>
  <aside class="doc-sidebar">
    <div class="sidebar-header">
      <div class="sidebar-eyebrow">{{ t('guide.sidebar.contents') }}</div>
      <div class="sidebar-title">{{ t('guide.sidebar.title') }}</div>
    </div>

    <nav class="sidebar-nav" aria-label="Guide chapters">
      <button
        v-for="chapter in chapters"
        :key="chapter.key"
        class="sidebar-item"
        :class="{ active: activeKey === chapter.key }"
        :aria-current="activeKey === chapter.key ? 'location' : undefined"
        :title="chapter.title"
        @click="emit('select', chapter.key)"
      >
        <span class="item-number" aria-hidden="true">{{ chapter.number }}</span>
        <span class="item-title">{{ chapter.title }}</span>
      </button>
    </nav>
  </aside>
</template>

<style scoped>
.doc-sidebar {
  position: sticky;
  top: calc(env(safe-area-inset-top, 0px) + var(--header-height) + var(--space-5));
  width: var(--sidebar-width);
  max-height: calc(100dvh - var(--header-height) - var(--space-7));
  overflow-y: auto;
  padding-right: var(--space-3);
  align-self: flex-start;
}

@supports not (height: 100dvh) {
  .doc-sidebar {
    max-height: calc(100vh - var(--header-height) - var(--space-7));
  }
}

.sidebar-header {
  padding: 0 var(--space-3);
  margin-bottom: var(--space-5);
}

.sidebar-eyebrow {
  font-size: 11px;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: var(--space-2);
}

.sidebar-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  min-height: 44px;
  border-radius: var(--r-md);
  background: transparent;
  border: 1px solid transparent;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
  font-family: inherit;
  color: var(--text-secondary);
  min-width: 0;
}

.sidebar-item:hover,
.sidebar-item:focus-visible {
  background: var(--bg-elevated);
  border-color: var(--border-subtle);
  color: var(--text-primary);
}

.sidebar-item.active {
  background: var(--brand-soft);
  border-color: var(--brand-border);
}

.item-number {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-faint);
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.sidebar-item.active .item-number {
  color: var(--brand-bright);
}

.item-title {
  font-size: 13px;
  font-weight: 500;
  color: inherit;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-item.active .item-title {
  color: var(--text-primary);
}

@media (max-width: 960px) {
  .doc-sidebar {
    position: static;
    width: 100%;
    max-height: none;
    padding: 0;
    margin-bottom: var(--space-5);
  }

  .sidebar-nav {
    flex-direction: row;
    overflow-x: auto;
    gap: var(--space-2);
    padding: var(--space-1) 0 var(--space-3);
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .sidebar-nav::-webkit-scrollbar {
    display: none;
  }

  .sidebar-item {
    flex: 0 0 auto;
    min-width: 132px;
    max-width: 220px;
    scroll-snap-align: start;
  }
}
</style>
