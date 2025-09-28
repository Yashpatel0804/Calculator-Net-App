'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import axios from 'axios';

export default function AutoLeaseCalculator() {
  const [tab, setTab] = useState('rate');

  // Shared state
  const [assetValue, setAssetValue] = useState('20000');
  const [residualValue, setResidualValue] = useState('8000');
  const [leaseYears, setLeaseYears] = useState('3');
  const [leaseMonths, setLeaseMonths] = useState('0');

  // Fixed Rate
  const [interestRate, setInterestRate] = useState('6');
  const [fixedRateResult, setFixedRateResult] = useState(null);

  // Fixed Pay
  const [monthlyPayment, setMonthlyPayment] = useState('400');
  const [fixedPayResult, setFixedPayResult] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fixed Rate calculation - Corrected formula for monthly lease payment
  const handleFixedRate = () => {
    const P = parseFloat(assetValue) - parseFloat(residualValue); // Depreciation amount financed
    const rAnnual = parseFloat(interestRate) / 100;
    const n = parseInt(leaseYears) * 12 + parseInt(leaseMonths);

    if (n <= 0) {
      alert("Please enter a valid lease term.");
      return;
    }

    // Calculate monthly interest rate (money factor) = APR / 2400 (typical for leases)
    // or use rMonthly = rAnnual / 12 / 100 if you want a simple interest approach.
    // We'll use monthly interest rate r = APR / 12 / 100 here for simplicity:
    const rMonthly = rAnnual / 12;

    // Lease payment formula:
    // Monthly Payment = Depreciation Fee + Finance Fee
    // Depreciation Fee = (Asset Value - Residual Value) / Lease Term (months)
    // Finance Fee = (Asset Value + Residual Value) * Monthly Interest Rate

    const depreciationFee = P / n;
    const financeFee = (parseFloat(assetValue) + parseFloat(residualValue)) * rMonthly;

    const monthly = depreciationFee + financeFee;
    const total = monthly * n;
    const interest = total - P;

    setFixedRateResult({
      monthly: monthly.toFixed(2),
      total: total.toFixed(2),
      interest: interest.toFixed(2),
    });
  };

  // Fixed Pay calculation - existing binary search to find interest rate from fixed payment
  const handleFixedPay = () => {
    const P = parseFloat(assetValue) - parseFloat(residualValue);
    const n = parseInt(leaseYears) * 12 + parseInt(leaseMonths);
    const PMT = parseFloat(monthlyPayment);

    if (n <= 0) {
      alert("Please enter a valid lease term.");
      return;
    }

    let low = 0, high = 1, guessRate = 0;
    for (let i = 0; i < 100; i++) {
      guessRate = (low + high) / 2;
      const calcPMT = (P * guessRate) / (1 - Math.pow(1 + guessRate, -n));
      if (calcPMT > PMT) {
        high = guessRate;
      } else {
        low = guessRate;
      }
    }

    const rMonthly = guessRate;
    const rAnnual = rMonthly * 12 * 100;
    const total = PMT * n;
    const interest = total - P;

    setFixedPayResult({
      rate: rAnnual.toFixed(3),
      total: total.toFixed(2),
      interest: interest.toFixed(2),
    });
  };

  const handleClear = () => {
    setAssetValue('20000');
    setResidualValue('8000');
    setLeaseYears('3');
    setLeaseMonths('0');
    setInterestRate('6');
    setMonthlyPayment('400');
    setFixedRateResult(null);
    setFixedPayResult(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96">
        <div className="p-6 text-black w-80 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
          <h1 className="text-lg font-semibold mb-4">
            Lease Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <Info className="w-5 h-5" />
            </button>
          </h1>

          <div className="flex space-x-2">
            <button
              onClick={() => setTab('rate')}
              className={`px-4 py-2 rounded ${tab === 'rate' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Fixed Rate
            </button>
            <button
              onClick={() => setTab('pay')}
              className={`px-4 py-2 rounded ${tab === 'pay' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Fixed Pay
            </button>
          </div>

          {/* Shared inputs */}
          <div>
            <label>Asset Value ($):</label>
            <input
              className="border w-full p-1"
              type="number"
              min="0"
              value={assetValue}
              onChange={(e) => setAssetValue(e.target.value)}
            />
          </div>
          <div>
            <label>Residual Value ($):</label>
            <input
              className="border w-full p-1"
              type="number"
              min="0"
              value={residualValue}
              onChange={(e) => setResidualValue(e.target.value)}
            />
          </div>
          <div className="flex space-x-2">
            <div>
              <label>Lease Term (years):</label>
              <input
                className="border w-full p-1"
                type="number"
                min="0"
                value={leaseYears}
                onChange={(e) => setLeaseYears(e.target.value)}
              />
            </div>
            <div>
              <label>Months:</label>
              <input
                className="border w-full p-1"
                type="number"
                min="0"
                max="11"
                value={leaseMonths}
                onChange={(e) => setLeaseMonths(e.target.value)}
              />
            </div>
          </div>

          {/* Tab-specific input */}
          {tab === 'rate' ? (
            <>
              <div>
                <label>Interest Rate (%):</label>
                <input
                  className="border w-full p-1"
                  type="number"
                  min="0"
                  step="0.01"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                />
              </div>
              <div className="flex space-x-2 mt-2">
                <button
                  onClick={handleFixedRate}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
                >
                  Calculate
                </button>
                <button
                  onClick={handleClear}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded"
                >
                  Clear
                </button>
              </div>

              {fixedRateResult && (
                <div className="bg-green-100 p-4 mt-4 rounded">
                  <p><strong>Monthly Payment:</strong> ${fixedRateResult.monthly}</p>
                  <p><strong>Total Payment:</strong> ${fixedRateResult.total}</p>
                  <p><strong>Total Interest:</strong> ${fixedRateResult.interest}</p>
                </div>
              )}
            </>
          ) : (
            <>
              <div>
                <label>Monthly Payment ($):</label>
                <input
                  className="border w-full p-1"
                  type="number"
                  min="0"
                  value={monthlyPayment}
                  onChange={(e) => setMonthlyPayment(e.target.value)}
                />
              </div>
              <div className="flex space-x-2 mt-2">
                <button
                  onClick={handleFixedPay}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
                >
                  Calculate
                </button>
                <button
                  onClick={handleClear}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded"
                >
                  Clear
                </button>
              </div>
              {fixedPayResult && (
                <div className="bg-green-100 p-4 mt-4 rounded">
                  <p><strong>Interest/Return Rate:</strong> {fixedPayResult.rate}%</p>
                  <p><strong>Total of {parseInt(leaseYears) * 12 + parseInt(leaseMonths)} Monthly Payments:</strong> ${fixedPayResult.total}</p>
                  <p><strong>Total Interest:</strong> ${fixedPayResult.interest}</p>
                </div>
              )}
            </>
          )}

          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
                <Dialog.Title className="text-lg font-semibold mb-2">How to Use Lease Calculator</Dialog.Title>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Enter the vehicle's asset value and residual value.</li>
                  <li>Specify the lease term in years and months.</li>
                  <li>Choose between "Fixed Rate" or "Fixed Pay" tab.</li>
                  <li>
                    In "Fixed Rate," input the interest rate to calculate monthly payments.
                  </li>
                  <li>
                    In "Fixed Pay," input your desired monthly payment to estimate the implied interest rate.
                  </li>
                  <li>Click "Calculate" to see results.</li>
                  <li>Use "Clear" to reset all fields.</li>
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
      </div>
    </FinancialLayout>
  );
}
