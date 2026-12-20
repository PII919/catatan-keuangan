# Product Requirements Document (PRD) - Aplikasi Catatan Keuangan

## 1. Tujuan Produk
Membangun aplikasi web pencatatan keuangan pribadi berbasis React + Vite untuk mencatat pemasukan dan pengeluaran, memantau ringkasan saldo otomatis, memfilter riwayat transaksi, dan menyimpan data secara otomatis di browser.

## 2. Pembagian Modul Fitur (3 Iterasi / 3 Pull Request)

### Iterasi 1: `src/components/TransactionForm.jsx` (Branch: `fitur/form-transaksi`)
- Input teks keterangan transaksi (`description`), wajib diisi, maksimal 60 karakter.
- Input angka nominal (`amount`), wajib berupa angka lebih dari `0` (disimpan sebagai tipe `number`, bukan string).
- Dropdown tipe (`type`): `"Pemasukan"` atau `"Pengeluaran"`.
- Dropdown kategori (`category`): `"Gaji"`, `"Makan"`, `"Transportasi"`, `"Tagihan"`, atau `"Lainnya"`.
- Input tanggal (`date`) dengan nilai awal otomatis tanggal hari ini (format `YYYY-MM-DD`).
- Tombol submit nonaktif (`disabled`) jika `description` kosong, lebih dari 60 karakter, atau `amount` kosong / `<= 0`.
- Menampilkan pesan galat di bawah input jika `description` melebihi 60 karakter.
- Saat form dikirim, memanggil prop `onAddTransaction(newTx)` lalu mengosongkan/mereset form ke nilai awal.

### Iterasi 2: `src/components/SummaryCards.jsx` (Branch: `fitur/ringkasan-saldo`)
- Menerima prop: `transactions`.
- Menghitung otomatis dari array `transactions`:
  - **Total Pemasukan**: jumlah `amount` dari item bertipe `"Pemasukan"`.
  - **Total Pengeluaran**: jumlah `amount` dari item bertipe `"Pengeluaran"`.
  - **Total Saldo**: Total Pemasukan dikurangi Total Pengeluaran.
- Menampilkan 3 kartu angka dalam format Rupiah Indonesia (misal: `Rp 25.000` atau `Rp25.000` menggunakan `toLocaleString('id-ID')`).

### Iterasi 3: `src/components/TransactionList.jsx` (Branch: `fitur/daftar-filter-transaksi`)
- Menerima props: `transactions` dan `onDeleteTransaction`.
- Menyediakan state lokal `filter` dengan 3 tombol: `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"`.
- Menampilkan setiap transaksi berisi: keterangan (`description`), tanggal (`date`), kategori (`category`), badge warna tipe (`Pemasukan` hijau, `Pengeluaran` merah), nominal format Rupiah, dan tombol **Hapus**.
- Menampilkan pesan informatif jika daftar transaksi atau hasil filter sedang kosong.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci dan tipe data persis berikut:

```json
{
  "id": 1734230000000,
  "description": "Makan siang kantin",
  "amount": 25000,
  "type": "Pengeluaran",
  "category": "Makan",
  "date": "2026-12-20"
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array `transactions` wajib immutable (`[...transactions, newTx]`, `.filter()`).
2. Data `transactions` tersimpan otomatis di `localStorage` dengan kunci `"catatan-keuangan-data"` dan tetap ada saat halaman di-refresh.
3. Nilai `amount` selalu bertipe `number` agar kalkulasi di `SummaryCards` akurat.
4. Seluruh nama props dan kunci objek JSON pada semua komponen 100% sesuai Bagian 2 dan 3.
5. Proyek lolos `npm run build` tanpa error maupun warning.