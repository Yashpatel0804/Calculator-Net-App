'use client'
import { useState } from 'react'
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function BusinessLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [loanTermYears, setLoanTermYears] = useState('')
  const [loanTermMonths, setLoanTermMonths] = useState('')
  const [startMonth, setStartMonth] = useState('May')
  const [startYear, setStartYear] = useState('2025')
  const [includeFees, setIncludeFees] = useState(false)
  const [originationFee, setOriginationFee] = useState('')
  const [originationFeeType, setOriginationFeeType] = useState('%')
  const [feePaymentType, setFeePaymentType] = useState('deducted')
  const [insurance, setInsurance] = useState('')
  const [result, setResult] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const monthsMap = {
    January: 0, February: 1, March: 2, April: 3, May: 4, June: 5,
    July: 6, August: 7, September: 8, October: 9, November: 10, December: 11
  }

  const handleCalculate = async () => {
    try {
      const data = {
        loanAmount,
        interestRate,
        loanTermYears,
        loanTermMonths,
        startMonth,
        startYear,
        includeFees,
        originationFee,
        originationFeeType,
        feePaymentType,
        insurance,
      };

      const response = await fetch('http://localhost:5000/api/personal-loan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || `Server error: ${response.status}`);
      }

      const resultData = await response.json();
      setResult(resultData);

    } catch (error) {
      setResult(null);
      alert(`Error calculating loan: ${error.message}`);
    }
  };

  const handleClear = () => {
    setLoanAmount('')
    setInterestRate('')
    setLoanTermYears('')
    setLoanTermMonths('')
    setStartMonth('May')
    setStartYear('2025')
    setIncludeFees(false)
    setOriginationFee('')
    setOriginationFeeType('%')
    setFeePaymentType('deducted')
    setInsurance('')
    setResult(null)
  }

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96">
        <div className="max-w-md w-80 mx-auto p-4  rounded bg-white text-black shadow">
          <h2 className="text-lg font-bold mb-4">
            Personal Loan Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="space-y-3">
            <div>
              <label>Loan amount</label>
              <input type="text" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} className="w-full border p-1" />
            </div>

            <div>
              <label>Interest rate (%)</label>
              <input type="text" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} className="w-full border p-1" />
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <label>Loan term (years)</label>
                <input type="text" value={loanTermYears} onChange={(e) => setLoanTermYears(e.target.value)} className="w-full border p-1" />
              </div>
              <div className="flex-1">
                <label>(months)</label>
                <input type="text" value={loanTermMonths} onChange={(e) => setLoanTermMonths(e.target.value)} className="w-full border p-1" />
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <label>Start month</label>
                <select value={startMonth} onChange={(e) => setStartMonth(e.target.value)} className="w-full border p-1">
                  {Object.keys(monthsMap).map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label>Year</label>
                <input type="text" value={startYear} onChange={(e) => setStartYear(e.target.value)} className="w-full border p-1" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" checked={includeFees} onChange={() => setIncludeFees(!includeFees)} />
              <label>Include fee and insurance below</label>
            </div>

            {includeFees && (
              <div className="border p-2 rounded bg-gray-50">
                <div className="flex items-center gap-2">
                  <label>Origination fee</label>
                  <input type="text" value={originationFee} onChange={(e) => setOriginationFee(e.target.value)} className="w-20 border p-1" />
                  <select value={originationFeeType} onChange={(e) => setOriginationFeeType(e.target.value)} className="border p-1">
                    <option value="%">%</option>
                    <option value="$">$</option>
                  </select>
                </div>

                <div className="mt-2">
                  <label className="block mb-1">To be</label>
                  <label className="mr-4">
                    <input type="radio" name="feePayment" checked={feePaymentType === 'deducted'} onChange={() => setFeePaymentType('deducted')} />
                    {' '}deducted from loan
                  </label>
                  <label>
                    <input type="radio" name="feePayment" checked={feePaymentType === 'upfront'} onChange={() => setFeePaymentType('upfront')} />
                    {' '}paid upfront
                  </label>
                </div>

                <div className="mt-2">
                  <label>Insurance ($/month)</label>
                  <input type="text" value={insurance} onChange={(e) => setInsurance(e.target.value)} className="w-full border p-1" />
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-4">
              <button onClick={handleCalculate} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                Calculate
              </button>
              <button onClick={handleClear} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
                Clear
              </button>
            </div>

            {result && (
              <div className="mt-4 p-3 border rounded bg-green-50 text-sm">
                <p><strong>Monthly pay:</strong> ${result.monthlyPayment}</p>
                {result.showExtra && (
                  <>
                    <p><strong>Cash received:</strong> ${result.cashReceived}</p>
                  </>
                )}
                <p><strong>Total of {loanTermYears * 12 + parseInt(loanTermMonths || 0)} loan payments:</strong> ${result.totalPayments}</p>
                <p><strong>Total interest:</strong> ${result.totalInterest}</p>
                {result.showExtra && (
                  <>
                    <p><strong>Origination fee:</strong> ${result.feeAmount}</p>
                    <p><strong>Cost of loan:</strong> ${result.costOfLoan}</p>
                    <p><strong>APR:</strong> {result.apr}%</p>
                  </>
                )}
                <p><strong>Payoff date:</strong> {result.payoffDate}</p>
              </div>
            )}
          </div>
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-bold mb-4">About this Calculator</Dialog.Title>
              <p>This personal loan calculator estimates your monthly payment, total interest, fees, and payoff date based on your inputs.</p>
              <button onClick={() => setIsModalOpen(false)} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </FinancialLayout>
  )
}
