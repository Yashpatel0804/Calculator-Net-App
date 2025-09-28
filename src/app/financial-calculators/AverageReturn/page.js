'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

const MAX_TRANSACTIONS = 42;
const INITIAL_TRANSACTIONS = 8;

export default function AverageCumulativeReturnCalculator() {
  const [periods, setPeriods] = useState([
    { returnPct: '', years: '', months: '' },
    { returnPct: '', years: '', months: '' },
    { returnPct: '', years: '', months: '' },
  ]);
  const [result, setResult] = useState(null);

  const [startingBalance, setStartingBalance] = useState(5600);
  const [endingBalance, setEndingBalance] = useState(18000);
  const [startingDate, setStartingDate] = useState('');
  const [endingDate, setEndingDate] = useState('');
  const [transactions, setTransactions] = useState(
    Array(INITIAL_TRANSACTIONS).fill().map(() => ({ type: 'Deposit', amount: '', date: '' }))
  );
  const [showCount, setShowCount] = useState(INITIAL_TRANSACTIONS);
  const [result1, setResult1] = useState({ netDeposits: 0, total: 0 });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (i, field, value) => {
    const updated = [...periods];
    updated[i][field] = value;
    setPeriods(updated);
  };

  const handleTransactionChange = (i, field, value) => {
    const updated = [...transactions];
    updated[i][field] = value;
    setTransactions(updated);
  };

  const addMoreRows = () => {
    setPeriods([...periods, ...Array(3).fill({ returnPct: '', years: '', months: '' })]);
  };

  const printPage = () => {
    window.print();
  };

  const calculateReturns = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/average-cumulative-return', { periods });
      setResult(res.data);
    } catch (err) {
      console.error('Error calculating returns:', err);
    }
  };

  const calculateDeposits = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/net-deposits', {
        startingBalance,
        endingBalance,
        transactions
      });
      setResult1(res.data);
    } catch (err) {
      console.error('Error calculating deposits:', err);
    }
  };

  useEffect(() => {
    calculateDeposits();
  }, [startingBalance, endingBalance, transactions]);

  return (
    <FinancialLayout>
      <div className="max-w-2xl mx-auto p-6 bg-white text-black rounded shadow space-y-4">
        <h1 className="text-xl font-bold">
          Average and Cumulative Return
          <button onClick={() => setIsModalOpen(true)} className="ml-2">
            <Info className="w-5 h-5 text-red-500" />
          </button>
        </h1>
        <p>This calculator estimates the average annual return and cumulative return over various periods.</p>

        <div className="grid grid-cols-4 gap-2 font-semibold border-b pb-2">
          <div>Return (%)</div>
          <div>Years</div>
          <div>Months</div>
          <div></div>
        </div>

        {periods.map((p, i) => (
          <div key={i} className="grid grid-cols-4 gap-2 mb-2">
            <input
              type="number"
              value={p.returnPct}
              onChange={(e) => handleChange(i, 'returnPct', e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="number"
              value={p.years}
              onChange={(e) => handleChange(i, 'years', e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="number"
              value={p.months}
              onChange={(e) => handleChange(i, 'months', e.target.value)}
              className="border p-2 rounded"
            />
          </div>
        ))}

        {periods.length < 24 && (
          <button onClick={addMoreRows} className="text-blue-600 underline">Show More Input Fields</button>
        )}

        <button
          onClick={calculateReturns}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Calculate
        </button>
        <button
          onClick={() => {
            setPeriods([
              { returnPct: '', years: '', months: '' },
              { returnPct: '', years: '', months: '' },
              { returnPct: '', years: '', months: '' },
            ]);
            setResult(null);
          }}
          className="ml-2 bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
        >
          Clear
        </button>
        <button
          onClick={printPage}
          className="px-3 py-2 rounded text-blue-500"
        >
          Print
        </button>

        {result && (
          <div className="bg-green-100 p-4 mt-4 rounded">
            <h2 className="font-bold text-lg">Result</h2>
            <p>Cumulative Return: <strong>{result.cumulativeReturn}%</strong></p>
            <p>Average Return: <strong>{result.averageReturn}% Per Year</strong></p>
            <p>Total Holding Period: <strong>{result.totalYears} years, {result.totalMonths} months</strong></p>

            <h3 className="mt-4 font-semibold">Schedule if beginning with $100</h3>
            <table className="w-full mt-2 border text-left">
              <thead>
                <tr className="bg-blue-100">
                  <th className="p-2 border">Holding Period</th>
                  <th className="p-2 border">Return</th>
                  <th className="p-2 border">Ending Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.schedule.map((s, i) => (
                  <tr key={i}>
                    <td className="p-2 border">{s.holding}</td>
                    <td className="p-2 border">{s.return}</td>
                    <td className="p-2 border">${s.ending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction History Section */}
      <div className="p-4 max-w-xl text-black mx-auto space-y-6">
        <h1 className="text-xl font-bold">Transaction History Calculator</h1>

        <div className="space-y-2">
          <div className="grid grid-cols-6 gap-2 items-center">
            <label className="col-span-1">Starting Balance:</label>
            <input
              type="number"
              value={startingBalance}
              onChange={e => setStartingBalance(+e.target.value)}
              className="border p-2 rounded col-span-2"
            />
            <label className="col-span-1 text-right">Date:</label>
            <input
              type="date"
              value={startingDate}
              onChange={e => setStartingDate(e.target.value)}
              className="border p-2 rounded col-span-2"
            />
          </div>

          <div className="grid grid-cols-6 gap-2 items-center">
            <label className="col-span-1">Ending Balance:</label>
            <input
              type="number"
              value={endingBalance}
              onChange={e => setEndingBalance(+e.target.value)}
              className="border p-2 rounded col-span-2"
            />
            <label className="col-span-1 text-right">Date:</label>
            <input
              type="date"
              value={endingDate}
              onChange={e => setEndingDate(e.target.value)}
              className="border p-2 rounded col-span-2"
            />
          </div>
        </div>

        <h2 className="font-semibold mt-4">Transactions</h2>
        <div className="grid grid-cols-4 gap-2 font-semibold">
          <div>Activity</div>
          <div>Amount</div>
          <div className="col-span-2">Date</div>
        </div>
        {transactions.slice(0, showCount).map((tx, i) => (
          <div key={i} className="grid grid-cols-4 gap-2 mb-1">
            <select
              value={tx.type}
              onChange={e => handleTransactionChange(i, 'type', e.target.value)}
              className="border p-1"
            >
              <option>Deposit</option>
              <option>Withdraw</option>
            </select>
            <input
              type="number"
              value={tx.amount}
              onChange={e => handleTransactionChange(i, 'amount', e.target.value)}
              className="border p-1"
            />
            <input
              type="date"
              value={tx.date}
              onChange={e => handleTransactionChange(i, 'date', e.target.value)}
              className="border p-1 col-span-2"
            />
          </div>
        ))}
        <button onClick={printPage} className="px-3 py-2 rounded text-blue-500">Print</button>

        {result1 && (
          <div className="bg-blue-100 p-4 mt-4 rounded">
            <h2 className="font-bold text-lg">Transaction Summary</h2>
            <p>Net Deposits: <strong>${result1.netDeposits.toFixed(2)}</strong></p>
            <p>Unexplained Gain/Loss: <strong>${result1.total.toFixed(2)}</strong></p>
          </div>
        )}
      </div>

      {/* Info Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use the CD Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Enter the initial deposit amount you plan to invest in the CD.</li>
              <li>Input the interest rate offered by the bank (usually APY).</li>
              <li>Choose the term length of the CD (months or years).</li>
              <li>Select compounding frequency (e.g., annually, monthly).</li>
              <li>Click "Calculate" to see the result.</li>
              <li>Use "Clear" to reset inputs.</li>
            </ul>
            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
            >
              Close
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </FinancialLayout>
  );
}
