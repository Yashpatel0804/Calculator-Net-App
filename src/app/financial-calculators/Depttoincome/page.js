'use client';
import { useState } from 'react';
import FinancialLayout from "@/components/FinancialLayout";

const frequencyToAnnual = {
  Year: 1,
  Month: 12,
};

const CalculateAffordability = () => {
  const [inputs, setInputs] = useState({
    income: { salary: 60000, pension: 0, investment: 0, other: 0 },
    incomeFreq: { salary: 'Year', pension: 'Year', investment: 'Year', other: 'Year' },
    debt: {
      rent: 1200, mortgage: 0, propertyTax: 0, hoa: 0, insurance: 0,
      credit: 200, student: 0, auto: 250, other: 0,
    },
    debtFreq: {
      rent: 'Month', mortgage: 'Month', propertyTax: 'Year', hoa: 'Month',
      insurance: 'Year', credit: 'Month', student: 'Month', auto: 'Month', other: 'Month',
    },
  });

  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (type, field, value) => {
    setInputs((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value,
      },
    }));
  };

  const handleCalculate = async () => {
    setError(null);
    try {
      const res = await fetch("http://localhost:5000/calculate_dti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });

      if (!res.ok) throw new Error("Failed to fetch data from server");

      const data = await res.json();
      setResults(data);
      setShowResults(true);
    } catch (err) {
      console.error(err);
      setError("Failed to calculate DTI. Please check your inputs or try again.");
      setShowResults(false);
    }
  };

  const handleClear = () => {
    setShowResults(false);
    setResults(null);
    setInputs({
      income: { salary: 0, pension: 0, investment: 0, other: 0 },
      incomeFreq: { salary: 'Year', pension: 'Year', investment: 'Year', other: 'Year' },
      debt: {
        rent: 0, mortgage: 0, propertyTax: 0, hoa: 0, insurance: 0,
        credit: 0, student: 0, auto: 0, other: 0,
      },
      debtFreq: {
        rent: 'Month', mortgage: 'Month', propertyTax: 'Year', hoa: 'Month',
        insurance: 'Year', credit: 'Month', student: 'Month', auto: 'Month', other: 'Month',
      },
    });
  };

  return (
    <FinancialLayout>
      <div className='flex -ml-12'>
        <div className="max-w-xl bg-white rounded shadow-md text-black mx-auto p-4 mb-14 w-80 space-y-3">
          <h1 className="text-base font-bold">Income vs Expenses DTI Calculator</h1>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-base font-semibold mb-2">Incomes (Before Tax)</h2>
              {['salary', 'pension', 'investment', 'other'].map((field) => (
                <div className="flex gap-2 mb-2" key={field}>
                  <input
                    type="number"
                    className="border p-2 w-full"
                    value={inputs.income[field]}
                    onChange={(e) => handleChange('income', field, e.target.value)}
                  />
                  <select
                    className="border p-2"
                    value={inputs.incomeFreq[field]}
                    onChange={(e) => handleChange('incomeFreq', field, e.target.value)}
                  >
                    <option>Year</option>
                    <option>Month</option>
                  </select>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-base font-semibold mb-2">Debts / Expenses</h2>
              {Object.keys(inputs.debt).map((field) => (
                <div className="flex gap-2 mb-2" key={field}>
                  <input
                    type="number"
                    className="border p-2 w-full"
                    value={inputs.debt[field]}
                    onChange={(e) => handleChange('debt', field, e.target.value)}
                  />
                  <select
                    className="border p-2"
                    value={inputs.debtFreq[field]}
                    onChange={(e) => handleChange('debtFreq', field, e.target.value)}
                  >
                    <option>Year</option>
                    <option>Month</option>
                  </select>
                </div>
              ))}

              <div className="flex gap-4 mt-4">
                <button
                  onClick={handleCalculate}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 -ml-28 py-2 rounded font-semibold"
                >
                  Calculate
                </button>
                <button
                  onClick={handleClear}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h2 className="text-xl font-semibold mb-2">Results</h2>
            {error && <p className="text-red-600">{error}</p>}
            {showResults && results && (
              <div className="mt-6 p-4 rounded">
                <p className="text-lg font-semibold">Debt-to-Income (DTI) Ratio: {results.dti}%</p>
                <p>Back-End DTI Ratio: {results.dti}%</p>
                <p>Front-End DTI Ratio: {results.frontEndDti}%</p>
                <p>Total Income: ${results.totalIncome.year.toLocaleString()} / year or ${results.totalIncome.month.toLocaleString()} / month</p>
                <p>Total Debt: ${results.totalDebt.year.toLocaleString()} / year or ${results.totalDebt.month.toLocaleString()} / month</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </FinancialLayout>
  );
};

export default CalculateAffordability;
