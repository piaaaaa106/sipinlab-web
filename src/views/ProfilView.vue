<!-- src/views/ProfilView.vue -->
<script setup>
import StatusBadge from '@/components/base/StatusBadge.vue'

// Sementara data tetap (sama seperti di AppTopbar). Modul 6 diganti data dari store Pinia.
const user = { name: 'Admin Laboratorium', role: 'admin' }
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Profil</h1>
        <p>Informasi akun yang sedang masuk.</p>
      </div>
    </div>
    <div class="card">
      <p><strong>Nama:</strong> {{ user.name }}</p>
      <p>
        <strong>Peran:</strong>
        <StatusBadge :value="user.role" />
      </p>
    </div>
  </div>
</template>
