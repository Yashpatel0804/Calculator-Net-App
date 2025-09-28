'use client';

import { useState } from 'react';
import FinancialLayout from "@/components/FinancialLayout";

export default function AmortizationCalculator() {
  const [inputs, setInputs] = useState({
    loanAmount: 200000,
    loanTermYears: 15,
    loanTermMonths: 0,
    interestRate: 6,
  });

  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const calculate = async () => {
    if ((inputs.loanTermYears * 12 + inputs.loanTermMonths) === 0) {
      alert("Loan term must be at least 1 month");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/amortization", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });

      const result = await response.json();

      if (result.error) {
        alert(result.error);
        setResults(null);
      } else {
        setResults(result);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Could not connect to backend");
      setResults(null);
    }
  };

  const handleClear = () => {
    setInputs({
      loanAmount: 200000,
      loanTermYears: 15,
      loanTermMonths: 0,
      interestRate: 6,
    });
    setResults(null);
  };

  return (
    <FinancialLayout>
      <div className="max-w-sm mx-auto p-4 bg-white shadow rounded">
        <h2 className="text-xl font-bold mb-4">Amortization Calculator</h2>

        <div className="mb-4">
          <label>Loan Amount</label>
          <input
            type="number"
            name="loanAmount"
            value={inputs.loanAmount}
            onChange={handleChange}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        <div className="mb-4">
          <label>Loan Term</label>
          <div className="flex gap-2 mt-1">
            <input
              type="number"
              name="loanTermYears"
              value={inputs.loanTermYears}
              onChange={handleChange}
              className="w-1/2 border p-2 rounded"
              placeholder="Years"
            />
            <input
              type="number"
              name="loanTermMonths"
              value={inputs.loanTermMonths}
              onChange={handleChange}
              className="w-1/2 border p-2 rounded"
              placeholder="Months"
            />
          </div>
        </div>

        <div className="mb-4">
          <label>Interest Rate (%)</label>
          <input
            type="number"
            name="interestRate"
            step="0.01"
            value={inputs.interestRate}
            onChange={handleChange}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={calculate}
            className="w-1/2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Calculate
          </button>
          <button
            onClick={handleClear}
            className="w-1/2 bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
          >
            Clear
          </button>
        </div>

        {results && (
          <div className="mt-6 bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">Results</h3>
            <p>Monthly Payment: ₹{results.monthlyPayment}</p>
            <p>Total Payment: ₹{results.totalPayment}</p>
            <p>Total Interest: ₹{results.totalInterest}</p>
          </div>
        )}
      </div>
    </FinancialLayout>
  );
}
