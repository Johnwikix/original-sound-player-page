<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { products, productOrder } from '../../data/products'

const { locale, t } = useI18n()
const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
const downloadOpen = ref(false)
const menuButtonRef = ref<HTMLButtonElement | null>(null)
const downloadButtonRef = ref<HTMLButtonElement | null>(null)
const drawerCloseRef = ref<HTMLButtonElement | null>(null)
const reducedMotion = ref(false)

const activeProduct = computed(() =>
  route.name === 'lightrhymes' || route.params.product === 'lightrhymes'
    ? 'lightrhymes'
    : 'sincerus',
)

const navLinks = computed(() => [
  { key: 'home', to: '/', label: t('nav.home') },
  { key: 'sincerus', to: '/sincerus', label: t('nav.sincerus') },
  { key: 'lightrhymes', to: '/lightrhymes', label: t('nav.lightrhymes') },
  { key: 'guide', to: `/guide/${activeProduct.value}`, label: t('nav.guide') },
  { key: 'faq', to: `/faq/${activeProduct.value}`, label: t('nav.faq') },
])

const downloadItems = computed(() =>
  productOrder.map((id) => ({
    key: id,
    name: t(`brand.${id}`),
    logo: products[id].logo,
    href: products[id].storeUrl,
  })),
)

const onScroll = () => {
  scrolled.value = window.scrollY > 20
}

let savedScrollY = 0

const lockBody = () => {
  savedScrollY = window.scrollY
  document.body.style.position = 'fixed'
  document.body.style.top = `-${savedScrollY}px`
  document.body.style.left = '0'
  document.body.style.right = '0'
  document.body.style.width = '100%'
}

const unlockBody = () => {
  document.body.style.position = ''
  document.body.style.top = ''
  document.body.style.left = ''
  document.body.style.right = ''
  document.body.style.width = ''
  window.scrollTo({ top: savedScrollY, behavior: reducedMotion.value ? 'auto' : 'smooth' })
}

const closeMenu = () => {
  if (!menuOpen.value) return
  menuOpen.value = false
  unlockBody()
  nextTick(() => menuButtonRef.value?.focus())
}

const toggleMenu = () => {
  if (menuOpen.value) {
    closeMenu()
    return
  }
  downloadOpen.value = false
  menuOpen.value = true
  lockBody()
  nextTick(() => drawerCloseRef.value?.focus())
}

const closeDownload = (restoreFocus = false) => {
  if (!downloadOpen.value) return
  downloadOpen.value = false
  if (restoreFocus) nextTick(() => downloadButtonRef.value?.focus())
}

const onDocumentPointerDown = (e: PointerEvent) => {
  if (!downloadOpen.value) return
  const target = e.target as Node
  if (downloadButtonRef.value?.contains(target)) return
  const panel = document.getElementById('download-panel')
  if (panel?.contains(target)) return
  closeDownload()
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  if (menuOpen.value) closeMenu()
  if (downloadOpen.value) closeDownload(true)
}

let onMountedStop: (() => void) | null = null

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onDocumentPointerDown)
  onScroll()
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = mql.matches
  const onMq = (ev: MediaQueryListEvent) => {
    reducedMotion.value = ev.matches
  }
  mql.addEventListener('change', onMq)
  onMountedStop = () => mql.removeEventListener('change', onMq)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  onMountedStop?.()
  if (menuOpen.value) unlockBody()
})

watch(
  () => route.fullPath,
  () => {
    if (menuOpen.value) closeMenu()
    closeDownload()
  },
)

const isActive = (key: string) => {
  if (key === 'home') return route.path === '/'
  if (key === 'guide') return route.path.startsWith('/guide')
  if (key === 'faq') return route.path.startsWith('/faq')
  return route.path.startsWith(`/${key}`)
}

const toggleLocale = () => {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}
</script>

