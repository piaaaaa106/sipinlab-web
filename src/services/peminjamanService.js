// src/services/peminjamanService.js
import api from './api'

export async function getPeminjaman(params = {}) {
  const { data } = await api.get('/peminjaman', { params })
  return data
}

export async function createPeminjaman(payload) {
  const { data } = await api.post('/peminjaman', payload)
  return data
}

export async function kembalikanPeminjaman(id) {
  const { data } = await api.patch(`/peminjaman/${id}/kembali`)
  return data
}
