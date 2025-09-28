'use client';
import { useState } from 'react';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import FinancialLayout from '@/components/FinancialLayout';

export default function TaxCalculator() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [balance, setBalance] = useState(8000);
  const [interestRate, setInterestRate] = useState(18);
  const [monthlyPayment, setMonthlyPayment] = useState(200);
  const [payoffTime, setPayoffTime] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [paymentOption, setPaymentOption] = useState("amount");
  const [years, setYears] = useState(2);
  const [months, setMonths] = useState(0);

  const calculatePayoff = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/calculate-payoff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          balance,
          interestRate,
          monthlyPayment,
          paymentOption,
          years,
          months
        }),
      });

      if (!response.ok) throw new Error('Failed to calculate');

      const data = await response.json();

      setPayoffTime(data.payoffTime);
      setTotalInterest(data.totalInterest);
      if (paymentOption === 'timeframe') {
        setMonthlyPayment(data.monthlyPayment);
      }
    } catch (error) {
      alert('Error calculating payoff: ' + error.message);
    }
  };

  const clearPayoff = () => {
    setBalance(0);
    setInterestRate(0);
    setMonthlyPayment(0);
    setPayoffTime(null);
    setTotalInterest(null);
    setYears(0);
    setMonths(0);
    setPaymentOption('amount');
  };

  return (
    <FinancialLayout>
      <div className="space-y-6 flex -ml-12 max-w-xl mx-auto ">
        <div className="rounded-lg w-80 shadow-lg text-black bg-white p-6 border border-gray-300">
          <h2 className="text-lg font-semibold mb-4">
            Credit Card Calculator
            <button onClick={() => setIsModalOpen(true)} className="ml-2 text-red-500 hover:text-red-700">
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Credit Card Balance:</label>
              <input
                type="number"
                value={balance}
                onChange={(e) => setBalance(parseFloat(e.target.value))}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Interest Rate (%):</label>
              <input
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">How do you plan to payoff?</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="paymentOption"
                    value="amount"
                    checked={paymentOption === "amount"}
                    onChange={(e) => setPaymentOption(e.target.value)}
                  />
                  <span>Pay a certain amount</span>
                </label>

                {paymentOption === "amount" && (
                  <div className="ml-6">
                    <label className="block text-sm font-medium mb-1">Pay:</label>
                    <input
                      type="number"
                      value={monthlyPayment}
                      onChange={(e) => setMonthlyPayment(parseFloat(e.target.value))}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                    <span className="text-sm text-gray-600">per month</span>
                  </div>
                )}

                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="paymentOption"
                    value="timeframe"
                    checked={paymentOption === "timeframe"}
                    onChange={(e) => setPaymentOption(e.target.value)}
                  />
                  <span>Payoff within a certain timeframe</span>
                </label>

                {paymentOption === "timeframe" && (
                  <div className="ml-6 flex space-x-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Years</label>
                      <input
                        type="number"
                        value={years}
                        onChange={(e) => setYears(parseInt(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Months</label>
                      <input
                        type="number"
                        value={months}
                        onChange={(e) => setMonths(parseInt(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={calculatePayoff}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Calculate
              </button>
              <button
                onClick={clearPayoff}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Clear
              </button>
            </div>

            {payoffTime && (
              <div className="mt-4 space-y-2 text-sm bg-green-50 border border-green-200 p-4 rounded-md">
                <p className="text-green-800 font-semibold">
                  It will take <strong>{payoffTime}</strong> to pay off the balance.
                </p>
                <p className="text-green-800 font-semibold">
                  The total interest is <strong>${totalInterest}</strong>
                </p>
              </div>
            )}
          </div>
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Exponent Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter the total balance on your credit card (e.g., $1,000).</li>
                <li>Enter the annual interest rate (e.g., 18% APR).</li>
                <li>Input your monthly payment amount (e.g., $100).</li>
                <li>Click "Calculate" to see how long it will take to pay off your balance and the total interest paid over time.</li>
                <li>Use the "Clear" button to reset the inputs and start fresh.</li>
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
