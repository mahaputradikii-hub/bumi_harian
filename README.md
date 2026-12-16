# Villa Bumi Harian — Website Resmi (Cibodas, Lembang)

Website sewa villa pribadi **Villa Bumi Harian**: logo 3D 360° (model rumah beranimasi), latar belakang 3D, album foto, tombol Instagram & WhatsApp, serta Bill Pembelian Customer.

## Struktur File (SEMUA di satu folder yang sama, tanpa sub-folder)
- `index.html`, `style.css`, `script.js`
- `bumi-harian-logo-v2.glb` — model 3D rumah (logo depan + latar belakang), animasi `FloatAndRotate360`
- `bumi-harian-logo.png` — logo utama (transparan)
- `bumiharian-bonfire.jpg`, `bumiharian-parking-cafe.jpg`, `bumiharian-main-house.jpg`, `bumiharian-facilities.jpg` — foto album

## Deploy ke GitHub Pages
Unggah SEMUA file di atas ke root repo (sejajar dengan `index.html`), lalu aktifkan Pages.
Jika sebelumnya sudah ada folder `images/` dan `assets/` di repo, boleh dibiarkan atau dihapus; tidak dipakai lagi.
Setelah deploy, buka dengan Ctrl+F5 (hard refresh) agar cache browser terbarui.

## Menjalankan Lokal
File `.glb` diblokir jika dibuka via `file://`. Jalankan `python -m http.server 8000` di folder ini, lalu buka http://localhost:8000

## Fitur Bill / Invoice
- Harga per malam bisa diubah (Weekend, Weekday, atau Custom), plus diskon, 2 biaya tambahan, DP (%), status pembayaran, dan info rekening.
- Tombol **Cetak / Simpan PDF** menghasilkan invoice A4 satu halaman; pilih "Simpan sebagai PDF" di dialog cetak (juga bisa dari HP).
- Di HP tersedia menu bawah (Home, Album, Fasilitas, Harga, Bill, Info).
