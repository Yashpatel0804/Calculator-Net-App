'use client';
import React, { useState } from 'react';
import MathLayout from '@/components/MathLayout';

export default function PythagoreanCalculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = async () => {
    setError('');
    setResult(null);

    const payload = {};
    if (a) payload.a = parseFloat(a);
    if (b) payload.b = parseFloat(b);
    if (c) payload.c = parseFloat(c);

    const keys = Object.keys(payload);
    if (keys.length !== 2) {
      setError('Please provide exactly 2 values to calculate the third.');
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/pythagorean", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Server or network error.");
    }
  };

  const clearFields = () => {
    setA('');
    setB('');
    setC('');
    setResult(null);
    setError('');
  };

  return (
    <MathLayout>
      <div className='flex-1 -ml-14'>
        <div className="max-w-md mx-auto text-black w-80 bg-white p-6 rounded-lg shadow-md space-y-4">
          <h1 className="text-xl font-bold text-center">Pythagorean Theorem Calculator</h1>
          <p className="text-center text-sm text-gray-600">
            Please provide any 2 values below to solve the Pythagorean equation: <strong>a² + b² = c²</strong>
          </p>

          <div className="grid grid-cols-3 items-center gap-2">
            <label className="text-right">a =</label>
            <input type="number" className="col-span-2 border rounded p-1" value={a} onChange={(e) => setA(e.target.value)} />

            <label className="text-right">b =</label>
            <input type="number" className="col-span-2 border rounded p-1" value={b} onChange={(e) => setB(e.target.value)} />

            <label className="text-right">c =</label>
            <input type="number" className="col-span-2 border rounded p-1" value={c} onChange={(e) => setC(e.target.value)} />
          </div>

          <div className="flex justify-center gap-4 mt-4">
            <button onClick={calculate} className="bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
            <button onClick={clearFields} className="bg-red-500 text-white px-4 py-2 rounded">Clear</button>
          </div>

          {error && (
            <p className="text-center text-red-600 font-medium mt-3">{error}</p>
          )}

          {result && typeof result === "object" && (
            <div className="text-center mt-4">
              <p className="font-semibold text-base mb-1">{result.formula}</p>
              <p className="text-lg text-blue-600 font-bold">Result: {result.result}</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-80 ml-4 mb-10 mx-auto max-w-xl">
        <h2 className="font-bold">What is Pythagorean Theorem Calculator?</h2>
        <p>The Pythagorean Theorem is a fundamental principle in geometry that describes the relationship between the sides of a right-angled triangle.</p>

        <h2 className="font-bold mt-3">Formula:</h2>
        <p>a² + b² = c²</p>
        <p>a and b are the lengths of the two shorter sides (legs) of the triangle. c is the length of the hypotenuse (the longest side, opposite the right angle).</p>

        <h2 className="font-bold mt-3">How to use the calculator:</h2>
        <p>Enter values for any two sides of a right triangle. The calculator will automatically compute the missing side using the Pythagorean Theorem.</p>
        <p>Supports both metric (cm, m) and imperial (inches, feet) units — just be consistent.</p>
      </div>
    </MathLayout>
  );
}
