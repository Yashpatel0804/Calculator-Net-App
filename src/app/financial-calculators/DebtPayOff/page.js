'use client';
import React, { useState } from 'react';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import FinancialLayout from '@/components/FinancialLayout';

export default function DebtPayoffCalculator() {
  const [debts, setDebts] = useState([
    { name: 'Auto loan', balance: 25000, payment: 519, rate: 4.9 },
    { name: 'Home mortgage', balance: 250000, payment: 1800, rate: 4 },
    { name: 'Credit card 1', balance: 6000, payment: 150, rate: 18.99 },
    { name: 'Credit card 2', balance: 3000, payment: 60, rate: 16.99 }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [extraPayments, setExtraPayments] = useState({
    perMonth: 100,
    perYear: 0,
    oneTime: 0,
    oneTimeMonth: 5
  });
  const maxDebts = 26;
  const [expanded, setExpanded] = useState(false);
  const [fixedPayment, setFixedPayment] = useState(true);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (index, field, value) => {
    const updated = [...debts];
    updated[index][field] = value;
    setDebts(updated);
  };

  const handleExtraChange = (field, value) => {
    setExtraPayments({ ...extraPayments, [field]: value });
  };

  const clearAll = () => {
    setDebts(Array(6).fill({ name: '', balance: '', payment: '', rate: '' }));
    setExtraPayments({ perMonth: 0, perYear: 0, oneTime: 0, oneTimeMonth: 1 });
    setFixedPayment(true);
    setResult(null);
    setError(null);
  };

  const handleCalculate = async () => {
  setLoading(true);
  setError(null);
  setResult(null);

  try {
    const response = await fetch('http://localhost:5000/api/calculate', {

      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        debts: debts.filter(d => d.name && d.balance && d.payment && d.rate),
        extraPayments,
        fixedPayment,
      }),
    });

    if (!response.ok) throw new Error('Calculation failed');

    const data = await response.json();
    console.log('API response:', data);  // <---- Add this line
    setResult(data);
  } catch (e) {
    setError(e.message || 'Error occurred');
  } finally {
    setLoading(false);
  }
};

  return (
    <FinancialLayout>
      <div className='flex -ml-12'>
        <div className="p-6 max-w-xl mx-auto bg-white rounded-xl w-80 space-y-6 text-base text-black">
          <h2 className="text-lg font-semibold mb-4">Debt Payoff Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
              aria-label="Info"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="grid text-sm gap-4">
            {debts.map((debt, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 items-center">
                <input
                  className="p-2 border rounded"
                  placeholder="Debt name"
                  value={debt.name}
                  onChange={(e) => handleInputChange(i, 'name', e.target.value)}
                />
                <input
                  className="p-2 border rounded"
                  type="number"
                  placeholder="Remaining balance"
                  value={debt.balance}
                  onChange={(e) => handleInputChange(i, 'balance', +e.target.value)}
                />
                <input
                  className="p-2 border rounded"
                  type="number"
                  placeholder="Monthly payment"
                  value={debt.payment}
                  onChange={(e) => handleInputChange(i, 'payment', +e.target.value)}
                />
                <input
                  className="p-2 border rounded"
                  type="number"
                  placeholder="Interest rate %"
                  value={debt.rate}
                  onChange={(e) => handleInputChange(i, 'rate', +e.target.value)}
                />
              </div>
            ))}
          </div>

          {debts.length < maxDebts && !expanded && (
            <div>
              <button
                onClick={() => {
                  const additional = Array(maxDebts - debts.length).fill({ name: '', balance: '', payment: '', rate: '' });
                  setDebts([...debts, ...additional]);
                  setExpanded(true);
                }}
                className="text-blue-600 underline text-sm "
              >
                Show more input fields
              </button>
            </div>
          )}

          <hr className="my-4" />

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Extra Payments</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <input
                className="p-2 border rounded"
                type="number"
                placeholder="$ per month"
                value={extraPayments.perMonth}
                onChange={(e) => handleExtraChange('perMonth', +e.target.value)}
              />
              <input
                className="p-2 border rounded"
                type="number"
                placeholder="$ per year"
                value={extraPayments.perYear}
                onChange={(e) => handleExtraChange('perYear', +e.target.value)}
              />
              <input
                className="p-2 border rounded"
                type="number"
                placeholder="$ one-time"
                value={extraPayments.oneTime}
                onChange={(e) => handleExtraChange('oneTime', +e.target.value)}
              />
              <input
                className="p-2 border rounded"
                type="number"
                placeholder="One-time month"
                value={extraPayments.oneTimeMonth}
                onChange={(e) => handleExtraChange('oneTimeMonth', +e.target.value)}
              />
            </div>
          </div>

          <hr className="my-4" />

          <div className="space-y-2 text-xs">
            <p className="font-medium">Fixed total monthly payment?</p>
            <div className="flex gap-4">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  checked={fixedPayment}
                  onChange={() => setFixedPayment(true)}
                />
                Yes
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  checked={!fixedPayment}
                  onChange={() => setFixedPayment(false)}
                />
                No
              </label>
            </div>
            <p className="text-gray-600">
              If "Yes", payments from paid-off debts will be applied to remaining ones.
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              disabled={loading}
              className={`bg-green-600 text-white px-5 py-1.5 rounded hover:bg-green-700 text-sm ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={handleCalculate}
            >
              {loading ? 'Calculating...' : 'Calculate'}
            </button>
            <button
              className="bg-gray-400 text-white px-5 py-1.5 rounded hover:bg-gray-500 text-sm"
              onClick={clearAll}
            >
              Clear
            </button>
          </div>

          {error && (
            <p className="mt-4 text-red-600 text-sm">{error}</p>
          )}

        {result && (
  <div className="mt-6 p-4 bg-gray-100 rounded text-sm">
    <h3 className="font-semibold mb-2">Calculation Results</h3>
    <p><strong>Total months to pay off:</strong> {result.months}</p>
    <p><strong>Total interest paid:</strong> ${result.total_interest_paid.toFixed(2)}</p>
    <h4 className="mt-4 font-semibold">Interest Paid Per Debt</h4>
    <ul className="list-disc ml-6">
      {result.debts.map((debt, index) => (
        <li key={index}>
          {debt.name}: ${debt.total_interest_paid.toFixed(2)}
        </li>
      ))}
    </ul>
  </div>
)}



        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Debt Payoff Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li>Enter your debts with balance, payment, and interest rate.</li>
                <li>Add any extra payments you can make monthly, yearly, or one-time.</li>
                <li>Choose if you want fixed total monthly payment (reallocating payments from paid-off debts).</li>
                <li>Click "Calculate" to see your payoff plan summary.</li>
                <li>Use "Clear" to reset the form.</li>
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
}
