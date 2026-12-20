# Catatan Keuangan Pribadi

Aplikasi pencatatan pemasukan dan pengeluaran pribadi berbasis React + Vite yang dibangun menggunakan alur *Spec-Driven Vibe Coding*, GitHub Workflow (Pull Request & Feature Branch), serta Vercel.

## Live Demo
[Buka Aplikasi di Vercel](https://catatan-keuangan-five-ruby.vercel.app)

## Fitur Utama
- **Form Tambah Transaksi (`TransactionForm`)**: Input keterangan (maks. 60 karakter), nominal (`> 0`), tanggal, tipe (`Pemasukan`/`Pengeluaran`), dan kategori (`Gaji`, `Makan`, `Transportasi`, `Tagihan`, `Lainnya`) dengan validasi real-time.
- **Ringkasan Saldo (`SummaryCards`)**: Perhitungan otomatis Total Saldo, Total Pemasukan, dan Total Pengeluaran dalam format Rupiah.
- **Daftar, Filter & Hapus (`TransactionList`)**: Menampilkan riwayat transaksi lengkap dengan badge tipe & kategori, filter tipe transaksi (`Semua`, `Pemasukan`, `Pengeluaran`), kondisi kosong, dan tombol hapus.
- **Penyimpanan Lokal**: Data tersimpan otomatis di `localStorage` browser dengan kunci `catatan-keuangan-data`.

## Teknologi yang Digunakan
- React & Vite
- JavaScript (ES6+) & CSS murni
- LocalStorage API
- Git, GitHub & Vercel

## Struktur Proyek
```text
catatan-keuangan/
├── PRD.md
├── RULES.md
├── index.html
└── src/
    ├── App.css
    ├── App.jsx
    └── components/
        ├── TransactionForm.jsx
        ├── SummaryCards.jsx
        └── TransactionList.jsx
```

## Cara Menjalankan di Lokal
```bash
git clone [https://github.com/PII919/catatan-keuangan.git](https://github.com/PII919/catatan-keuangan.git)
cd catatan-keuangan
npm install
npm run dev
```

Untuk membuat hasil *build* produksi:
```bash
npm run build
```