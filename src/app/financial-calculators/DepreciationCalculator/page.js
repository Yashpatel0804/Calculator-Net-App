'use client';
import React, { useState } from 'react';
import axios from 'axios';
import FinancialLayout from '@/components/FinancialLayout';

const DepreciationCalculator = () => {
  const [cost, setCost] = useState('');
  const [salvage, setSalvage] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState([]);
  const [depreciationPerYear, setDepreciationPerYear] = useState(null);

  const handleCalculate = async () => {
    const parsedCost = parseFloat(cost.replace(/[$,]/g, ''));
    const parsedSalvage = parseFloat(salvage.replace(/[$,]/g, ''));
    const parsedYears = parseInt(years);

    if (isNaN(parsedCost) || isNaN(parsedSalvage) || isNaN(parsedYears)) {
      alert('Please enter valid values.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/depreciation', {
        cost: parsedCost,
        salvage: parsedSalvage,
        years: parsedYears,
      });

      setDepreciationPerYear(response.data.yearlyDepreciation);
      setResult(response.data.schedule);
    } catch (error) {
      console.error('API error:', error);
      alert('Failed to connect to backend.');
    }
  };

  const handleClear = () => {
    setCost('');
    setSalvage('');
    setYears('');
    setResult([]);
    setDepreciationPerYear(null);
  };

  return (
    <FinancialLayout>
    <div className="max-w-2xl mx-auto p-4 text-black bg-white shadow rounded-md">
      <h1 className="text-xl font-bold mb-4">Straight Line Depreciation Calculator</h1>

      <div className="mb-4">
        <label className="block font-semibold">Depreciation method</label>
        <select className="w-full p-2 border rounded" disabled>
          <option>Straight Line</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <input
          placeholder="Asset cost"
          className="p-2 border rounded"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />
        <input
          placeholder="Salvage value"
          className="p-2 border rounded"
          value={salvage}
          onChange={(e) => setSalvage(e.target.value)}
        />
        <input
          placeholder="Depreciation years"
          className="p-2 border rounded"
          value={years}
          onChange={(e) => setYears(e.target.value)}
        />
      </div>

      <div className="flex gap-4 mb-6">
        <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={handleCalculate}>
          Calculate
        </button>
        <button className="bg-gray-500 text-white px-4 py-2 rounded" onClick={handleClear}>
          Clear
        </button>
      </div>

      {depreciationPerYear !== null && (
        <div className="mb-2 text-green-800 font-semibold">
          With the straight line method, the depreciation per year is{' '}
          <span className="text-green-900">${depreciationPerYear.toLocaleString()}</span>.
        </div>
      )}

      {result.length > 0 && (
        <table className="w-full text-sm border border-gray-300">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="border px-2 py-1">Year</th>
              <th className="border px-2 py-1">Beginning Book Value</th>
              <th className="border px-2 py-1">Depreciation %</th>
              <th className="border px-2 py-1">Depreciation Amount</th>
              <th className="border px-2 py-1">Accumulated Depreciation</th>
              <th className="border px-2 py-1">Ending Book Value</th>
            </tr>
          </thead>
          <tbody>
            {result.map((row) => (
              <tr key={row.year} className="text-center">
                <td className="border px-2 py-1">{row.year}</td>
                <td className="border px-2 py-1">${row.beginning_value.toLocaleString()}</td>
                <td className="border px-2 py-1">{row.depreciation_percent}</td>
                <td className="border px-2 py-1">${row.depreciation_amount.toLocaleString()}</td>
                <td className="border px-2 py-1">${row.accumulated_depreciation.toLocaleString()}</td>
                <td className="border px-2 py-1">${row.ending_value.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    </FinancialLayout>
  );
};

export default DepreciationCalculator;
