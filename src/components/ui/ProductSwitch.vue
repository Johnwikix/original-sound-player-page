<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { products, productOrder } from '../../data/products'

defineProps<{
  active: 'sincerus' | 'lightrhymes'
  base: '/guide' | '/faq'
}>()

const { t } = useI18n()
</script>

<template>
  <div class="product-switch" role="group" :aria-label="t('guide.switch')">
    <router-link
      v-for="id in productOrder"
      :key="id"
      :to="`${base}/${id}`"
      class="switch-item"
      :class="{ active: active === id }"
      :data-product="id"
      :aria-current="active === id ? 'page' : undefined"
    >
      <img :src="products[id].logo" alt="" width="24" height="24" />
      <span>{{ t(`brand.${id}`) }}</span>
    </router-link>
  </div>
</template>

<style scoped>
.product-switch {
  display: inline-flex;
  gap: var(--space-1);
  padding: var(--space-1);
  border-radius: var(--r-full);
  border: 1px solid var(--border-default);
  background: var(--bg-elevated);
}

.switch-item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--r-full);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.switch-item img {
  width: 24px;
  height: 24px;
  border-radius: 6px;
}

.switch-item:hover,
.switch-item:focus-visible {
  color: var(--text-primary);
}

.switch-item.active {
  color: var(--on-brand);
  background: var(--brand);
}

@media (max-width: 480px) {
  .product-switch {
    width: 100%;
  }

  .switch-item {
    flex: 1;
    justify-content: center;
    gap: 6px;
    padding: 0 var(--space-1);
    font-size: 13px;
  }
}
@media (max-width: 360px) {
  .switch-item img {
    width: 18px;
    height: 18px;
  }
}
</style>
