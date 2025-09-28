'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function BusinessLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [compound, setCompound] = useState('Monthly');
  const [termYears, setTermYears] = useState('');
  const [termMonths, setTermMonths] = useState('');
  const [payback, setPayback] = useState('Every Month');
  const [originationFee, setOriginationFee] = useState('');
  const [docFee, setDocFee] = useState('');
  const [otherFee, setOtherFee] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const calculateLoan = async () => {
    setError(null);
    setResult(null);

    const payload = {
      loanAmount,
      interestRate,
      compound,
      termYears,
      termMonths,
      payback,
      originationFee,
      docFee,
      otherFee
    };

    try {
      const res = await fetch('http://localhost:5000/api/calculate-loan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      setResult(data);
    } catch (e) {
      setError('Server error: ' + e.message);
    }
  };

  const clearForm = () => {
    setLoanAmount('');
    setInterestRate('');
    setCompound('Monthly');
    setTermYears('');
    setTermMonths('');
    setPayback('Every Month');
    setOriginationFee('');
    setDocFee('');
    setOtherFee('');
    setResult(null);
    setError(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96">
        <div className="max-w-3xl w-80 mx-auto bg-white text-black p-4 rounded shadow-sm">
          <h2 className="text-lg font-bold mb-2">Business Loan Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>
          <p className="text-sm mb-4 text-gray-700">
            Calculate your business loan's monthly payments, total interest, and APR based on fees.
          </p>

          <div className="gap-4">
            <label>
              Loan amount
              <input type="text" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} className="border p-1 w-full mt-1" placeholder="$" />
            </label>

            <label>
              Interest rate
              <input type="text" value={interestRate} onChange={e => setInterestRate(e.target.value)} className="border p-1 w-full mt-1" placeholder="%" />
            </label>

            <label>
              Compound
              <select value={compound} onChange={e => setCompound(e.target.value)} className="border p-1 w-full mt-1">
                <option value="Monthly">Monthly (APR)</option>
                <option value="Annually">Annually</option>
              </select>
            </label>

            <div className="flex gap-2">
              <label className="flex-1">
                Loan term (years)
                <input type="text" value={termYears} onChange={e => setTermYears(e.target.value)} className="border p-1 w-full mt-1" />
              </label>
              <label className="flex-1">
                Loan term (months)
                <input type="text" value={termMonths} onChange={e => setTermMonths(e.target.value)} className="border p-1 w-full mt-1" />
              </label>
            </div>

            <label>
              Pay back
              <select value={payback} onChange={e => setPayback(e.target.value)} className="border p-1 w-full mt-1">
                <option>Every Month</option>
              </select>
            </label>

            <label>
              Origination fee (%)
              <input type="text" value={originationFee} onChange={e => setOriginationFee(e.target.value)} className="border p-1 w-full mt-1" />
            </label>

            <label>
              Documentation fee
              <input type="text" value={docFee} onChange={e => setDocFee(e.target.value)} className="border p-1 w-full mt-1" placeholder="$" />
            </label>

            <label>
              Other fees
              <input type="text" value={otherFee} onChange={e => setOtherFee(e.target.value)} className="border p-1 w-full mt-1" placeholder="$" />
            </label>
          </div>

          <div className="mt-4 flex gap-2">
            <button onClick={calculateLoan} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">Calculate</button>
            <button onClick={clearForm} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Clear</button>
          </div>

          {error && (
            <p className="mt-4 text-red-600 font-semibold">{error}</p>
          )}

          {result && (
            <div className="mt-6 border-t pt-4 text-sm text-gray-800">
              <h3 className="text-lg font-semibold text-green-700 mb-2">Result</h3>
              <p><strong>Payback every month:</strong> ${result.payment}</p>
              <p><strong>Total of {((parseFloat(termYears) * 12) + parseFloat(termMonths || 0))} loan payments:</strong> ${result.totalPayment}</p>
              <p><strong>Interest:</strong> ${result.interest}</p>
              <p><strong>Interest + fee:</strong> ${result.totalWithFees}</p>
              <p><strong>Real rate (APR):</strong> {result.aprRate}%</p>
            </div>
          )}
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Business Loan Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Enter the total loan amount you wish to borrow for your business.</li>
                <li>Input the annual interest rate (e.g., 7.5%).</li>
                <li>Select the loan term in years (e.g., 5 years).</li>
                <li>Choose the repayment frequency (Monthly, Quarterly, or Yearly).</li>
                <li>Click "Calculate" to see:
                  <ul className="list-disc pl-5 mt-1">
                    <li>Your periodic payment amount.</li>
                    <li>Total repayment over the loan term.</li>
                    <li>Total interest paid.</li>
                    <li>Annual Percentage Rate (APR), if applicable.</li>
                  </ul>
                </li>
                <li>Use the "Clear" button to reset the inputs.</li>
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
