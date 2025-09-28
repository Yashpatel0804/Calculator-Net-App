'use client';
import { useState } from 'react';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import FinancialLayout from '@/components/FinancialLayout';

const CreditCardPayoffCalculator = () => {
  const [cards, setCards] = useState([
    { balance: '', minPayment: '', interestRate: '' },
    { balance: '', minPayment: '', interestRate: '' },
    { balance: '', minPayment: '', interestRate: '' },
  ]);
  const [budget, setBudget] = useState('');
  const [results, setResults] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInput = (index, field, value) => {
    const newCards = [...cards];
    newCards[index][field] = value;
    setCards(newCards);
  };

  const addRow = () => {
    if (cards.length < 10) {
      setCards([...cards, { balance: '', minPayment: '', interestRate: '' }]);
    }
  };

  const clearAll = () => {
    setCards([
      { balance: '', minPayment: '', interestRate: '' },
      { balance: '', minPayment: '', interestRate: '' },
      { balance: '', minPayment: '', interestRate: '' },
    ]);
    setBudget('');
    setResults([]);
    setError('');
  };

  const calculate = async () => {
    setError('');
    setResults([]);
    setLoading(true);

    // Prepare payload, filter invalid cards
    const filteredCards = cards
      .map((card) => ({
        balance: parseFloat(card.balance),
        minPayment: parseFloat(card.minPayment),
        interestRate: parseFloat(card.interestRate),
      }))
      .filter(card =>
        !isNaN(card.balance) &&
        card.balance > 0 &&
        !isNaN(card.minPayment) &&
        card.minPayment > 0 &&
        !isNaN(card.interestRate) &&
        card.interestRate > 0
      );

    const monthlyBudget = parseFloat(budget);

    if (filteredCards.length === 0) {
      setError('Please enter valid credit card info.');
      setLoading(false);
      return;
    }
    if (isNaN(monthlyBudget) || monthlyBudget <= 0) {
      setError('Please enter a valid monthly budget.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cards: filteredCards, budget: monthlyBudget }),
      });
      if (!response.ok) throw new Error('Failed to fetch results');
      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError('Error fetching results from server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FinancialLayout>
      <div className="max-w-3xl mx-auto p-4 border border-gray-300 bg-gray-50 rounded-md text-black">
        <h2 className="text-lg font-semibold mb-4">
          Credit Card Payoff Calculator
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-2 text-red-500 hover:text-red-700"
          >
            <Info className="w-5 h-5" />
          </button>
        </h2>

        <div className="p-4">
          <label className="block font-medium mb-1">
            Monthly budget set aside for credit cards:
          </label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="border p-2 w-64 rounded"
            placeholder="$"
          />

          <h3 className="mt-6 mb-2 font-semibold">Info of your credit cards:</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border px-2 py-1 text-left">Credit card</th>
                  <th className="border px-2 py-1 text-left">Balance</th>
                  <th className="border px-2 py-1 text-left">Minimum payment</th>
                  <th className="border px-2 py-1 text-left">Interest rate</th>
                </tr>
              </thead>
              <tbody>
                {cards.map((card, idx) => (
                  <tr key={idx}>
                    <td className="border px-2 py-1">Card {idx + 1}</td>
                    <td className="border px-2 py-1">
                      <input
                        type="number"
                        value={card.balance}
                        onChange={(e) => handleInput(idx, 'balance', e.target.value)}
                        className="w-full border rounded p-1"
                        placeholder="$"
                      />
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        type="number"
                        value={card.minPayment}
                        onChange={(e) => handleInput(idx, 'minPayment', e.target.value)}
                        className="w-full border rounded p-1"
                        placeholder="$"
                      />
                    </td>
                    <td className="border px-2 py-1 flex items-center gap-1">
                      <input
                        type="number"
                        value={card.interestRate}
                        onChange={(e) => handleInput(idx, 'interestRate', e.target.value)}
                        className="w-full border rounded p-1"
                        placeholder="%"
                      />
                      <span>%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {cards.length < 10 && (
            <button
              onClick={addRow}
              className="mt-2 text-blue-600 text-sm hover:underline"
            >
              Show more input fields
            </button>
          )}

          <div className="flex gap-4 mt-4">
            <button
              onClick={calculate}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Calculating...' : 'Calculate'}
            </button>
            <button
              onClick={clearAll}
              className="bg-gray-400 text-white px-4 py-2 rounded shadow hover:bg-gray-500"
            >
              Clear
            </button>
          </div>

          {error && <p className="mt-4 text-red-600">{error}</p>}

          {results.length > 0 && (
            <div className="mt-6 text-sm">
              <h3 className="font-semibold mb-2">Results:</h3>
              {results.map((card, idx) => (
                <div key={idx} className="mb-4 p-2 border rounded bg-white">
                  <p><strong>Card {idx + 1}</strong></p>
                  <p>Total payments: ${card.totalPayments.toFixed(2)}</p>
                  <p>Total interest paid: ${card.totalInterest.toFixed(2)}</p>
                  <p>Months to payoff: {card.months}</p>
                  <details>
                    <summary className="cursor-pointer underline">Payment schedule</summary>
                    <ul className="list-disc pl-5 mt-1 max-h-48 overflow-y-auto">
                      {card.paymentSchedule.map((msg, i) => (
                        <li key={i}>{msg}</li>
                      ))}
                    </ul>
                  </details>
                </div>
              ))}
            </div>
          )}
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Credit Card Payoff Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter the total balance on your credit card (e.g., $1,000).</li>
                <li>Enter the annual interest rate (e.g., 18% APR).</li>
                <li>Input your monthly payment amount (e.g., $100).</li>
                <li>Enter your total monthly budget to pay off cards.</li>
                <li>Click "Calculate" to see payoff details and total interest paid over time.</li>
                <li>Use the "Clear" button to reset inputs and start fresh.</li>
              </ul>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </FinancialLayout>
  );
};

export default CreditCardPayoffCalculator;
