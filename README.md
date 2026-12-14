# Portofolio Data Science — Muhammad Reza Pahlevi

Website portofolio dengan panel admin. Dibangun dengan **Vite + React + Tailwind CSS**, animasi
**GSAP**, **Motion**, dan **Lenis**, serta database **Supabase**. Seluruh isi website
(teks, foto, proyek, keahlian, kontak) bisa diganti dari halaman `/admin`, tanpa menyentuh kode.

---

## 1. Coba di komputer (2 menit)

Butuh Node.js 18 ke atas (cek dengan `node -v`).

```bash
npm install
npm run dev
```

Buka alamat yang muncul (biasanya `http://localhost:5173`).
Halaman admin ada di `http://localhost:5173/admin`.

Tanpa pengaturan apa pun, website berjalan dalam **mode lokal**: panel admin bisa dicoba
(password awal `admin123`, tidak ditampilkan di halaman login; ganti di Pengaturan), tetapi perubahan hanya tersimpan di browser kamu sendiri.
Untuk membuat perubahan terlihat oleh semua orang, hubungkan Supabase (langkah 2).

---

## 2. Hubungkan database (Supabase, gratis)

1. Daftar dan buat project baru di <https://supabase.com>.
2. **Buat akun admin:** menu *Authentication → Users → Add user → Create new user*.
   Isi email dan password milikmu, lalu centang **Auto Confirm User**.
3. **Matikan pendaftaran publik:** *Authentication → Sign In / Providers →* matikan
   **Allow new users to sign up**. (Lapisan keamanan tambahan, supaya orang lain tidak bisa membuat akun.)
4. **Jalankan skema database:** buka file `supabase/schema.sql`, ganti
   `GANTI_DENGAN_EMAIL_ADMIN_KAMU` dengan email dari langkah 2, lalu tempel seluruh isinya di
   *SQL Editor → New query* dan klik **Run**.
5. Ambil kunci: *Project Settings → API*. Salin **Project URL** dan **anon public key**.
6. Salin `.env.example` menjadi `.env`, lalu isi:

   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```

7. Jalankan ulang `npm run dev`. Sekarang `/admin` meminta **email + password** dan perubahan
   tersimpan permanen di database.

> **Soal keamanan:** `anon public key` memang aman dipublikasikan, karena yang melindungi data adalah
> aturan di `schema.sql`: semua orang boleh *membaca* isi website dan *mengirim* pesan, tetapi hanya
> email adminmu yang boleh *mengubah*. Jangan pernah memakai `service_role key` di proyek ini.

---

## 3. Publikasikan ke Vercel

1. Unggah proyek ini ke GitHub (file `.env` otomatis diabaikan oleh `.gitignore`).
2. Di <https://vercel.com>, pilih **Add New → Project**, lalu impor repo tersebut.
   Framework terdeteksi otomatis sebagai Vite.
3. Sebelum klik **Deploy**, buka **Environment Variables** dan isi dua nilai yang sama seperti di `.env`:
   `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
4. Klik **Deploy**. Selesai.

File `vercel.json` sudah memastikan alamat `namakamu.vercel.app/admin` bisa dibuka langsung.
Setelah itu, **tidak perlu deploy ulang** setiap mengubah isi: cukup edit di `/admin` lalu klik **Simpan**.

---

## 4. Cara memakai panel admin

Tidak ada tombol Admin yang terlihat pengunjung. Cara masuk (pilih salah satu):

- Buka langsung `namakamu.vercel.app/admin` (simpan sebagai bookmark).
- Di komputer: ketik kata `admin` di keyboard saat berada di website (di luar kolom isian).
- Di HP: ketuk teks hak cipta di footer 5 kali berturut-turut.

> Menyembunyikan tombol hanya agar pengunjung tidak iseng. Yang benar-benar mengamankan adalah **login Supabase**
> dan aturan di `schema.sql`: tanpa akun adminmu, orang yang membuka `/admin` hanya melihat form login dan tidak bisa mengubah apa pun.

