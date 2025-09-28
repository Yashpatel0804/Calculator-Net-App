'use client';
import React, { useState } from 'react';
import MathLayout from '@/components/MathLayout';

export default function BigNumberCalculator() {
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [precision, setPrecision] = useState(2);
  const [result, setResult] = useState('');

  const handleOperation = async (operation) => {
    try {
      const response = await fetch('http://localhost:5000/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operation, x, y }),
      });

      const data = await response.json();
      if (response.ok) {
        // Round based on precision
        const num = Number(data.result);
        setResult(isNaN(num) ? data.result : Number(num).toFixed(precision));
      } else {
        setResult('Error: ' + data.error);
      }
    } catch (err) {
      setResult('Error: ' + err.message);
    }
  };

  return (
    <MathLayout>
      <div className="max-w-xl mx-auto text-black w-80 -ml-10 p-6 bg-white rounded-lg shadow-xl space-y-6">
        <h1 className="text-2xl font-bold text-center">Big Number Calculator</h1>
        <p className="text-sm text-gray-600 text-center">
          Acceptable formats include integers, decimals, or scientific notation (e.g., 3.5e19).
        </p>

        <div className="space-y-4">
          <textarea
            rows={2}
            className="w-full border rounded-md p-2"
            placeholder="X ="
            value={x}
            onChange={(e) => setX(e.target.value)}
          />
          <textarea
            rows={2}
            className="w-full border rounded-md p-2"
            placeholder="Y ="
            value={y}
            onChange={(e) => setY(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <label className="text-sm">Precision:</label>
            <input
              type="number"
              className="w-20 border rounded p-1"
              value={precision}
              onChange={(e) => setPrecision(Number(e.target.value))}
            />
            <span className="text-sm">digits after the decimal place</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button onClick={() => handleOperation('add')} className="bg-green-600 text-white rounded p-2">X + Y</button>
            <button onClick={() => handleOperation('subtract')} className="bg-green-600 text-white rounded p-2">X - Y</button>
            <button onClick={() => handleOperation('multiply')} className="bg-green-600 text-white rounded p-2">X × Y</button>
            <button onClick={() => handleOperation('divide')} className="bg-green-600 text-white rounded p-2">X ÷ Y</button>
            <button onClick={() => handleOperation('pow')} className="bg-green-600 text-white rounded p-2">X^Y</button>
            <button onClick={() => handleOperation('sqrt')} className="bg-green-600 text-white rounded p-2">√X</button>
            <button onClick={() => handleOperation('square')} className="bg-green-600 text-white rounded p-2">X²</button>
            <button onClick={() => handleOperation('factorial')} className="bg-green-600 text-white rounded p-2">X!</button>
            <button onClick={() => handleOperation('mod')} className="bg-green-600 text-white rounded p-2">MOD</button>
            <button onClick={() => handleOperation('gcd')} className="bg-green-600 text-white rounded p-2">GCD</button>
            <button onClick={() => handleOperation('lcm')} className="bg-green-600 text-white rounded p-2">LCM</button>
          </div>
        </div>

        {result && (
          <div className="mt-4 text-center text-lg font-semibold">
            Result: {result}
          </div>
        )}
      </div>
    </MathLayout>
  );
}
