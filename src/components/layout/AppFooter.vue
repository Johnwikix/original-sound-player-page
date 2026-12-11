<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { products, siteLinks } from '../../data/products'

const { t } = useI18n()

const productLinks = computed(() => [
  { key: 'sincerus', label: t('footer.product.sincerus'), to: '/sincerus' },
  { key: 'lightrhymes', label: t('footer.product.lightrhymes'), to: '/lightrhymes' },
])

const resourceLinks = computed(() => [
  { key: 'guide', label: t('footer.resource.guide'), to: '/guide/sincerus' },
  { key: 'guide-lr', label: `${t('footer.resource.guide')} · LightRhymes`, to: '/guide/lightrhymes' },
  { key: 'faq', label: t('footer.resource.faq'), to: '/faq/sincerus' },
  { key: 'faq-lr', label: `${t('footer.resource.faq')} · LightRhymes`, to: '/faq/lightrhymes' },
])

const repoLinks = computed(() => [
  { key: 'sincerus', label: t('footer.resource.sincerus_repo'), href: products.sincerus.repoUrl },
  {
    key: 'lightrhymes',
    label: t('footer.resource.lightrhymes_repo'),
    href: products.lightrhymes.repoUrl,
  },
])

const legalLinks = computed(() => [
  { key: 'terms', label: t('footer.legal.terms'), to: '/terms' },
  { key: 'policy', label: t('footer.legal.policy'), to: '/privacy' },
  { key: 'disclaimer', label: t('footer.legal.disclaimer'), to: '/disclaimer' },
])

const socialLinks = [
  { key: 'bili', label: 'Bilibili', href: siteLinks.bilibili },
  { key: 'gh', label: 'GitHub', href: siteLinks.author },
]
</script>

<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-col footer-brand-col">
          <div class="footer-brand">
            <img :src="products.sincerus.logo" alt="" width="28" height="28" />
            <img :src="products.lightrhymes.logo" alt="" width="28" height="28" />
            <span>{{ t('brand.short') }}</span>
          </div>
          <p class="footer-tagline">{{ t('footer.tagline') }}</p>
        </div>

        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.col.product') }}</h4>
          <ul class="footer-list">
            <li v-for="link in productLinks" :key="link.key">
              <router-link :to="link.to">{{ link.label }}</router-link>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.col.resource') }}</h4>
          <ul class="footer-list">
            <li v-for="link in resourceLinks" :key="link.key">
              <router-link :to="link.to">{{ link.label }}</router-link>
            </li>
            <li v-for="link in repoLinks" :key="link.key">
              <a :href="link.href" rel="nofollow noopener noreferrer" target="_blank">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.col.legal') }}</h4>
          <ul class="footer-list">
            <li v-for="link in legalLinks" :key="link.key">
              <router-link :to="link.to">{{ link.label }}</router-link>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.col.social') }}</h4>
          <ul class="footer-list">
            <li v-for="link in socialLinks" :key="link.key">
              <a :href="link.href" rel="nofollow noopener noreferrer" target="_blank">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} {{ t('brand.studio') }} · {{ t('footer.rights') }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: linear-gradient(180deg, var(--bg-base) 0%, #020203 100%);
  border-top: 1px solid var(--border-subtle);
  padding: var(--space-8) 0 calc(env(safe-area-inset-bottom, 0px) + var(--space-5));
  margin-top: var(--space-9);
}

.footer-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--space-6);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.3fr 1fr 1fr;
  gap: var(--space-7);
  margin-bottom: var(--space-7);
}

.footer-brand-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
}

.footer-brand img {
  width: 28px;
  height: 28px;
  border-radius: 8px;
}

.footer-tagline {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.6;
  max-width: 300px;
}

.footer-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-4);
}

.footer-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.footer-list a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  font-size: 13px;
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-out);
}

.footer-list a:hover,
.footer-list a:focus-visible {
  color: var(--text-primary);
}

.footer-bottom {
  padding-top: var(--space-5);
  border-top: 1px solid var(--border-subtle);
  text-align: center;
  font-size: 12px;
  color: var(--text-faint);
}

@media (max-width: 980px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer-brand-col {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .footer-inner {
    padding: 0 var(--space-4);
  }

  .footer-list a {
    min-height: 44px;
  }
}
</style>
