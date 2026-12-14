# NeoZero™ – Zero Latency, Zero Problem

Website ini adalah situs statis (HTML, CSS, JavaScript) tanpa instalasi tambahan.

## Buka di Windows
1. Ekstrak file ZIP.
2. **Cara tercepat:** klik dua kali `index.html` (terbuka di Edge/Chrome).
3. **Dengan server lokal (disarankan):** klik dua kali `Jalankan-NeoZero.bat`. Browser terbuka otomatis di `http://localhost:8080`. Perlu Python terpasang (python.org).
4. **Di VS Code:** buka folder, klik kanan `index.html`, pilih *Open with Live Server*.

## Buka di HP (Android / iPhone)
- **Satu Wi-Fi dengan laptop:** jalankan `Jalankan-NeoZero.bat`. Di jendela hitam tertera alamat seperti `http://192.168.1.5:8080`. Ketik alamat itu di browser HP. Jika tidak terbuka, izinkan Python di Windows Firewall (jaringan privat).
- **Agar bisa dibuka dari mana saja:** unggah seluruh isi folder ke hosting statis (Netlify, GitHub Pages, Vercel, atau Cloudflare Pages), lalu bagikan linknya.

## Pasang seperti aplikasi
Setelah website dibuka lewat `https://` (hosting) atau `http://localhost`:
- **Windows (Edge/Chrome):** klik ikon *Install* di ujung kolom alamat.
- **Android (Chrome):** menu ⋮ → *Install app* / *Tambahkan ke layar utama*.
- **iPhone (Safari):** tombol Bagikan → *Tambah ke Layar Utama*.

## Ganti link pemesanan
Buka `config.js`, ubah `ORDER_URL` di baris paling atas. Semua tombol pesan ikut berubah.

## Upload ke GitHub Pages (agar gambar tidak rusak)
1. Ekstrak ZIP. Buka foldernya sampai terlihat `index.html`, `assets`, `style.css`, dan seterusnya.
2. Di repository GitHub: **Add file → Upload files**, lalu **seret SEMUA isi folder** itu, termasuk folder **`assets`** (seret foldernya, jangan memilih file satu per satu). File `index.html` harus berada di halaman utama repository, bukan di dalam folder tambahan.
3. Pastikan file tersembunyi `.nojekyll` ikut terunggah (aman bila tidak ada).
4. **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.** Tunggu 1–2 menit.
5. Buka `https://NAMA.github.io/NAMA-REPO/cek-gambar.html` untuk melihat gambar mana yang belum terunggah. Tekan `Ctrl+F5` bila tampilan masih lama.

Penyebab gambar rusak yang paling sering: folder `assets` tidak ikut terunggah, atau isinya terunggah tanpa foldernya. Website sudah punya cadangan: bila `assets/` hilang ia mencoba mencari gambar di folder utama, lalu memakai gambar cadangan bawaan (`fallback-images.js`). Tetap upload folder `assets` agar semua gambar tampil dengan kualitas penuh.

## Upload ke GitHub Pages (agar gambar tidak rusak)
1. Di repository: *Add file* → *Upload files*, lalu **seret seluruh isi folder sekaligus (termasuk folder `assets`)**. Jangan memilih file satu per satu karena folder tidak ikut terpilih.
2. Pastikan `index.html` berada di akar repository (bukan di dalam folder lain).
3. *Settings* → *Pages* → *Deploy from a branch* → branch `main`, folder `/ (root)` → *Save*.
4. Tunggu 1–2 menit, lalu buka `https://NAMA.github.io/NAMA-REPO/`.
5. Cek cepat: buka `.../assets/neo-zero-product.jpg` di browser. Jika 404, folder `assets` belum ter-upload.

Jika folder `assets` tetap gagal ter-upload, website otomatis memakai cadangan gambar dari file `imgdata.js`, jadi pastikan file itu ikut ter-upload. Hard refresh dengan Ctrl+F5 setelah upload ulang.