<template>
  <a class="skip-link" href="#main-content">{{ t('nav.skip') }}</a>
  <header class="app-header" :class="{ scrolled, 'menu-open': menuOpen }">
    <div class="header-inner">
      <router-link to="/" class="brand" :aria-label="t('brand.short')" @click="closeMenu">
        <span class="brand-marks" aria-hidden="true">
          <img :src="products.sincerus.logo" alt="" width="28" height="28" />
          <img :src="products.lightrhymes.logo" alt="" width="28" height="28" />
        </span>
        <span class="brand-name">{{ t('brand.short') }}</span>
      </router-link>

      <nav class="nav-links" aria-label="Primary">
        <router-link
          v-for="link in navLinks"
          :key="link.key"
          :to="link.to"
          class="nav-link"
          :class="{ active: isActive(link.key) }"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <div class="header-actions">
        <button
          class="lang-toggle"
          @click="toggleLocale"
          :aria-label="t('nav.lang')"
          :aria-pressed="locale === 'zh'"
        >
          {{ locale === 'zh' ? 'EN' : '中' }}
        </button>

        <div class="download">
          <button
            ref="downloadButtonRef"
            class="cta-download"
            :aria-label="t('nav.download')"
            :aria-expanded="downloadOpen"
            aria-controls="download-panel"
            aria-haspopup="true"
            @click="downloadOpen = !downloadOpen"
          >
            <svg
              width="14"
              height="14"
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
            <span class="cta-download-text">{{ t('nav.download') }}</span>
            <svg
              class="cta-caret"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <div v-show="downloadOpen" id="download-panel" class="download-panel">
            <a
              v-for="item in downloadItems"
              :key="item.key"
              :href="item.href"
              rel="nofollow noopener noreferrer"
              target="_blank"
              class="download-item"
              @click="closeDownload()"
            >
              <img :src="item.logo" alt="" width="32" height="32" />
              <span class="download-item-text">
                <span class="download-item-name">{{ item.name }}</span>
                <span class="download-item-store">{{ t('home.products.store') }}</span>
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>

        <button
          ref="menuButtonRef"
          class="menu-toggle"
          @click="toggleMenu"
          :aria-label="menuOpen ? t('nav.close_menu') : t('nav.open_menu')"
          :aria-expanded="menuOpen"
          aria-controls="mobile-drawer"
        >
          <svg
            v-if="!menuOpen"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <svg
            v-else
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition :name="reducedMotion ? '' : 'drawer-fade'">
        <div v-if="menuOpen" class="drawer-backdrop" @click="closeMenu" aria-hidden="true"></div>
      </Transition>
      <Transition :name="reducedMotion ? '' : 'drawer-slide'">
        <aside
          v-if="menuOpen"
          id="mobile-drawer"
          class="drawer"
          role="dialog"
          aria-modal="true"
          :aria-label="t('nav.menu_label')"
        >
          <div class="drawer-header">
            <span class="drawer-eyebrow">{{ t('nav.menu_label') }}</span>
            <button
              ref="drawerCloseRef"
              class="menu-toggle"
              :aria-label="t('nav.close_menu')"
              @click="closeMenu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <nav class="drawer-nav" aria-label="Mobile">
            <router-link
              v-for="(link, i) in navLinks"
              :key="link.key"
              :to="link.to"
              class="drawer-link"
              :class="{ active: isActive(link.key) }"
              @click="closeMenu"
            >
              <span class="drawer-link-index">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="drawer-link-label">{{ link.label }}</span>
            </router-link>
          </nav>
          <div class="drawer-footer">
            <a
              v-for="item in downloadItems"
              :key="item.key"
              :href="item.href"
              rel="nofollow noopener noreferrer"
              target="_blank"
              class="drawer-cta"
              @click="closeMenu"
            >
              <img :src="item.logo" alt="" width="20" height="20" />
              {{ item.name }} · {{ t('home.products.store') }}
            </a>
          </div>
        </aside>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: calc(var(--header-height) + env(safe-area-inset-top, 0px));
  padding-top: env(safe-area-inset-top, 0px);
  background: transparent;
  transition:
    background-color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out);
  border-bottom: 1px solid transparent;
}

.app-header.scrolled,
.app-header.menu-open {
  background-color: rgba(5, 5, 7, 0.72);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom-color: var(--border-subtle);
}

.header-inner {
  height: var(--header-height);
  margin: 0 auto;
  max-width: var(--container-max);
  padding: 0 var(--space-6);
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-weight: 700;
  font-size: 14px;
  color: var(--text-primary);
  letter-spacing: -0.01em;
  flex-shrink: 0;
  min-height: 44px;
}

.brand-marks {
  display: inline-flex;
  align-items: center;
}

.brand-marks img {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: block;
}

.brand-marks img + img {
  margin-left: -8px;
  box-shadow: 0 0 0 2px var(--bg-base);
}

.brand-name {
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  flex: 1;
  justify-content: center;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 var(--space-4);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-muted);
  border-radius: var(--r-full);
  white-space: nowrap;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.nav-link:hover,
