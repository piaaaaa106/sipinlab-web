<!-- src/components/base/ConfirmDialog.vue -->
<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Konfirmasi' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: 'Ya, hapus' },
  loading: { type: Boolean, default: false },
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div v-if="open" class="overlay" @click.self="emit('cancel')">
    <div class="dialog" role="dialog" aria-modal="true">
      <h3>{{ title }}</h3>
      <p class="text-muted">{{ message }}</p>
      <div class="aksi">
        <BaseButton variant="secondary" @click="emit('cancel')">Batal</BaseButton>
        <BaseButton variant="danger" :loading="loading" @click="emit('confirm')">
          {{ confirmText }}
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgb(15 23 42 / 40%);
  display: grid;
  place-items: center;
  z-index: 60;
}
.dialog {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  width: min(420px, calc(100% - 32px));
  box-shadow: 0 16px 40px rgb(15 23 42 / 25%);
}
.dialog h3 {
  margin-bottom: var(--space-2);
}
.dialog p {
  margin: 0 0 var(--space-4);
}
.aksi {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}
</style>
