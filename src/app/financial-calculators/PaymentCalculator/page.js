'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import axios from 'axios';

export default function LoanCalculator() {
  const [tab, setTab] = useState('fixedPayments');

  // Input states
  const [loanAmount, setLoanAmount] = useState('');
  const [monthlyPay, setMonthlyPay] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTerm, setLoanTerm] = useState('');

  const [result, setResult] = useState('');

  const handleCalculate = async () => {
    try {
      if (tab === 'fixedPayments') {
        const response = await axios.post('http://127.0.0.1:5000/loan-calculator/fixed-payments', {
          loan_amount: parseFloat(loanAmount),
          monthly_payment: parseFloat(monthlyPay),
          interest_rate: parseFloat(interestRate),
        });
        setResult(`Loan Term: ${response.data.loan_term_years} years`);
      } else {
        const response = await axios.post('http://127.0.0.1:5000/loan-calculator/fixed-term', {
          loan_amount: parseFloat(loanAmount),
          interest_rate: parseFloat(interestRate),
          loan_term_years: parseFloat(loanTerm),
        });
        setResult(`Monthly Payment: $${response.data.monthly_payment}`);
      }
    } catch (error) {
      setResult('Error in calculation. Check your inputs.');
    }
  };

  const handleClear = () => {
    setLoanAmount('');
    setMonthlyPay('');
    setInterestRate('');
    setLoanTerm('');
    setResult('');
  };

  return (
    <FinancialLayout>
      <div className='flex-1 space-y-4 -ml-96'>
        <div className="max-w-md text-black bg-white w-72 mx-auto p-4 rounded shadow">
          <h1 className="text-lg font-bold mb-4">Loan Payment Calculator</h1>
          <div className="flex border-b mb-4">
            <button
              className={`px-4 py-2 text-sm font-bold ${tab === 'fixedPayments' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
              onClick={() => setTab('fixedPayments')}
            >
              Fixed Payments
            </button>
            <button
              className={`px-4 py-2 text-sm font-bold ${tab === 'fixedTerm' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
              onClick={() => setTab('fixedTerm')}
            >
              Fixed Term
            </button>
          </div>

          {tab === 'fixedPayments' ? (
            <>
              <div className="mb-4">
                <label className="block mb-1">Loan Amount</label>
                <input type="text" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} placeholder="$200000" className="w-full border p-2" />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Monthly Pay</label>
                <input type="text" value={monthlyPay} onChange={e => setMonthlyPay(e.target.value)} placeholder="$2000" className="w-full border p-2" />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Interest Rate (%)</label>
                <input type="text" value={interestRate} onChange={e => setInterestRate(e.target.value)} placeholder="6" className="w-full border p-2" />
              </div>
            </>
          ) : (
            <>
              <div className="mb-4">
                <label className="block mb-1">Loan Amount</label>
                <input type="text" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} placeholder="$200000" className="w-full border p-2" />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Loan Term (years)</label>
                <input type="text" value={loanTerm} onChange={e => setLoanTerm(e.target.value)} placeholder="15" className="w-full border p-2" />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Interest Rate (%)</label>
                <input type="text" value={interestRate} onChange={e => setInterestRate(e.target.value)} placeholder="6" className="w-full border p-2" />
              </div>
            </>
          )}

          <div className="flex space-x-2">
            <button onClick={handleCalculate} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
            <button onClick={handleClear} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Clear</button>
          </div>

          {result && <div className="mt-4 text-green-700 font-semibold">{result}</div>}
        </div>
      </div>
    </FinancialLayout>
  );
}
