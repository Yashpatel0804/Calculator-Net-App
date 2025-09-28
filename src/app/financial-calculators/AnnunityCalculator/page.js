'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
export default function AnnuityGrowthCalculator() {
  const [principal, setPrincipal] = useState(20000);
  const [annualAdd, setAnnualAdd] = useState(10000);
  const [monthlyAdd, setMonthlyAdd] = useState(0);
  const [rate, setRate] = useState(6);
  const [years, setYears] = useState(10);
  const [atBeginning, setAtBeginning] = useState(true);
  const [result, setResult] = useState(null);

 const handleCalculate = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/annuity-growth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          principal,
          annualAdd,
          monthlyAdd,
          rate,
          years,
          atBeginning,
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error calculating annuity growth:", error);
    }
  };


  return (
    <FinancialLayout>
      <div className='flex-1 -ml-96'>
    <div className="max-w-xl mx-auto p-6 w-80 bg-white rounded-xl shadow space-y-4 text-black">
      <h1 className="text-lg font-bold text-black">Annuity Calculator</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div>
            <label>Starting principal</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-52 p-2 border rounded"
            />
          </div>

          <div>
            <label>Annual addition</label>
            <input
              type="number"
              value={annualAdd}
              onChange={(e) => setAnnualAdd(Number(e.target.value))}
              className="w-52 p-2 border rounded"
            />
          </div>

          <div>
            <label>Monthly addition</label>
            <input
              type="number"
              value={monthlyAdd}
              onChange={(e) => setMonthlyAdd(Number(e.target.value))}
              className="w-52 p-2 border rounded"
            />
          </div>

          <div>
            <label>Annual growth rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-52 p-2 border rounded"
            />
          </div>

          <div>
            <label>After (years)</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-52 p-2 border rounded"
            />
          </div>

          <div className="block mb-1 items-center space-y-4 ">
            <label className="flex whitespace-nowrap items-center space-x-4 mb-1">Add at each period's:</label>
            <label className="inline-flex whitespace-nowrap items-center mr-4">
              <input
                type="radio"
                checked={atBeginning}
                onChange={() => setAtBeginning(true)}
                className="mr-2"
              />
              Beginning (annuity due)
            </label>
            <label className="inline-flex mr-4 whitespace-nowrap items-center">
              <input
                type="radio"
                checked={!atBeginning}
                onChange={() => setAtBeginning(false)}
                className="mr-2"
              />
              End (ordinary annuity)
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleCalculate}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Calculate
            </button>
            <button
              onClick={() => setResult(null)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Clear
            </button>            
          </div>
        </div>
        </div>
        {result && (
          <div className="p-4 border rounded bg-gray-50 space-y-2">
            <h2 className="text-lg font-semibold text-gray-700">Results</h2>
            <p><strong>End balance:</strong> ${result.endBalance.toFixed(2)}</p>
            <p><strong>Starting principal:</strong> ${result.principal.toFixed(2)}</p>
            <p><strong>Total additions:</strong> ${result.totalAdditions.toFixed(2)}</p>
            <p><strong>Total return/interest earned:</strong> ${result.interest.toFixed(2)}</p>
          </div>
        )}
      </div>
      </div>
      </FinancialLayout>
  );
}