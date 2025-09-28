'use client';

import React, { useState } from 'react';
import FinancialLayout from "@/components/FinancialLayout";

const RefinanceCalculator = () => {
  const defaultValues = {
    currentLoanAmount: 250000,
    currentMonthlyPayment: 1800,
    currentInterestRate: 7,
    remainingTermMonths: 285,
    newLoanTermYears: 20,
    newInterestRate: 6.329,
    points: 0,
    costs: 6500,
  };

  const [inputs, setInputs] = useState({ ...defaultValues });
  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value === '' ? '' : parseFloat(value) || 0 }));
  };

  const calculateRefinance = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/calculate_refinance', {  // Ensure URL is correct
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error during fetch:', error);
    }
  };

  const clearForm = () => {
    setInputs({ ...defaultValues });
    setResults(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-12">
        <div className="text-black bg-white w-96 p-5 mb-10 font-sans">
          <h2 className="text-xl font-bold mb-4">Refinance Calculator</h2>

          {/* Form Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Current Loan</h3>
              <input
                name="currentLoanAmount"
                type="number"
                value={inputs.currentLoanAmount}
                onChange={handleChange}
                placeholder="Loan Amount ($)"
                className="w-full mb-2 p-2 border"
              />
              <input
                name="currentMonthlyPayment"
                type="number"
                value={inputs.currentMonthlyPayment}
                onChange={handleChange}
                placeholder="Monthly Payment"
                className="w-full mb-2 p-2 border"
              />
              <input
                name="currentInterestRate"
                type="number"
                value={inputs.currentInterestRate}
                onChange={handleChange}
                placeholder="Interest Rate (%)"
                className="w-full mb-2 p-2 border"
              />
              <input
                name="remainingTermMonths"
                type="number"
                value={inputs.remainingTermMonths}
                onChange={handleChange}
                placeholder="Remaining Term (months)"
                className="w-full mb-2 p-2 border"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">New Loan</h3>
              <input
                name="newLoanTermYears"
                type="number"
                value={inputs.newLoanTermYears}
                onChange={handleChange}
                placeholder="Loan Term (years)"
                className="w-full mb-2 p-2 border"
              />
              <input
                name="newInterestRate"
                type="number"
                value={inputs.newInterestRate}
                onChange={handleChange}
                placeholder="Interest Rate (%)"
                className="w-full mb-2 p-2 border"
              />
              <input
                name="points"
                type="number"
                value={inputs.points}
                onChange={handleChange}
                placeholder="Points (%)"
                className="w-full mb-2 p-2 border"
              />
              <input
                name="costs"
                type="number"
                value={inputs.costs}
                onChange={handleChange}
                placeholder="Costs ($)"
                className="w-full mb-2 p-2 border"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 space-x-3">
            <button
              onClick={calculateRefinance}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Calculate
            </button>
            <button
              onClick={clearForm}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Clear
            </button>
          </div>

          {/* Results */}
          {results && (
            <div className="mt-6 ">
              <h3 className="text-sm font-semibold">Results</h3>
              <p><strong>New Monthly Payment:</strong> ${results.newMonthlyPayment}</p>
              <p><strong>Monthly Savings:</strong> ${results.savingsPerMonth}</p>
              <p><strong>Loan Paid Off:</strong> {results.monthsFaster} months faster</p>
              <p><strong>Lifetime Savings:</strong> ${results.lifetimeSavings}</p>
              <p><strong>Upfront Cost:</strong> ${inputs.costs}</p>
              <p><strong>Break-even Point:</strong> {results.breakEven} months</p>

              {/* Financial Layout Table */}
              <table className="w-full text-[12px] text-base border-collapse">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="p-2 border">Item</th>
                    <th className="p-2 border">Current Loan</th>
                    <th className="p-2 border">New Loan</th>
                    <th className="p-2 border">Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Table content as before */}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
};

export default RefinanceCalculator;
