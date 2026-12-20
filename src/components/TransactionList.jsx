import { useState } from 'react';

const FILTER_OPTIONS = ['Semua', 'Pemasukan', 'Pengeluaran'];

function formatRupiah(amount) {
  return `Rp ${Number(amount).toLocaleString('id-ID')}`;
}

function TransactionList({ transactions = [], onDeleteTransaction }) {
  const [filter, setFilter] = useState('Semua');

  const filteredTransactions =
    filter === 'Semua'
      ? transactions
      : transactions.filter((tx) => tx.type === filter);

  const emptyMessage =
    transactions.length === 0
      ? 'Belum ada transaksi yang tercatat.'
      : `Tidak ada transaksi dengan tipe "${filter}".`;

  return (
    <div>
      <div className="baris baris-space">
        <div className="baris" role="group" aria-label="Filter tipe transaksi">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`tombol tombol-filter${filter === option ? ' aktif' : ''}`}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <span className="info-awal">
          Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
        </span>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="kosong">{emptyMessage}</p>
      ) : (
        <ul className="daftar-transaksi">
          {filteredTransactions.map((tx) => {
            const isIncome = tx.type === 'Pemasukan';
            const typeBadgeClass = isIncome ? 'badge-Pemasukan' : 'badge-Pengeluaran';
            const amountClass = isIncome ? 'nominal-pemasukan' : 'nominal-pengeluaran';

            return (
              <li key={tx.id} className="item-transaksi">
                <div className="info-transaksi">
                  <p className="judul-transaksi">{tx.description}</p>
                  <div className="meta-transaksi">
                    <span>{tx.date}</span>
                    <span className={`badge ${typeBadgeClass}`}>{tx.type}</span>
                    <span className="badge badge-kategori">{tx.category}</span>
                  </div>
                </div>

                <div className="aksi-transaksi">
                  <span className={`nominal-transaksi ${amountClass}`}>
                    {formatRupiah(tx.amount)}
                  </span>
                  <button
                    type="button"
                    className="tombol tombol-hapus"
                    onClick={() => onDeleteTransaction(tx.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
