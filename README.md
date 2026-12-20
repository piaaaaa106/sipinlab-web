# SIPINLAB Web

Frontend Sistem Informasi Peminjaman Alat Laboratorium (Vue 3, Vite, Pinia, Vue Router, Axios, PWA).

## Demo
- Aplikasi: https://sipinlab-web-flame.vercel.app/login?redirect=/
- API: belum di-deploy sendiri (lihat laporan)
- Akun uji: admin@sipinlab.test / password

## Cara menjalankan
```sh
git clone https://github.com/piaaaaa106/sipinlab-web.git
cd sipinlab-web
npm install
cp .env.example .env      # isi VITE_API_URL dengan alamat API
npm run dev               # pengembangan
npm run build             # build produksi
npm run preview           # uji PWA di http://localhost:4173
npm run lint              # periksa kode
```

## Teknologi
Vue 3, Vite, Vue Router, Pinia, Axios, vite-plugin-pwa (Workbox).

## Rekomendasi IDE
[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (nonaktifkan Vetur).