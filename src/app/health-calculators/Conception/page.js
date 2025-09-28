'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

const OvulationCalculator = () => {
  const [startDate, setStartDate] = useState({ day: 22, month: 'May', year: 2025 });
  const [cycleLength, setCycleLength] = useState(28);
  const [results, setResults] = useState(null);

  const calculateDates = async () => {
    try {
      const res = await fetch('http://localhost:5000/ovulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startDate,
          cycleLength: parseInt(cycleLength),
        }),
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      alert('Error calculating ovulation');
    }
  };

  const clear = () => {
    setStartDate({ day: 22, month: 'May', year: 2025 });
    setCycleLength(28);
    setResults(null);
  };

  const format = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <HealthLayout>
      <div className="flex-1 -ml-12">
        <div className="max-w-md mx-auto p-3 w-72 rounded text-sm text-black bg-white shadow-sm">
          <h1 className="text-lg font-bold mb-3">Ovulation Calculator</h1>

          <div className="grid grid-cols-1 gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-1">
              <label className="font-medium">Last Period:</label>
              <select
                value={startDate.month}
                onChange={(e) => setStartDate({ ...startDate, month: e.target.value })}
                className="border px-1 py-0.5"
              >
                {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
              <select
                value={startDate.day}
                onChange={(e) => setStartDate({ ...startDate, day: parseInt(e.target.value) })}
                className="border px-1 py-0.5"
              >
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
              <input
                type="number"
                value={startDate.year}
                onChange={(e) => setStartDate({ ...startDate, year: parseInt(e.target.value) })}
                className="border w-20 px-1 py-0.5"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="font-medium">Cycle Length:</label>
              <select
                value={cycleLength}
                onChange={(e) => setCycleLength(parseInt(e.target.value))}
                className="border px-1 py-0.5"
              >
                {Array.from({ length: 15 }, (_, i) => 21 + i).map(day => (
                  <option key={day} value={day}>{day} days</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button onClick={calculateDates} className="bg-blue-500 hover:bg-blue-600 text-white text-base px-3 py-1 rounded">Calculate</button>
              <button onClick={clear} className="bg-red-500 hover:bg-red-600 text-white px-3 text-base py-1 rounded">Clear</button>
            </div>
          </div>

          {results && (
            <div className="space-y-3">
              <div className="bg-pink-100 p-2 rounded">
                <h2 className="font-semibold text-pink-700">This Cycle:</h2>
                <p><b>Conception:</b> {results.ovulation[0]} - {results.ovulation[1]}</p>
                <p><b>Best Days:</b> {results.intercourse[0]} - {results.intercourse[1]}</p>
                <p><b>Pregnancy Test:</b> {results.pregnancyTest}</p>
                <p><b>Next Period:</b> {results.nextPeriod}</p>
                <p><b>Due Date:</b> {results.dueDate}</p>
              </div>

              <div>
                <h2 className="font-semibold mb-1">Next 6 Cycles:</h2>
                <table className="w-full border text-xs">
                  <thead>
                    <tr className="bg-blue-200">
                      <th className="border p-1">Start</th>
                      <th className="border p-1">Conception</th>
                      <th className="border p-1">Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.futureCycles.map((cycle, i) => (
                      <tr key={i}>
                        <td className="border p-1">{cycle.periodStart}</td>
                        <td className="border p-1">{cycle.conceptionWindow[0]} - {cycle.conceptionWindow[1]}</td>
                        <td className="border p-1">{cycle.dueDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-full ml-4 mx-auto max-w-xl">
        <h2 className="font-bold">What is Ovulation Calculator?</h2>
      </div>
    </HealthLayout>
  );
};

export default OvulationCalculator;
