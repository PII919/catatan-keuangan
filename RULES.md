# Aturan Teknis Proyek (AI & Developer Guardrails)

1. Gunakan React Functional Components berekstensi `.jsx` (tanpa TypeScript).
2. Dilarang menginstal library CSS, UI, atau ikon eksternal; gunakan class CSS murni di `src/App.css`.
3. Simpan seluruh komponen anak di dalam direktori `src/components/`.
4. Gunakan nama prop dan kunci objek JSON persis seperti tertulis di `PRD.md` bagian 2 dan 3 (`id`, `description`, `amount`, `type`, `category`, `date`).
5. Pastikan nilai `amount` selalu bertipe `number` dan pembaruan state array `transactions` dilakukan secara immutable (`[...transactions, newTx]`, `.filter()`).
6. Gunakan kunci `localStorage` persis `"catatan-keuangan-data"` untuk menyimpan dan memuat data transaksi.
7. Jangan mengubah atau menghapus fitur dari iterasi sebelumnya kecuali diminta secara eksplisit.