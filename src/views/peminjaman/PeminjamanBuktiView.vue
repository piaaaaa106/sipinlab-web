<!-- src/views/peminjaman/PeminjamanBuktiView.vue -->
<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import BaseButton from '@/components/base/BaseButton.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()
const data = ref(null)
const galat = ref('')

function cetak() {
  window.print()
}

onMounted(async () => {
  try {
    const res = await api.get(`/peminjaman/${props.id}`)
    data.value = res.data.data
  } catch (error) {
    galat.value = pesanGalat(error)
  }
})
</script>

<template>
  <div>
    <div class="page-header no-print">
      <div>
        <h1>Bukti Peminjaman</h1>
        <p>Cetak atau simpan sebagai PDF.</p>
      </div>
      <div class="aksi">
        <BaseButton variant="secondary" @click="router.back()">Kembali</BaseButton>
        <BaseButton @click="cetak">Cetak</BaseButton>
      </div>
    </div>

    <AlertMessage :message="galat" />

    <section v-if="data" class="card bukti">
      <h2>SIPINLAB – Bukti Peminjaman</h2>
      <p><strong>Kode:</strong> {{ data.kode }}</p>
      <p><strong>Peminjam:</strong> {{ data.nama_peminjam }} ({{ data.nim }})</p>
      <p><strong>Alat:</strong> {{ data.alat?.nama }} × {{ data.jumlah }}</p>
      <p><strong>Tanggal pinjam:</strong> {{ formatTanggal(data.tanggal_pinjam) }}</p>
      <p><strong>Rencana kembali:</strong> {{ formatTanggal(data.tanggal_kembali_rencana) }}</p>
      <p><strong>Status:</strong> {{ data.status }}</p>
      <p><strong>Petugas:</strong> {{ data.petugas?.name }}</p>
    </section>
  </div>
</template>

<style scoped>
.aksi {
  display: flex;
  gap: var(--space-2);
}
.bukti p {
  margin: var(--space-2) 0;
}
@media print {
  .no-print {
    display: none;
  }
}
</style>
