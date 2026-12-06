<!-- src/layouts/AppLayout.vue -->
<script setup>
import { ref } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'

// Kerangka halaman setelah masuk: menu samping + bilah atas + isi halaman
const route = useRoute()
const menuTerbuka = ref(false)
</script>

<template>
  <div class="layout">
    <AppSidebar :open="menuTerbuka" @close="menuTerbuka = false" />
    <div v-if="menuTerbuka" class="backdrop" @click="menuTerbuka = false"></div>
    <div class="main">
      <AppTopbar :title="route.meta.title" @toggle-menu="menuTerbuka = !menuTerbuka" />
      <nav class="crumb" aria-label="Breadcrumb">
        <template v-for="(r, i) in route.matched.filter((m) => m.meta.title)" :key="i">
          <span v-if="i > 0"> / </span>
          <span>{{ r.meta.title }}</span>
        </template>
      </nav>
      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.main {
  margin-left: var(--sidebar-width);
  min-height: 100vh;
}
.content {
  padding: var(--space-5);
  max-width: 1200px;
}
.backdrop {
  display: none;
}
.crumb {
  padding: var(--space-3) var(--space-5) 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

@media (max-width: 960px) {
  .main {
    margin-left: 0;
  }
  .backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgb(15 23 42 / 40%);
    z-index: 25;
  }
  .content {
    padding: var(--space-4);
  }
  .crumb {
    padding: var(--space-3) var(--space-4) 0;
  }
}
</style>
