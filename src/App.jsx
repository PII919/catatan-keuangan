// src/App.jsx (Fondasi Awal - Sebelum 3 Feature Branch)
import { useState, useEffect } from 'react';
import './App.css';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('catatan-keuangan-data');
    return saved
      ? JSON.parse(saved)
      : [
        {
          id: 1,
          description: 'Saldo awal tabungan',
          amount: 500000,
          type: 'Pemasukan',
          category: 'Gaji',
          date: '2026-12-20',
        },
      ];
  });

  useEffect(() => {
    localStorage.setItem('catatan-keuangan-data', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTx) => {
    setTransactions((prevTransactions) => [...prevTransactions, newTx]);
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow &amp; Vercel</p>
      </header>

      <SummaryCards transactions={transactions} />

      <TransactionForm onAddTransaction={handleAddTransaction} />

      <section className="kartu">
        <h2>Fondasi Proyek Siap</h2>
        <p className="info-awal">
          Total transaksi tersimpan di localStorage: <strong>{transactions.length}</strong>
        </p>
      </section>
    </div>
  );
}

export default App;