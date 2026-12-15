# Keuangan Pribadi — Mobile First

Aplikasi pencatatan keuangan pribadi berbasis React + Vite. Struktur file berada langsung di root repository.

## Fitur V1.1\n- Data awal benar-benar kosong; tidak ada saldo atau transaksi contoh.\n- Pengguna memasukkan saldo awal sendiri.\n- Pengguna dapat menambah/menghapus akun dan kategori.\n- Tersedia reset seluruh data.\n\n## Fitur V1
- Tampilan mobile-first, navigasi bawah, tombol catat cepat.\n- Logo SVG khusus pada header, favicon browser, dan ikon tab iPhone.
- Tema Pink Soft, Lavender, Mint, Ocean, Cream, dan mode malam.
- Form transaksi dengan efek glassmorphism.
- Catat pemasukan/pengeluaran, kategori, tanggal, dan sumber dana.
- Ringkasan saldo, arus kas, statistik kategori, pencarian dan hapus transaksi.
- Ekspor transaksi ke CSV.
- Penyimpanan lokal browser pada versi awal.

## Jalankan lokal
1. `npm install`
2. Salin `.env.example` menjadi `.env` jika akan menghubungkan Supabase.
3. `npm run dev`

## Deploy Vercel
Import repository GitHub ke Vercel. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.

## Catatan sinkronisasi
Versi awal ini menyimpan transaksi di localStorage perangkat/browser. Supabase belum diaktifkan. Untuk sinkronisasi lintas perangkat, siapkan project Supabase, autentikasi, tabel transaksi, dan Row Level Security sebelum menyimpan data keuangan asli. Jangan pernah menaruh service_role key di frontend.

## Pembaruan V1.2
- Logo inline SVG agar tidak bergantung pada path eksternal.
- Grafik arus kas harian memakai transaksi aktual bulan berjalan.
- Budget bulanan per kategori dengan peringatan pada 80% dan status melewati batas pada 100%.

## Pembaruan V1.3
- Logo gambar di header dihilangkan dan diganti wordmark RuangUang dengan monogram huruf K dan tagline singkat.

## Pembaruan desain V1.4
- Header wordmark sederhana, tanpa logo gambar.
- Dashboard mengikuti referensi Pink Glass: tiga ringkasan, shortcut, tren harian 7 hari, dan panel transaksi.
- Tampilan budget menampilkan total, realisasi, sisa, serta progress kategori.

## Ikon instalasi PWA
- Manifest PWA dengan nama RuangUang.
- Ikon PNG 192x192, 512x512, dan versi maskable.
- Apple touch icon dan metadata layar utama iPhone.
- Service worker untuk app shell dan cache aset.
- Pastikan deploy melalui HTTPS (Vercel sudah menyediakan HTTPS). Setelah deploy, refresh situs lalu pilih "Add to Home Screen" / "Install app". Jika ikon lama masih muncul, hapus shortcut lama lalu pasang ulang.

## Pembaruan V1.7 – Koreksi tampilan sesuai referensi
- Kanvas aplikasi dibatasi ke lebar ponsel 430px agar preview desktop tidak membuat komponen melebar.
- Kartu saldo pink diberi prioritas background gradient dan teks putih agar tidak tertimpa efek glass putih.
- Grafik saat belum ada transaksi menampilkan empty state terdesain, bukan bidang kosong.
- Navigasi bawah mengikuti lebar kanvas aplikasi.

## V1.8 – Rebuild visual
- Layout mobile-first dengan lebar maksimum 430px, spacing, kartu saldo, ringkasan tiga kolom, menu 4x2, panel tren, dan bottom nav diselaraskan ke referensi.
- Kartu saldo pink gradient dengan teks putih dan wallet badge agar tetap kontras.
- Desktop menampilkan kanvas ponsel terpusat, bukan merentangkan UI ponsel.

## Sesi login tetap tersimpan
- Supabase Auth dikonfigurasi dengan persistSession, autoRefreshToken, dan localStorage.
- Pengguna cukup login sekali pada browser/perangkat tersebut. Saat aplikasi ditutup lalu dibuka kembali, sesi akan dipulihkan otomatis.
- Login ulang hanya diperlukan jika pengguna menekan Keluar, menghapus data browser/aplikasi, memakai browser/perangkat baru, atau sesi dicabut/berakhir.

## V2.1 – Onboarding nama saja
- Menghapus seluruh pilihan login email, pendaftaran akun, dan Google.
- Pengguna hanya mengisi nama sekali pada perangkat/browser tersebut.
- Tombol Lanjutkan diberi warna pink kontras, tinggi minimum, dan dipastikan terlihat.
- Nama tersimpan di localStorage dan digunakan untuk sapaan beranda.

## V2.2 – Fix ikon PWA saat build Vercel
- File manifest, service worker, dan PNG ikon sekarang berada di folder `public/` karena Vite hanya menyalin aset publik dari folder tersebut ke hasil build `dist/`.
- URL ikon tetap `/icons/...`; manifest `/manifest.webmanifest`; service worker `/sw.js`.
- Cache service worker dinaikkan ke `ruanguang-pwa-v2` agar cache versi lama dibersihkan saat aktivasi.
- Pastikan folder `public` ikut diunggah ke GitHub bersama file root.

