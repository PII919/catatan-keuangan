import { useState } from 'react';

const MAX_DESCRIPTION_LENGTH = 60;
const TYPE_OPTIONS = ['Pemasukan', 'Pengeluaran'];
const CATEGORY_OPTIONS = ['Gaji', 'Makan', 'Transportasi', 'Tagihan', 'Lainnya'];

const DEFAULT_TYPE = 'Pengeluaran';
const DEFAULT_CATEGORY = 'Makan';

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState(DEFAULT_TYPE);
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [date, setDate] = useState(getTodayDate);

  const trimmedDescription = description.trim();
  const isDescriptionTooLong = description.length > MAX_DESCRIPTION_LENGTH;
  const parsedAmount = Number(amount);
  const isAmountValid =
    amount.trim() !== '' && Number.isFinite(parsedAmount) && parsedAmount > 0;
  const isFormValid =
    trimmedDescription.length > 0 &&
    !isDescriptionTooLong &&
    isAmountValid &&
    date.trim() !== '';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormValid) {
      return;
    }

    onAddTransaction({
      id: Date.now(),
      description: trimmedDescription,
      amount: parsedAmount,
      type,
      category,
      date,
    });

    setDescription('');
    setAmount('');
    setType(DEFAULT_TYPE);
    setCategory(DEFAULT_CATEGORY);
    setDate(getTodayDate());
  };

  return (
    <section className="kartu">
      <h2>Tambah Transaksi</h2>
      <form className="grid-form" onSubmit={handleSubmit}>
        <div className="input-grup input-grup-penuh">
          <label className="label" htmlFor="description">
            Keterangan
          </label>
          <input
            id="description"
            type="text"
            className="input"
            placeholder="Contoh: Makan siang kantin"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
          {isDescriptionTooLong && (
            <p className="galat">
              Keterangan maksimal {MAX_DESCRIPTION_LENGTH} karakter ({description.length}/
              {MAX_DESCRIPTION_LENGTH}).
            </p>
          )}
        </div>

        <div className="input-grup">
          <label className="label" htmlFor="amount">
            Nominal (Rp)
          </label>
          <input
            id="amount"
            type="number"
            className="input"
            placeholder="Contoh: 25000"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>

        <div className="input-grup">
          <label className="label" htmlFor="type">
            Tipe
          </label>
          <select
            id="type"
            className="select"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            {TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="input-grup">
          <label className="label" htmlFor="category">
            Kategori
          </label>
          <select
            id="category"
            className="select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="input-grup">
          <label className="label" htmlFor="date">
            Tanggal
          </label>
          <input
            id="date"
            type="date"
            className="input"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>

        <div className="input-grup input-grup-penuh">
          <button type="submit" className="tombol" disabled={!isFormValid}>
            Simpan Transaksi
          </button>
        </div>
      </form>
    </section>
  );
}

export default TransactionForm;