.nav-link:focus-visible {
  color: var(--text-primary);
  background-color: rgba(255, 255, 255, 0.04);
}

.nav-link.active {
  color: var(--text-primary);
  background-color: rgba(255, 255, 255, 0.08);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-shrink: 0;
}

.lang-toggle {
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--space-3);
  border-radius: var(--r-full);
  border: 1px solid var(--border-default);
  background: transparent;
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 600;
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.lang-toggle:hover,
.lang-toggle:focus-visible {
  border-color: var(--text-primary);
  color: var(--text-primary);
}

.download {
  position: relative;
}

.cta-download {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0 var(--space-4);
  min-height: 44px;
  border-radius: var(--r-full);
  background: linear-gradient(120deg, var(--accent), #087999);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  transition:
    transform var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}

.cta-download:hover,
.cta-download:focus-visible {
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(131, 54, 230, 0.3);
}

.cta-download:focus-visible {
  outline-color: #ffffff;
}

.cta-caret {
  transition: transform var(--duration-fast) var(--ease-out);
}

.cta-download[aria-expanded='true'] .cta-caret {
  transform: rotate(180deg);
}

.download-panel {
  position: absolute;
  top: calc(100% + var(--space-2));
  right: 0;
  z-index: 120;
  width: min(280px, 100vw - 100px);
  padding: var(--space-2);
  border-radius: var(--r-md);
  border: 1px solid var(--border-default);
  background: var(--bg-elevated);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.download-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  min-height: 56px;
  border-radius: var(--r-sm);
  color: var(--text-secondary);
  transition: background-color var(--duration-fast) var(--ease-out);
}

.download-item:hover,
.download-item:focus-visible {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
}

.download-item img {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  flex-shrink: 0;
}

.download-item-text {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.download-item-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.download-item-store {
  font-size: 12px;
  color: var(--text-muted);
}

.menu-toggle {
  display: none;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border-radius: var(--r-md);
  border: 1px solid var(--border-default);
  color: var(--text-primary);
  align-items: center;
  justify-content: center;
}

.menu-toggle:hover,
.menu-toggle:focus-visible {
  border-color: var(--text-primary);
}

@media (max-width: 1100px) {
  .nav-link {
    padding-inline: 10px;
  }
}

@media (max-width: 1000px) {
  .nav-links {
    display: none;
  }

  .header-inner {
    padding: 0 var(--space-4);
    gap: var(--space-3);
  }

  .header-actions {
    margin-left: auto;
  }

  .menu-toggle {
    display: inline-flex;
  }
}

@media (max-width: 560px) {
  .brand-name {
    display: none;
  }

  .cta-caret {
    display: none;
  }

  .header-actions {
    gap: var(--space-2);
  }

  .cta-download {
    padding: 0 14px;
    justify-content: center;
  }
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(2, 2, 4, 0.65);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 110;
  width: min(86vw, 360px);
  padding: calc(env(safe-area-inset-top, 0px) + var(--space-6)) var(--space-6)
    calc(env(safe-area-inset-bottom, 0px) + var(--space-6));
  background: var(--bg-elevated);
  border-left: 1px solid var(--border-default);
  box-shadow: -24px 0 60px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-eyebrow {
  font-size: 11px;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-3);
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.drawer-link {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  min-height: 56px;
  border-radius: var(--r-md);
  border: 1px solid transparent;
  color: var(--text-secondary);
  font-size: 16px;
  font-weight: 500;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.drawer-link:hover,
.drawer-link:focus-visible {
  color: var(--text-primary);
  background-color: rgba(255, 255, 255, 0.04);
  border-color: var(--border-subtle);
}

.drawer-link.active {
  color: var(--text-primary);
  background-color: rgba(255, 255, 255, 0.08);
}

.drawer-link-index {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-faint);
  letter-spacing: 0.1em;
  flex-shrink: 0;
}

.drawer-link-label {
  flex: 1;
  min-width: 0;
  word-break: break-word;
}

.drawer-footer {
  margin-top: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.drawer-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  width: 100%;
  min-height: 48px;
  padding: 8px 12px;
  text-align: center;
  border-radius: var(--r-full);
  border: 1px solid var(--border-default);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
}

.drawer-cta img {
  border-radius: 6px;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity var(--duration-base) var(--ease-out);
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: transform var(--duration-base) var(--ease-out);
}

.drawer-slide-enter-from,
.drawer-slide-leave-to {
  transform: translateX(100%);
}
</style>
