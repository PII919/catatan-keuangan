// src/App.jsx (Fondasi Awal - Sebelum 3 Feature Branch)
import { useState, useEffect } from 'react';
import './App.css';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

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

  const handleDeleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((tx) => tx.id !== id)
    );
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
        <h2>Daftar Transaksi</h2>
        <TransactionList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </section>
    </div>
  );
}

export default App;