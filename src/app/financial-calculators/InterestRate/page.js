'use client'
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Dialog } from "@headlessui/react";
import { Info } from "lucide-react";

export default function InterestRateCalculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [loanYears, setLoanYears] = useState('');
  const [loanMonths, setLoanMonths] = useState('');
  const [monthlyPayment, setMonthlyPayment] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCalculate = async () => {
    const response = await fetch('http://localhost:5000/api/interest-rate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        loanAmount,
        loanYears,
        loanMonths,
        monthlyPayment
      })
    });

    if (response.ok) {
      const result = await response.json();
      setInterestRate(result.interestRate);
    } else {
      alert("Error calculating interest rate");
    }
  }

  const handleClear = () => {
    setLoanAmount('');
    setLoanYears('');
    setLoanMonths('');
    setMonthlyPayment('');
    setInterestRate('');
  }

  const handlePrint = () => {
    window.print();
  }

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-12">
        <div className="max-w-sm mx-auto p-4 w-80 bg-white text-black">
          <h1 className="text-lg font-semibold mb-4">
            Interest Rate Calculator
            <button onClick={() => setIsModalOpen(true)}>
              <Info className="w-5 h-5 text-red-500 ml-2 hover:text-red-600" />
            </button>
          </h1>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Loan Amount</label>
              <input
                type="text"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="$32,000"
                className="w-full border px-2 py-1"
              />
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-sm font-medium">Loan Term (Years)</label>
                <input
                  type="number"
                  value={loanYears}
                  onChange={(e) => setLoanYears(e.target.value)}
                  placeholder="3"
                  className="w-full border px-2 py-1"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">Loan Term (Months)</label>
                <input
                  type="number"
                  value={loanMonths}
                  onChange={(e) => setLoanMonths(e.target.value)}
                  placeholder="0"
                  className="w-full border px-2 py-1"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Monthly Payment</label>
              <input
                type="text"
                value={monthlyPayment}
                onChange={(e) => setMonthlyPayment(e.target.value)}
                placeholder="$960"
                className="w-full border px-2 py-1"
              />
            </div>

            {/* Display the calculated interest rate */}
            <div>
              <label className="block text-sm font-medium">Interest Rate</label>
              <input
                type="text"
                value={interestRate ? `${interestRate}%` : 'N/A'}
                readOnly
                className="w-full border px-2 py-1 bg-gray-100"
              />
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={handleCalculate}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Calculate
              </button>
              <button
                onClick={handleClear}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Clear
              </button>
              <button
                onClick={handlePrint}
                className="text-blue-600 px-4 py-2 rounded"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use the Interest Rate Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Enter the total loan amount you plan to borrow.</li>
              <li>Specify the loan term in years and months.</li>
              <li>Input your expected monthly payment amount.</li>
              <li>Click "Calculate" to estimate the interest rate based on your inputs.</li>
              <li>Use "Clear" to reset all fields and start over.</li>
              <li>Select "Print" to save or share your interest rate calculation.</li>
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
