'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';

export default function MortgagePayoffCalculator() {
  const [inputs, setInputs] = useState({
    originalLoanAmount: 400000,
    originalLoanTerm: 30,
    interestRate: 6,
    remainingTermYears: 25,
    remainingTermMonths: 0,
    extraMonthly: 500,
    extraYearly: 0,
    extraOneTime: 0,
    repaymentOption: 'extra',
  });

  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: type === 'radio' ? value : parseFloat(value) || 0,
    }));
  };

  const calculate = async () => {
    try {
      const res = await fetch('http://127.0.0.1:5000/api/mortgage-payoff', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs),
      });

      if (!res.ok) {
        throw new Error('API error');
      }

      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error('Calculation failed:', error);
    }
  };

  const clearInputs = () => {
    setInputs({
      originalLoanAmount: 400000,
      originalLoanTerm: 30,
      interestRate: 6,
      remainingTermYears: 25,
      remainingTermMonths: 0,
      extraMonthly: 500,
      extraYearly: 0,
      extraOneTime: 0,
      repaymentOption: 'extra',
    });
    setResults(null);
  };

  return (
    <FinancialLayout>
      <div className="p-4 max-w-xl mx-auto bg-white rounded shadow">
        <h1 className="text-lg font-bold mb-4">Mortgage Payoff Calculator</h1>

        <div className="space-y-3">
          {[
            ['Original loan amount', 'originalLoanAmount'],
            ['Original loan term (years)', 'originalLoanTerm'],
            ['Interest rate (%)', 'interestRate'],
            ['Remaining years', 'remainingTermYears'],
            ['Remaining months', 'remainingTermMonths'],
            ['Extra monthly payment ($)', 'extraMonthly'],
            ['Extra yearly payment ($)', 'extraYearly'],
            ['One-time extra payment ($)', 'extraOneTime'],
          ].map(([label, name]) => (
            <div key={name}>
              <label className="block font-medium">{label}</label>
              <input
                type="number"
                name={name}
                value={inputs[name]}
                onChange={handleChange}
                className="w-full px-2 py-1 border rounded"
              />
            </div>
          ))}

          <div>
            <label className="block font-medium">Repayment Option</label>
            <div className="space-x-2">
              <label>
                <input
                  type="radio"
                  name="repaymentOption"
                  value="extra"
                  checked={inputs.repaymentOption === 'extra'}
                  onChange={handleChange}
                />{' '}
                Repayment with extra payments
              </label>
              <label>
                <input
                  type="radio"
                  name="repaymentOption"
                  value="payback"
                  checked={inputs.repaymentOption === 'payback'}
                  onChange={handleChange}
                />{' '}
                Payback Altogether
              </label>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={calculate}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Calculate
            </button>
            <button
              onClick={clearInputs}
              className="w-full bg-gray-400 text-white py-2 rounded hover:bg-gray-500"
            >
              Clear
            </button>
          </div>
        </div>

        {results && (
          <div className="mt-6 p-4 border-t text-sm">
            <h2 className="text-green-700 font-semibold">
              Payoff in {results.payoffYears} years and {results.payoffMonths} months
            </h2>
            <p className="mt-2">
              By paying <strong>${inputs.extraMonthly}</strong> extra per month, you'll save{' '}
              <strong>${results.totalInterestSaved}</strong> in interest and pay off your loan{' '}
              <strong>{Math.floor(results.monthsSaved / 12)} years and {results.monthsSaved % 12} months</strong> earlier.
            </p>
          </div>
        )}
      </div>
    </FinancialLayout>
  );
}
