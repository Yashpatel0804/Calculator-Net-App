'use client';
import { useState } from 'react';
import FinancialLayout from "@/components/FinancialLayout";

const RentCalculator = () => {
  const [income, setIncome] = useState(80000);
  const [monthlyDebt, setMonthlyDebt] = useState(0);
  const [incomeType, setIncomeType] = useState('per year');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const calculate = async () => {
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/calculate-rent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ income, monthlyDebt, incomeType })
      });

      if (!response.ok) {
        throw new Error('Failed to calculate');
      }

      const data = await response.json();
      setResult({
        maxRent: data.maxRent,
        recommendedRent: data.recommendedRent,
      });
    } catch (err) {
      setError(err.message);
      setResult(null);
    }
  };

  const clear = () => {
    setIncome(80000);
    setMonthlyDebt(0);
    setIncomeType('per year');
    setResult(null);
    setError(null);
  };

  return (
    <FinancialLayout>
      <div className=" -ml-12">
        <div className="max-w-xl mx-auto  text-black  px-4 p-4 w-80 bg-white rounded shadow">
          <h1 className="text-lg font-bold mb-4">Rent Calculator</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              calculate();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block font-medium mb-1">Your pre-tax income $:</label>
              <input
                type="number"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <div className="mt-2">
                <label className="mr-4">Income Type:</label>
                <select
                  value={incomeType}
                  onChange={(e) => setIncomeType(e.target.value)}
                  className="p-2 border border-gray-300 rounded"
                >
                  <option value="per year">Per Year</option>
                  <option value="per month">Per Month</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1">Your monthly debt payback $:</label>
              <input
                type="number"
                value={monthlyDebt}
                onChange={(e) => setMonthlyDebt(Number(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <small className="text-gray-500">car/student loan, credit cards, etc</small>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Calculate
              </button>
              <button
                type="button"
                onClick={clear}
                className="px-4 flex-1 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Clear
              </button>
            </div>
          </form>

          {error && (
            <p className="text-red-600 mt-2">{error}</p>
          )}

          {result && (
            <div className="p-1  rounded mt-4">
              <p className="text-lg font-semibold">
                You can afford up to ${result.maxRent.toFixed(0)} per month on a rental payment.
              </p>
              <p className="text-gray-700">
                It is recommended to keep your rental payment below ${result.recommendedRent.toFixed(0)} per month.
              </p>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
};

export default RentCalculator;
