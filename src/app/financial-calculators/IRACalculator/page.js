'use client';
import React, { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";
export default function IRACalculator() {
  const [currentBalance, setCurrentBalance] = useState(20000);
  const [annualContribution, setAnnualContribution] = useState(7000);
  const [rateOfReturn, setRateOfReturn] = useState(6);
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentTaxRate, setCurrentTaxRate] = useState(25);
  const [retirementTaxRate, setRetirementTaxRate] = useState(15);
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    const payload = {
      currentBalance,
      annualContribution,
      rateOfReturn,
      currentAge,
      retirementAge,
      currentTaxRate,
      retirementTaxRate
    };
  
    try {
      const response = await fetch("http://localhost:5000/api/ira", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
  
      if (!response.ok) throw new Error("Network response was not ok");
  
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to fetch results. Check server status.");
    }
  };
  

  const handleClear = () => {
    setCurrentBalance(20000);
    setAnnualContribution(7000);
    setRateOfReturn(6);
    setCurrentAge(30);
    setRetirementAge(65);
    setCurrentTaxRate(25);
    setRetirementTaxRate(15);
    setResult(null);
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
    <div className="max-w-xl mx-auto p-4 w-80 text-black bg-white rounded-xl shadow-lg space-y-3 mb-7">
      <h1 className="text-lg font-bold ">IRA Calculator</h1>

      <div className=" grid gap-1">
        <label className="flex flex-col">
          Current balance
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={currentBalance} onChange={e => setCurrentBalance(+e.target.value)} />
        </label>
        <label className="flex flex-col">
          Annual before tax contribution
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={annualContribution} onChange={e => setAnnualContribution(+e.target.value)} />
        </label>
        <label className="flex flex-col">
          Expected rate of return (%)
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={rateOfReturn} onChange={e => setRateOfReturn(+e.target.value)} />
        </label>
        <label className="flex flex-col">
          Current age
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={currentAge} onChange={e => setCurrentAge(+e.target.value)} />
        </label>
        <label className="flex flex-col">
          Retirement age
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={retirementAge} onChange={e => setRetirementAge(+e.target.value)} />
        </label>
        <label className="flex flex-col">
          Current marginal tax rate (%)
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={currentTaxRate} onChange={e => setCurrentTaxRate(+e.target.value)} />
        </label>
        <label className="flex flex-col">
          Expected tax rate in retirement (%)
          <input type="number" className="block w-full border rounded px-3 py-1 mt-1" value={retirementTaxRate} onChange={e => setRetirementTaxRate(+e.target.value)} />
        </label>
      </div>

      <div className="flex gap-4">
        <button onClick={handleCalculate} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Calculate</button>
        <button onClick={handleClear} className="px-4 py-2 bg-red-400  text-white rounded hover:bg-red-600">Clear</button>
      </div>

      {result && (
        <div className="space-y-4 -ml-2">
          <table className="table-auto w-full border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Account Type</th>
                <th className="border p-2">Balance at Age {retirementAge}</th>
                <th className="border p-2">Balance After Tax</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Traditional, SIMPLE, or SEP IRA</td>
                <td className="border p-2">${result.tradBalance}</td>
                <td className="border p-2">${result.tradAfterTax}</td>
              </tr>
              <tr>
                <td className="border p-2">Roth IRA</td>
                <td className="border p-2">${result.rothBalance}</td>
                <td className="border p-2">${result.rothBalance}</td>
              </tr>
              <tr>
                <td className="border p-2">Regular Taxable Savings</td>
                <td className="border p-2">${result.taxableBalance}</td>
                <td className="border p-2">${result.taxableBalance}</td>
              </tr>
            </tbody>
          </table>

          <p className="font-medium text-center">
            A Traditional, SIMPLE, or SEP IRA account can accumulate <strong>${result.tradVsRoth}</strong> more after-tax than a Roth IRA.<br />
            A Roth IRA can accumulate <strong>${result.rothVsTaxable}</strong> more than a regular taxable savings account.
          </p>
        </div>
      )}
    </div>
  </div>
    </FinancialLayout>
  );
}