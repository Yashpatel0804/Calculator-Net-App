'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function Home() {
  const [method, setMethod] = useState('last');
  const [month, setMonth] = useState('Mar');
  const [day, setDay] = useState('25');
  const [year, setYear] = useState('2025');
  const [cycleLength, setCycleLength] = useState('28');
  const [results, setResults] = useState(null);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const handleCalculate = async () => {
    try {
      const res = await fetch('http://localhost:5000/due-date', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ day, month, year, cycleLength }),
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      alert('Failed to calculate due date');
    }
  };

  const handleClear = () => {
    setMethod('last');
    setMonth('Mar');
    setDay('25');
    setYear('2025');
    setCycleLength('28');
    setResults(null);
  };

  return (
    <HealthLayout>
    <div className="p-6 max-w-xl text-black mx-auto font-sans">
      <div className="border p-4 rounded mb-4 bg-gray-50">
        <div className="mb-2">
          <label className="font-bold mr-2">Estimate Based On:</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="border rounded p-1">
            <option value="last">Last Period</option>
          </select>
        </div>

        <div className="mb-2">
          <label className="font-bold mr-2">First Day of Your Last Period:</label>
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="border rounded p-1 mr-1">
            {months.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <select value={day} onChange={(e) => setDay(e.target.value)} className="border rounded p-1 mr-1">
            {Array.from({ length: 31 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
          </select>
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)} className="border rounded p-1 w-20" />
        </div>

        <div className="mb-2">
          <label className="font-bold mr-2">Average Length of Your Cycles:</label>
          <select value={cycleLength} onChange={(e) => setCycleLength(e.target.value)} className="border rounded p-1">
            {Array.from({ length: 15 }, (_, i) => {
              const len = 22 + i;
              return <option key={len} value={len}>{len} days</option>;
            })}
          </select>
        </div>

        <div className="flex gap-4 mt-4">
          <button onClick={handleCalculate} className="bg-green-700 text-white px-4 py-2 rounded shadow">Calculate</button>
          <button onClick={handleClear} className="bg-gray-300 text-black px-4 py-2 rounded shadow">Clear</button>
        </div>
      </div>

      {results && (
        <div className="border p-4 bg-white rounded shadow">
          <h2 className="text-lg font-bold mb-2 text-green-800">Result</h2>
          <p>Estimated Due Date: <strong>{results.dueDate}</strong></p>
          <p>Conception Date: <strong>{results.conceptionDate}</strong></p>
          <p>Current Pregnancy: <strong>Week {results.currentWeek}, Day {results.currentDay}</strong></p>
          <p>Pregnancy Progress: <strong>{results.progress}%</strong> complete</p>
        </div>
      )}
    </div>
    </HealthLayout>
  );
}
