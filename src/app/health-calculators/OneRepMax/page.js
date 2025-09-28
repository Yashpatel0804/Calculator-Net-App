'use client';
import { useState } from 'react';


export default function OneRepMaxCalculator() {
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('kg');
  const [reps, setReps] = useState('');
  const [desiredUnit, setDesiredUnit] = useState('kg');
  const [formula, setFormula] = useState('epley');
  const [showSettings, setShowSettings] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [result, setResult] = useState(null);

const handleCalculate = async () => {
  const w = parseFloat(weight);
  const r = parseInt(reps);

  if (isNaN(w) || isNaN(r) || r < 1 || r > 10) {
    setResult('Please enter valid numbers (1-10 reps).');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/one-rep-max', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weight: w,
        reps: r,
        unit,
        desiredUnit,
        formula
      })
    });

    const data = await response.json();

    if (response.ok) {
      setResult(`Estimated one rep max: ${data.one_rep_max} ${data.unit}`);
    } else {
      setResult(data.error || 'Something went wrong');
    }
  } catch (error) {
    setResult('Failed to connect to the server.');
  }
};


const handleClear = () => {
    setWeight('');
    setReps('');
    setUnit('kg');
    setDesiredUnit('kg');
    setFormula('epley');
    setShowSettings(false);
    setSubmitted(false);
    setResult(null);
  };
  

  return (
    <HealthLayout>
    <div className="flex-1 -ml-96">
    <div className="max-w-sm mx-auto w-80 text-black p-4  rounded bg-white shadow space-y-3">
      <h2 className="font-semibold text-lg mb-2">1 Rem Max Calculator</h2>

      {/* Weight Lifted */}
      <div className="flex space-x-2 items-center">
        <input
          type="number"
          className="w-2/3 p-2 border rounded"
          placeholder="Weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="kg">kilograms</option>
          <option value="lb">pounds</option>
        </select>
      </div>

      {/* Repetitions */}
      <div className="flex items-center space-x-2">
        <input
          type="number"
          className="w-1/2 p-2 border rounded"
          placeholder="Reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
        />
        <span className="text-sm text-gray-500">(1-10)</span>
      </div>

      {/* Settings Toggle */}
      <button
        onClick={() => setShowSettings(!showSettings)}
        className="text-blue-600 underline text-sm"
      >
        {showSettings ? '- Hide Settings' : '- Settings'}
      </button>

      {/* Settings Panel */}
      {showSettings && (
        <div className="border rounded p-3 bg-gray-50 space-y-3 text-sm">
          {/* Desired Unit */}
          <div>
            <label className="font-semibold block mb-1">Desired unit:</label>
            <label className="mr-4">
              <input
                type="radio"
                name="desiredUnit"
                value="kg"
                checked={desiredUnit === 'kg'}
                onChange={(e) => setDesiredUnit(e.target.value)}
              />{' '}
              Kilogram
            </label>
            <label>
              <input
                type="radio"
                name="desiredUnit"
                value="lb"
                checked={desiredUnit === 'lb'}
                onChange={(e) => setDesiredUnit(e.target.value)}
              />{' '}
              Pound
            </label>
          </div>

          {/* Formula Selection */}
          <div>
            <label className="font-semibold block mb-1">
              1RM estimation formula:
            </label>
            <label className="block">
              <input
                type="radio"
                name="formula"
                value="epley"
                checked={formula === 'epley'}
                onChange={(e) => setFormula(e.target.value)}
              />{' '}
              Epley
            </label>
            <label className="block">
              <input
                type="radio"
                name="formula"
                value="brzycki"
                checked={formula === 'brzycki'}
                onChange={(e) => setFormula(e.target.value)}
              />{' '}
              Brzycki
            </label>
            <label className="block">
              <input
                type="radio"
                name="formula"
                value="lombardi"
                checked={formula === 'lombardi'}
                onChange={(e) => setFormula(e.target.value)}
              />{' '}
              Lombardi
            </label>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex space-x-2 mt-3">
        <button
          onClick={handleCalculate}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Calculate
        </button>
        <button
          onClick={handleClear}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Clear
        </button>
      </div>
      {result && (
  <div className="mt-3 p-2 bg-yellow-100 border border-yellow-400 rounded text-sm">
    {result}
  </div>
)}
    </div>
    </div>
    </HealthLayout>
  );
}