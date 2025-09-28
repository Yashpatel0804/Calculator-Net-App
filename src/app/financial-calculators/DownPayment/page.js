"use client";

import { useState } from "react";

export default function UpfrontCashCalculator() {
  const [cashAvailable, setCashAvailable] = useState(100000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [includeClosingCosts, setIncludeClosingCosts] = useState(true);
  const [closingCostPercent, setClosingCostPercent] = useState(3);
  const [interestRate, setInterestRate] = useState(6.692);
  const [loanTerm, setLoanTerm] = useState(30);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculate = async () => {
    setError(""); // Reset error before new request
    try {
      const response = await fetch("http://localhost:5000/calculate_upfront_cash", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cashAvailable,
          downPaymentPercent,
          includeClosingCosts,
          closingCostPercent,
          interestRate,
          loanTerm,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setResult(data);
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    }
  };

  const clear = () => {
    setCashAvailable(100000);
    setDownPaymentPercent(20);
    setIncludeClosingCosts(true);
    setClosingCostPercent(3);
    setInterestRate(6.692);
    setLoanTerm(30);
    setResult(null);
    setError("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow text-black">
      <h1 className="text-2xl font-bold mb-4">Use the Upfront Cash Available</h1>
      <p className="mb-6 text-sm text-gray-600">
        If the amount of upfront cash available and down payment percentages are known,
        use the calculator below to calculate an estimate for an affordable home price.
      </p>

      <div className="grid gap-4">
        <label className="flex flex-col">
          Upfront Cash Available
          <input
            type="number"
            value={cashAvailable}
            onChange={(e) => setCashAvailable(+e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col">
          Down Payment (%)
          <input
            type="number"
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(+e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={includeClosingCosts}
            onChange={(e) => setIncludeClosingCosts(e.target.checked)}
          />
          <span>Include Closing Costs</span>
          {includeClosingCosts && (
            <>
              <input
                type="number"
                value={closingCostPercent}
                onChange={(e) => setClosingCostPercent(+e.target.value)}
                className="border p-2 rounded w-20 ml-2"
              />
              <span>%</span>
            </>
          )}
        </label>

        <label className="flex flex-col">
          Interest Rate (%)
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(+e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col">
          Loan Term (years)
          <input
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(+e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <div className="flex space-x-4">
          <button
            onClick={calculate}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded"
          >
            Clear
          </button>
        </div>

        {error && (
          <div className="text-red-600 font-semibold mt-2">{error}</div>
        )}
      </div>

      {result && (
        <div className="mt-6 p-4 bg-green-100 border border-green-400 rounded">
          <h2 className="text-xl font-bold text-green-700 mb-4">
            Home Price: ${result.homePrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </h2>
          <ul className="text-gray-800">
            <li>Home Price: <strong>${result.homePrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></li>
            <li>Down Payment: <strong>${result.downPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></li>
            <li>Closing Costs: <strong>${result.closingCosts.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></li>
            <li>Loan Amount: <strong>${result.loanAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></li>
            <li>Monthly Payment: <strong>${result.monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></li>
          </ul>
        </div>
      )}
    </div>
  );
}
