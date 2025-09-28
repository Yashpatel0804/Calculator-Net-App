'use client';
import { useState } from "react";
import MathLayout from "@/components/MathLayout";

export default function TriangleCalculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');

  const [alpha, setAlpha] = useState('');
  const [beta, setBeta] = useState('');
  const [h, setH] = useState('');
  const [area, setArea] = useState('');
  const [perimeter, setPerimeter] = useState('');
  const [inradius, setInradius] = useState('');
  const [circumradius, setCircumradius] = useState('');

  const [error, setError] = useState('');

  const calculate = async () => {
    setError('');

    const aNum = parseFloat(a);
    const cNum = parseFloat(c);

    if (isNaN(aNum) || isNaN(cNum) || cNum <= aNum) {
      setError('Please enter valid values: c must be greater than a.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/triangle-calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: aNum, c: cNum }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong.');
        return;
      }

      setB(data.b);
      setAlpha(data.alpha);
      setBeta(data.beta);
      setH(data.h);
      setArea(data.area);
      setPerimeter(data.perimeter);
      setInradius(data.inradius);
      setCircumradius(data.circumradius);
    } catch (err) {
      setError('Error connecting to server.');
    }
  };

  const clear = () => {
    setA('');
    setB('');
    setC('');
    setAlpha('');
    setBeta('');
    setH('');
    setArea('');
    setPerimeter('');
    setInradius('');
    setCircumradius('');
    setError('');
  };

  return (
    <MathLayout>
      <div className="flex-1 -ml-96">
        <div className="p-4 max-w-md mx-auto w-80 text-black bg-white space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <label>
              a = <input type="number" value={a} onChange={(e) => setA(e.target.value)} className="input border w-32" />
            </label>
            <label>
              b = <input type="text" value={b} readOnly className="input bg-gray-100 w-32" />
            </label>
            <label>
              c = <input type="number" value={c} onChange={(e) => setC(e.target.value)} className="input border w-32" />
            </label>
            <label>
              ∠α = <input type="text" value={alpha} readOnly className="input bg-gray-100 w-32" />
            </label>
            <label>
              ∠β = <input type="text" value={beta} readOnly className="input bg-gray-100 w-32" />
            </label>
            <label>
              h = <input type="text" value={h} readOnly className="input bg-gray-100 w-32" />
            </label>
            <label>
              A = <input type="text" value={area} readOnly className="input bg-gray-100 w-32" /> area
            </label>
            <label>
              P = <input type="text" value={perimeter} readOnly className="input bg-gray-100 w-32" /> perimeter
            </label>
            <label>
              inradius = <input type="text" value={inradius} readOnly className="input bg-gray-100 w-32" />
            </label>
            <label>
              circumradius = <input type="text" value={circumradius} readOnly className="input bg-gray-100 w-32" />
            </label>
          </div>

          {error && <div className="text-red-600 text-sm text-center">{error}</div>}

          <div className="flex gap-4 mt-4">
            <button onClick={calculate} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Calculate
            </button>
            <button onClick={clear} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
              Clear
            </button>
          </div>
        </div>
      </div>
    </MathLayout>
  );
}
