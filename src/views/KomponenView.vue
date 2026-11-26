<!-- src/views/KomponenView.vue -->
<script setup>
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import StatCard from '@/components/base/StatCard.vue'

const teks = ref('')
const teksGalat = ref('abc')
const badges = [
  'baik',
  'rusak_ringan',
  'rusak_berat',
  'dipinjam',
  'dikembalikan',
  'terlambat',
  'admin',
  'petugas',
]
</script>

<template>
  <main class="wadah">
    <div class="page-header">
      <div>
        <h1>Komponen</h1>
        <p>Pameran komponen dasar SIPINLAB.</p>
      </div>
    </div>

    <section class="card seksi">
      <h3 class="card-title">BaseButton</h3>
      <div class="baris">
        <BaseButton>Primary</BaseButton>
        <BaseButton variant="secondary">Secondary</BaseButton>
        <BaseButton variant="danger">Danger</BaseButton>
        <BaseButton variant="ghost">Ghost</BaseButton>
        <BaseButton size="sm">Kecil (sm)</BaseButton>
        <BaseButton loading>Memuat</BaseButton>
        <BaseButton disabled>Nonaktif</BaseButton>
      </div>
    </section>

    <section class="card seksi">
      <h3 class="card-title">BaseInput</h3>
      <div class="form-grid">
        <BaseInput v-model="teks" label="Normal" placeholder="Ketik sesuatu" hint="Teks bantuan" />
        <BaseInput v-model="teksGalat" label="Galat" error="Contoh pesan galat" required />
      </div>
    </section>

    <section class="card seksi">
      <h3 class="card-title">StatusBadge</h3>
      <div class="baris">
        <StatusBadge v-for="b in badges" :key="b" :value="b" />
      </div>
    </section>

    <section class="seksi stats">
      <StatCard label="Primary" :value="15" icon="box" />
      <StatCard label="Success" :value="164" icon="check" tone="success" note="dari 169 unit" />
      <StatCard label="Warning" :value="2" icon="clipboard" tone="warning" />
      <StatCard label="Danger" :value="1" icon="alert" tone="danger" />
    </section>
  </main>
</template>

<style scoped>
.wadah {
  max-width: 960px;
  margin: 40px auto;
  padding: 0 16px;
}
.seksi {
  margin-bottom: var(--space-5);
}
.baris {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
}
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-4);
}
</style>
