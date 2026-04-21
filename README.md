# NewsApp

Aplikasi portal berita sederhana yang dibangun menggunakan React Native dan Expo. Proyek ini merupakan bagian dari tugas mata kuliah Hybrid Programming.

## Fitur Utama

- **Daftar Berita**: Menampilkan daftar berita terkini di layar utama.
- **Detail Berita**: Memberikan informasi mendalam mengenai berita yang dipilih.
- **Navigasi Mulus**: Perpindahan antar layar yang responsif menggunakan React Navigation.

## Prasyarat

Sebelum memulai, pastikan lingkungan pengembangan Anda telah memenuhi syarat berikut:

1.  **Node.js**: Pastikan Node.js (versi 18 ke atas direkomendasikan) sudah terinstal. [Download di sini](https://nodejs.org/).
2.  **Expo Go**: Instal aplikasi **Expo Go** di smartphone Anda ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)) untuk menjalankan aplikasi secara langsung di perangkat fisik.

## Panduan Instalasi dan Penggunaan

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di perangkat lokal Anda:

### 1. Persiapan Proyek

Masuk ke direktori proyek melalui terminal atau Command Prompt:

```bash
# Arahkan ke folder proyek
cd NewsApp
```

### 2. Instalasi Dependensi

Instal semua paket yang diperlukan dengan menjalankan perintah berikut:

```bash
npm install
```

### 3. Menjalankan Aplikasi

Jalankan server pengembangan Expo:

```bash
npm start
```

Setelah perintah dijalankan, antarmuka **Metro Bundler** akan muncul di terminal.

### 4. Menampilkan Aplikasi

Ada beberapa cara untuk melihat aplikasi yang sedang berjalan:

*   **Perangkat Fisik**: Scan QR Code yang muncul di terminal menggunakan aplikasi **Expo Go** (Android) atau aplikasi Kamera (iOS). Pastikan perangkat Anda berada di jaringan Wi-Fi yang sama dengan komputer.
*   **Emulator Android**: Tekan tombol `a` pada terminal untuk membuka aplikasi di emulator Android yang sudah terinstal (Android Studio).
*   **Simulator iOS**: Tekan tombol `i` pada terminal untuk membuka aplikasi di Xcode Simulator (hanya tersedia di macOS).
*   **Web**: Tekan tombol `w` untuk menjalankan aplikasi dalam versi web di browser.

## Struktur Folder Singkat

- `App.tsx`: Titik masuk utama aplikasi dan konfigurasi navigasi.
- `src/screens/`: Berisi file komponen untuk setiap layar (Home, Detail).
- `assets/`: Berisi aset gambar dan ikon aplikasi.
- `app.json`: Konfigurasi proyek Expo.

## Teknologi

- **React Native** - Framework mobile cross-platform.
- **Expo** - Platform untuk pengelolaan proyek React Native.
- **React Navigation** - Library untuk navigasi antar layar.
- **TypeScript** - Untuk pengetikan statis yang lebih aman.

---
© 2026 NewsApp - Hybrid Programming Project
