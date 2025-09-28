'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import axios from 'axios';

export default function CurrencyCalculator() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [showPopularOnly, setShowPopularOnly] = useState(true);
  const [customRate, setCustomRate] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [liveResult, setLiveResult] = useState('');
  const [customResult, setCustomResult] = useState('');

  const handleLiveCalculate = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/convert', {
        amount,
        fromCurrency,
        toCurrency,
        customRate: ''
      });
      setLiveResult(res.data.convertedAmount);
    } catch (error) {
      console.error('Error calculating live conversion:', error);
    }
  };

  const handleCustomCalculate = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/convert', {
        amount: customAmount,
        fromCurrency: 'A',
        toCurrency: 'B',
        customRate
      });
      setCustomResult(res.data.convertedAmount);
    } catch (error) {
      console.error('Error calculating custom conversion:', error);
    }
  };

  return (
    <FinancialLayout>
      <div className='flex-1 space-y-4 -ml-96'>
        <div className="max-w-xl mx-auto p-4 text-black w-80 bg-white shadow-md rounded">
          <h2 className="text-lg font-bold mb-4">Currency Exchange Calculator</h2>
          <div className="mb-8">
            <h3 className="text-base font-semibold mb-2">With Live Exchange Rate</h3>
            <div className="mb-2">
              <label className="block mb-1">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <div className="mb-2">
              <label className="block mb-1">From</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="USD">USD: United States Dollar</option>
                <option value="EUR">EUR: Euro</option>
              </select>
            </div>
            <div className="mb-2">
              <label className="block mb-1">To</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="EUR">EUR: Euro</option>
                <option value="USD">USD: United States Dollar</option>
              </select>
            </div>
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                checked={showPopularOnly}
                onChange={() => setShowPopularOnly(!showPopularOnly)}
                className="mr-2"
              />
              <label>Show most popular currencies only</label>
            </div>
            <div className="flex gap-2">
              <button onClick={handleLiveCalculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
              <button onClick={() => { setAmount(''); setLiveResult(''); }} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded">Clear</button>
            </div>
            {liveResult && <p className="mt-2 font-semibold">Converted Amount: {liveResult}</p>}
          </div>
        </div>

        <div className='max-w-xl mx-auto p-4 text-black w-80 bg-white shadow-md rounded'>
          <h3 className="text-base font-semibold mb-2">Customized Currency Exchange Rate</h3>
          <div className="mb-2 flex items-center">
            <label className="block w-2/3 mr-2">Exchange rate for currency A/B</label>
            <input
              type="number"
              value={customRate}
              onChange={(e) => setCustomRate(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Amount to exchange</label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div className="flex gap-2">
            <button onClick={handleCustomCalculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
            <button onClick={() => { setCustomRate(''); setCustomAmount(''); setCustomResult(''); }} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded">Clear</button>
          </div>
          {customResult && <p className="mt-2 font-semibold">Converted Amount: {customResult}</p>}
        </div>
      </div>
    </FinancialLayout>
  );
}
