# 🏫 AONE - Smart Present & Permission System

Sistem Informasi Akademik dan Absensi Pintar berbasis **PWA (Progressive Web App)** yang dirancang untuk manajemen sekolah/pesantren secara modern. Aplikasi ini memungkinkan santri melakukan pengajuan izin secara digital dengan fitur *offline-first* dan notifikasi *real-time*.

## 🌟 Fitur Utama

- **Pengajuan Izin & Sakit:** Santri dapat mengunggah bukti foto (surat dokter/foto wajah) langsung dari kamera HP.
- **Validasi Waktu:** Input tanggal mulai dan selesai izin dengan validasi otomatis untuk mencegah kesalahan data.
- **Notifikasi Real-time:** Menggunakan **Supabase Realtime** dan **React Hot Toast** untuk memberikan feedback instan saat status izin diperbarui oleh Admin.
- **Otomatisasi Absensi:** Integrasi otomatis menggunakan *SQL Trigger* yang memasukkan data ke tabel `attendance_logs` segera setelah izin disetujui.
- **PWA Ready:** Aplikasi dapat diinstal di HP (Add to Home Screen) dan dilengkapi dengan Service Worker untuk notifikasi latar belakang.

## 🛠️ Tech Stack

- **Frontend:** [React.js](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/)
- **Backend/Database:** [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage, Realtime)
- **State Management:** React Hooks (useState, useEffect, useRef)
- **Library Notifikasi:** [React Hot Toast](https://react-hot-toast.com/) & [Lucide React](https://lucide.dev/) (Icons)

## 🚀 Cara Instalasi

1. **Clone Repository:**
   ```bash
   git clone [https://github.com/username/AONE-smart-present.git](https://github.com/username/AONE-smart-present.git)
   cd AONE-smart-present