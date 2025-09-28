'use client';
import React, { useState, useEffect } from "react";
import FinancialLayout from "@/components/FinancialLayout";

export default function RothIRACalculator() {
  const [currentBalance, setCurrentBalance] = useState(20000);
  const [annualContribution, setAnnualContribution] = useState(7000);
  const [rateOfReturn, setRateOfReturn] = useState(6);
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [taxRate, setTaxRate] = useState(25);
  const [maximize, setMaximize] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (maximize) {
      const contributionLimit = currentAge < 50 ? 7000 : 8000;
      setAnnualContribution(contributionLimit);
    }
  }, [maximize, currentAge]);

  const calculate = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/roth-ira', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentBalance,
          annualContribution,
          rateOfReturn,
          currentAge,
          retirementAge,
          taxRate
        })
      });
      const data = await response.json();
      setResult(data);
      setShowResult(true);
    } catch (error) {
      console.error("Calculation error:", error);
    }
  };

  const clear = () => {
    setCurrentBalance(20000);
    setAnnualContribution(7000);
    setRateOfReturn(6);
    setCurrentAge(30);
    setRetirementAge(65);
    setTaxRate(25);
    setMaximize(false);
    setResult(null);
    setShowResult(false);
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="max-w-xl mx-auto p-4 mb-9 w-80 bg-white rounded-xl shadow space-y-3 text-black">
          <h1 className="text-lg font-bold">Roth IRA Calculator</h1>
          <div className="flex flex-col gap-1">
            <label className="flex flex-col">
              Current balance
              <input type="number" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={currentBalance} onChange={e => setCurrentBalance(+e.target.value)} />
            </label>
            <label className="flex flex-col">
              Annual contribution
              <input type="number" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={annualContribution} onChange={e => setAnnualContribution(+e.target.value)} disabled={maximize} />
            </label>
            <div>
              <span className="block mb-1">Maximize contributions?</span>
              <label className="mr-4">
                <input type="radio" checked={maximize} onChange={() => setMaximize(true)} /> Yes
              </label>
              <label>
                <input type="radio" checked={!maximize} onChange={() => setMaximize(false)} /> No
              </label>
            </div>
            <label className="flex flex-col">
              Expected rate of return (%)
              <input type="number" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={rateOfReturn} onChange={e => setRateOfReturn(+e.target.value)} />
            </label>
            <label className="flex flex-col">
              Current age
              <input type="number" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={currentAge} onChange={e => setCurrentAge(+e.target.value)} />
            </label>
            <label className="flex flex-col">
              Retirement age
              <input type="number" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={retirementAge} onChange={e => setRetirementAge(+e.target.value)} />
            </label>
            <label className="flex flex-col">
              Marginal tax rate (%)
              <input type="number" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={taxRate} onChange={e => setTaxRate(+e.target.value)} />
            </label>
          </div>
          <div className="flex gap-4 pt-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={calculate}>
              Calculate
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600" onClick={clear}>
              Clear
            </button>
          </div>

          {showResult && result && (
            <table className="table-auto border border-collapse border-gray-300 mt-8 w-full">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-2">Detail</th>
                  <th className="border p-2">Roth IRA</th>
                  <th className="border p-2">Taxable Account</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">Balance at Age {retirementAge}</td>
                  <td className="border p-2">${result.rothBalance}</td>
                  <td className="border p-2">${result.taxableBalance}</td>
                </tr>
                <tr>
                  <td className="border p-2">Total Principal</td>
                  <td className="border p-2">${result.totalPrincipal}</td>
                  <td className="border p-2">${result.totalPrincipal}</td>
                </tr>
                <tr>
                  <td className="border p-2">Total Interest</td>
                  <td className="border p-2">${result.rothInterest}</td>
                  <td className="border p-2">${result.taxableInterest}</td>
                </tr>
                <tr>
                  <td className="border p-2">Total Tax</td>
                  <td className="border p-2">$0</td>
                  <td className="border p-2">${result.totalTax}</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
