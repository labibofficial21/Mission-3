# Chill — Movie & Series Streaming UI

Aplikasi web katalog film dan series bergaya streaming yang dibangun menggunakan **React.js** dan **Vite**, dengan data katalog dari **TMDB API** dan penyimpanan watchlist lokal di browser.

## Live Demo

- Deploy: `https://chill-app-labib.vercel.app/`

## Fitur Utama

- **Halaman Film (`Home`) & Series (`Series`)**: _hero banner_ acak serta beberapa _section carousel_ (landscape & portrait) dengan tombol geser berbasis `useRef`.
- **Popup Detail & Trailer YouTube**: menampilkan genre, _backdrop_, sinopsis, dan modal _trailer_ _full-screen_ (cek _mapping_ manual terlebih dahulu, lalu _fallback_ ke endpoint `/videos` TMDB).
- **Watchlist (`MyList`)**: simpan dan hapus daftar film serta series menggunakan `localStorage` (`watchlist_movie` dan `watchlist_series`), lengkap dengan akses _trailer_.
- **Navigasi Multi-Halaman**: routing menggunakan `react-router-dom` (`/home`, `/series`, `/mylist`, `/profile`, `/subscription`, `/signin`).

## Tech Stack

- React.js + Vite
- React Router (`react-router-dom`)
- CSS Modules / Global Stylesheets (`src/styles/token.css`, `src/styles/main2.css`)
- TMDB REST API (`GET`)

## Catatan Arsitektur

- Proyek ini berjalan murni di sisi klien (_client-side SPA_) tanpa backend atau database terpusat.
- Data watchlist tersimpan per browser/perangkat melalui `localStorage` (akan hilang jika _storage_ dibersihkan).
- Karena _request_ TMDB dilakukan langsung dari browser, variabel `VITE_TMDB_API_KEY` tetap terekspos di _bundle_ front-end.

## Menjalankan di Lokal

```bash
git clone <url-repo-kamu>
cd <folder-project>
npm install
```