## V2.3 – Semua file di root GitHub (tanpa folder public)
- Tidak perlu membuat atau mengunggah folder `public`.
- Unggah file `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `manifest.webmanifest`, `sw.js`, dan `vite.config.js` langsung ke root repository.
- `vite.config.js` menyalin file PWA dari root ke folder `dist` saat proses build Vercel, sehingga URL manifest, service worker, dan ikon tetap tersedia.
- `index.html` menggunakan ikon root `/icon-192.png`.

## V2.4 – Pengalaman mobile, profil, reset dan statistik
- Zoom halaman dinonaktifkan pada viewport HP (pinch zoom dan skala browser).
- Perbaikan halaman Profil/Pengaturan: menghapus referensi sisa autentikasi yang tidak dipakai setelah aplikasi beralih ke mode nama lokal; ini mencegah halaman putih.
- Tombol Reset Data menghapus transaksi, budget, saldo awal, akun, dan kategori lalu mengembalikan akun/kategori default. Nama profil dan tema tetap tersimpan.
- Pengguna dapat menghapus transaksi yang salah input dari daftar transaksi, dengan konfirmasi sebelum dihapus.
- Statistik menampilkan diagram donat/pie per kategori dan diagram kolom pemasukan vs pengeluaran per hari. Menu Statistik tersedia dari shortcut beranda.
- Grafik hanya menampilkan data yang benar-benar dimasukkan; tidak ada data contoh.

## V2.5 – Catatan Keuangan
- Nama aplikasi dan nama yang tampil saat instalasi diganti menjadi Catatan Keuangan (nama pendek: Catatan).
- Navigasi bawah dipastikan fixed/sticky di layar dan tetap terlihat saat halaman digulir.
- Teks Total Saldo, nominal saldo, dan ringkasan pada kartu saldo dibuat hitam gelap agar lebih terbaca di latar pink.
- Input nominal transaksi memakai pemisah ribuan otomatis format Indonesia: 9000000 tampil sebagai 9.000.000; nilai numerik bersih tetap disimpan untuk perhitungan.
- Beranda kini memiliki diagram pie/donut bulat pengeluaran per kategori, selain tren harian. Diagram terisi dari transaksi yang dicatat.
- Cache service worker diperbarui untuk memaksa perangkat mengambil aset versi baru setelah deploy.

## V2.6 – Tema hanya mengubah background
- Pilihan Pink, Lilac, Mint, Blue, Cream hanya mengubah latar belakang halaman aplikasi.
- Mode malam mengubah latar belakang halaman menjadi gelap.
- Kartu, kolom, formulir, grafik, warna indikator, dan gaya glass tetap konsisten; tidak ikut berubah saat tema diganti.
- Pada mode malam, judul dan teks header di area latar belakang dibuat terang agar terbaca.


## V2.8
- Menambahkan footer Copyright © tahun berjalan AHN.
- Pengguna dapat menambah kategori khusus dari menu Profil > Atur kategori; kategori baru langsung tersedia untuk transaksi dan budget.
- Penambahan kategori mendukung tombol Enter dan mencegah nama kategori duplikat (tidak membedakan huruf besar/kecil).


## V2.9
- Kolom nominal menggunakan input angka biasa tanpa pemformatan otomatis saat mengetik.
- Perbaikan parser nominal agar angka tetap dapat disimpan dengan benar.
- Navigasi bawah dipaksa fixed pada viewport dan tidak ikut bergeser saat halaman discroll.


## V2.10
- Bottom navigation dirender melalui React portal langsung ke document.body agar tidak terpengaruh overflow/position/scroll container aplikasi pada browser HP.
- Posisi navigasi dikunci ke viewport bawah dengan safe-area iPhone.


## V2.11
- Navigasi bawah disembunyikan sementara saat form transaksi atau form budget terbuka agar tidak menutupi tombol Simpan.
- Form modal mendapat ruang scroll dan safe-area bawah yang cukup di HP.


## V2.12
- Diagram pie pada halaman transaksi dan statistik sekarang membandingkan total pemasukan dengan total pengeluaran, bukan kategori pengeluaran.
- Navigasi bawah selalu dirender ke document.body dan tidak di-unmount saat transaksi ditambahkan; posisinya menempel pada bawah viewport tanpa transform.
- Navigasi disembunyikan hanya ketika modal transaksi/budget sedang terbuka, lalu tampil kembali tanpa dibuat ulang.
- Cache PWA dinaikkan ke v6 agar browser HP mengambil file versi terbaru.


## V2.13
- Navigasi bawah tetap dirender sebagai portal di document.body, terpisah dari area scroll aplikasi.
- Posisi bawah disinkronkan dengan Visual Viewport API pada HP melalui event scroll/resize, sehingga mengikuti viewport yang benar ketika browser toolbar/keyboard berubah.
- Cache PWA dinaikkan ke v7 untuk memastikan file baru dimuat.
