function formatRupiah(amount) {
  const formatted = Math.abs(amount).toLocaleString('id-ID');
  return amount < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}

function SummaryCards({ transactions = [] }) {
  const { totalPemasukan, totalPengeluaran } = transactions.reduce(
    (acc, tx) => {
      const amount = Number(tx.amount);
      if (tx.type === 'Pemasukan') {
        acc.totalPemasukan += amount;
      } else if (tx.type === 'Pengeluaran') {
        acc.totalPengeluaran += amount;
      }
      return acc;
    },
    { totalPemasukan: 0, totalPengeluaran: 0 }
  );

  const totalSaldo = totalPemasukan - totalPengeluaran;

  const cards = [
    {
      key: 'saldo',
      label: 'Total Saldo',
      amount: totalSaldo,
      cardClass: 'kartu-saldo',
    },
    {
      key: 'pemasukan',
      label: 'Total Pemasukan',
      amount: totalPemasukan,
      cardClass: 'kartu-pemasukan',
    },
    {
      key: 'pengeluaran',
      label: 'Total Pengeluaran',
      amount: totalPengeluaran,
      cardClass: 'kartu-pengeluaran',
    },
  ];

  return (
    <section className="grid-ringkasan" aria-label="Ringkasan Keuangan">
      {cards.map(({ key, label, amount, cardClass }) => (
        <article key={key} className={`kartu-ringkasan ${cardClass}`}>
          <p className="label-ringkasan">{label}</p>
          <p className="nominal-ringkasan">{formatRupiah(amount)}</p>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;
