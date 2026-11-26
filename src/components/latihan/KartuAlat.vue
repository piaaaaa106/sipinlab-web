<!-- src/components/latihan/KartuAlat.vue -->
<script setup>
// Props: data yang dikirim dari komponen induk
defineProps({
  kode: { type: String, required: true },
  nama: { type: String, required: true },
  tersedia: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  kondisi: { type: String, default: 'baik' },
})

// Emit: cara komponen anak "memberi tahu" induknya
const emit = defineEmits(['pinjam', 'kembali'])
</script>

<template>
  <article class="kartu" :class="{ habis: tersedia === 0 }">
    <span class="kode">{{ kode }}</span>
    <h3>{{ nama }}</h3>
    <span class="label-kondisi" :class="`kondisi-${kondisi}`">
      {{ kondisi.replace('_', ' ') }}
    </span>
    <p>
      Tersedia <strong>{{ tersedia }}</strong> dari {{ total }} unit
    </p>
    <p v-if="tersedia === 0" class="label-habis">Stok habis</p>
    <button :disabled="tersedia === 0" @click="emit('pinjam', kode)">Pinjam 1 unit</button>
    <button class="kembali" :disabled="tersedia >= total" @click="emit('kembali', kode)">
      Kembalikan 1 unit
    </button>
  </article>
</template>

<style scoped>
.kartu {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  background: #fff;
}
.kartu.habis {
  opacity: 0.6;
}
.kode {
  font-size: 12px;
  color: #64748b;
}
h3 {
  margin: 4px 0 8px;
}
.label-habis {
  color: #b91c1c;
  font-weight: 600;
}
button {
  margin-top: 8px;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  background: #0e7c66;
  color: #fff;
  cursor: pointer;
}
button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}
.label-kondisi {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}
.kondisi-baik {
  background: #dcfce7;
  color: #15803d;
}
.kondisi-rusak_ringan {
  background: #fef3c7;
  color: #b45309;
}
.kondisi-rusak_berat {
  background: #fee2e2;
  color: #b91c1c;
}
button.kembali {
  margin-left: 8px;
  background: #fff;
  color: #0e7c66;
  border: 1px solid #0e7c66;
}
button.kembali:disabled {
  background: #f1f5f9;
  color: #94a3b8;
  border-color: #cbd5e1;
}
</style>
