<!-- src/views/alat/AlatDetailView.vue -->
<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getAlatById } from '@/services/alatService'
import { getPeminjaman } from '@/services/peminjamanService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()

const alat = ref(null)
const riwayat = ref([])
const galat = ref('')

onMounted(async () => {
  try {
    alat.value = await getAlatById(props.id)
    const hasil = await getPeminjaman({ search: alat.value.kode, per_page: 50 })
    riwayat.value = hasil.data
  } catch (error) {
    galat.value = pesanGalat(error)
  }
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Detail Alat</h1>
        <p>Informasi lengkap dan riwayat peminjaman.</p>
      </div>
      <BaseButton variant="secondary" @click="router.push('/alat')">Kembali</BaseButton>
    </div>

    <AlertMessage :message="galat" />

    <template v-if="alat">
      <section class="card">
        <p><strong>Kode:</strong> {{ alat.kode }}</p>
        <p><strong>Nama:</strong> {{ alat.nama }}</p>
        <p><strong>Merek:</strong> {{ alat.merek }}</p>
        <p><strong>Lokasi:</strong> {{ alat.lokasi }}</p>
        <p><strong>Kategori:</strong> {{ alat.kategori?.nama }}</p>
        <p><strong>Stok:</strong> {{ alat.jumlah_tersedia }} / {{ alat.jumlah_total }}</p>
        <p><strong>Kondisi:</strong> <StatusBadge :value="alat.kondisi" /></p>
        <p><strong>Keterangan:</strong> {{ alat.keterangan || '–' }}</p>
      </section>

      <section class="card" style="margin-top: 16px">
        <h3 class="card-title">Riwayat peminjaman</h3>
        <p v-if="riwayat.length === 0" class="text-muted">Belum ada peminjaman.</p>
        <div v-else class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Peminjam</th>
                <th>Jumlah</th>
                <th>Rencana kembali</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in riwayat" :key="p.id">
                <td>{{ p.kode }}</td>
                <td>{{ p.nama_peminjam }}</td>
                <td>{{ p.jumlah }}</td>
                <td>{{ formatTanggal(p.tanggal_kembali_rencana) }}</td>
                <td><StatusBadge :value="p.terlambat ? 'terlambat' : p.status" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </div>
</template>
