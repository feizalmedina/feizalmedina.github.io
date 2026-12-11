# Portofolio Feizal Medina Rahman

## Struktur folder
- `index.html`: kerangka halaman (HTML saja).
- `css/style.css`: semua gaya tampilan (warna, tata letak, animasi).
- `js/data.js`: SEMUA konten (nama, pengalaman, proyek, sertifikat, kontak). Edit file ini untuk mengubah isi.
- `js/main.js`: logika halaman (tab, popup, show more, navbar, animasi). Biasanya tidak perlu diubah.
- `assets/`: tempat menyimpan foto dan gambar.

## Cara upload foto
1. Simpan foto di folder `assets/`, misalnya `assets/magang-telkom.jpg`.
2. Buka `js/data.js`, cari item yang ingin diberi gambar, lalu isi kolom `img`:
   `img: 'assets/magang-telkom.jpg',`
3. Simpan, lalu muat ulang halaman (Ctrl+R / Cmd+R).

Foto profil ada di `index.html` pada `<div class="photo-box">`. Ganti `src` di `<img>` menjadi `assets/foto-profil.jpg`, atau timpa file `assets/foto-profil.jpg` dengan foto baru.

## Cara membuka
- Di VS Code: File > Open Folder, pilih folder ini, lalu klik kanan `index.html` dan pilih "Open with Live Server", atau buka langsung di browser.

## Menambah item baru
Salin satu blok `{ tag: ..., title: ..., ... }` di `js/data.js` di dalam bagian yang sesuai (`work`, `edu`, `org`, `cert`, atau `proj`), lalu ubah isinya. Tab Sertifikat dan Proyek akan menampilkan item baru secara otomatis.
