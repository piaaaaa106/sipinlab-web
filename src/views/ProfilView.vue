<!-- src/views/ProfilView.vue -->
<script setup>
import { useAuthStore } from '@/stores/auth'
import StatusBadge from '@/components/base/StatusBadge.vue'

const auth = useAuthStore()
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
      <p><strong>Nama:</strong> {{ auth.user?.name }}</p>
      <p><strong>Surel:</strong> {{ auth.user?.email }}</p>
      <p>
        <strong>Peran:</strong>
        <StatusBadge v-if="auth.user" :value="auth.user.role" />
      </p>
    </div>
  </div>
</template>