| Bagian | Isinya |
| --- | --- |
| Profil dan beranda | Foto (juga tampil sebagai logo di menu atas), nama, status, sapaan, tagline, lokasi, tautan CV |
| About | Teks “Tentang saya” |
| Education | Riwayat pendidikan (kampus, prodi, IPK, periode) |
| Skill | Daftar keahlian dan logonya |
| Experience | Pekerjaan, magang, dan organisasi beserta poin tugasnya |
| Project | Foto, judul, deskripsi singkat, hasil utama, dan **link Drive** proyek |
| Kontak | Email, WhatsApp, LinkedIn, GitHub, Kaggle, Instagram |
| Pesan masuk | Pesan dari formulir kontak di website |
| Pengaturan | Judul website, ganti password, cadangan data, kembalikan ke isi awal |

Tips:
- Klik **Simpan** (atau tekan `Ctrl/Cmd + S`) agar perubahan tampil di website.
- Setiap daftar bisa **diurutkan** dengan tombol panah, dan menghapus butuh konfirmasi dua langkah.
- Unggah gambar akan **dikecilkan otomatis** (maksimal 1600 px) supaya website tetap cepat.
- Logo keahlian memakai kode dari <https://simpleicons.org> (contoh: `python`, `postgresql`).
  Bila kodenya tidak ditemukan, otomatis tampil singkatan nama.
- Di website, proyek tampil sebagai **foto dengan caption judul**. Deskripsi singkat, hasil utama, dan tombol
  “Lihat project” (menuju link Drive) baru muncul saat foto diklik. Bila foto belum diisi, tampil ilustrasi grafik otomatis.
- Tautan kontak yang dikosongkan tidak akan ditampilkan.
- Di **Pengaturan → Unduh cadangan** kamu bisa menyimpan salinan seluruh isi website sebagai file.

> Isi awal website diambil dari CV Muhammad Reza Pahlevi. Nomor telepon **sengaja tidak ditampilkan**
> di website publik; bila ingin menampilkannya, isi kolom WhatsApp di tab Kontak.
> Jurnal dan sertifikat tidak ditampilkan agar halaman ringkas; datanya masih ada di CV bila ingin ditambahkan lagi.

---

## 5. Struktur proyek

```
src/
├── App.jsx                     pemilih halaman: website atau /admin
├── data/defaultData.js         isi bawaan (dipakai sebelum ada data di database)
├── context/SiteDataContext.jsx memuat, menyimpan data, dan login admin
├── lib/
│   ├── storage.js              satu-satunya file yang berbicara dengan Supabase
│   ├── supabase.js             koneksi + penanda "mode lokal"
│   ├── images.js               pengecilan gambar sebelum diunggah
│   └── gsap.js, nav.js, utils.js, content.js
├── components/
│   ├── site/                   Hero, HeroChart, About, Education, Skills, Experience, Projects (foto + modal), Contact, Footer, ...
│   ├── admin/                  AdminPanel, AdminLogin, editors/ (satu editor per bagian)
│   └── ui/                     komponen kecil bersama
supabase/schema.sql             skema database + aturan keamanan
```

Warna ada di `tailwind.config.js` (`bg`, `surface`, `accent`, `ink`, `muted`).
Mengganti palet cukup dengan mengubah lima nilai itu.

## Peran tiap library animasi

- **Lenis**: gulir halaman yang meluncur dengan inersia. Kehalusannya diatur lewat `lerp` di
  `src/components/site/SmoothScroll.jsx` (makin kecil angkanya, makin meluncur; sekarang 0.075).
- **GSAP + ScrollTrigger**: animasi pembuka di Hero, grafik regresi menggambar dirinya, garis progres di atas layar,
  timeline Experience yang menyala mengikuti gulir, dan judul section.
- **Motion**: jendela detail proyek, menu HP, indikator menu aktif, dan transisi di admin.

Bila pengunjung mengaktifkan pengaturan “kurangi gerakan” di perangkatnya, semua animasi di atas dinonaktifkan otomatis.

Sentuhan tulisan tangan memakai font Caveat (kelas `font-hand`), dipakai hanya di sapaan, catatan grafik, dan ucapan di footer.

## Catatan data

Bentuk data memiliki nomor versi (`schemaVersion` di `src/data/defaultData.js`). Bila suatu saat strukturnya diubah
dan nomor itu dinaikkan, isi lama yang tersimpan di database akan diabaikan supaya website tidak rusak.
Unduh cadangan dulu dari **Pengaturan** sebelum melakukan perubahan semacam itu.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan di komputer |
| `npm run build` | Membuat versi produksi di folder `dist` |
| `npm run preview` | Mencoba hasil build secara lokal |
