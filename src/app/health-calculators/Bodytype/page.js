'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function BodyShapeCalculator() {
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [highHip, setHighHip] = useState('');
  const [hip, setHip] = useState('');
  const [unit, setUnit] = useState('inches');
  const [shape, setShape] = useState('');
  const [whr, setWhr] = useState('');

  const calculate = async () => {
    try {
      const response = await fetch('http://localhost:5000/calculate-body-shape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bust, waist, highHip, hip, unit }),
      });

      const data = await response.json();

      if (response.ok) {
        setShape(data.shape);
        setWhr(data.whr);
      } else {
        console.error(data.error);
        setShape('');
        setWhr('');
      }
    } catch (error) {
      console.error('Error calculating:', error);
    }
  };

  const clear = () => {
    setBust('');
    setWaist('');
    setHighHip('');
    setHip('');
    setShape('');
    setWhr('');
  };

  return (
    <HealthLayout>
    <div className="flex items-center text-black justify-center min-h-screen bg-white p-4">
      <div className="border rounded-md p-4 w-full max-w-sm bg-white shadow text-sm">
        {shape && (
          <div className="mb-3">
            <p>
              Body shape: <span className="font-semibold text-green-700">{shape}</span>
            </p>
            <p>
              Waist-hip ratio (WHR): <span className="font-semibold text-green-700">{whr}</span>
            </p>
          </div>
        )}

        <div className="grid gap-3">
          {[
            { label: 'Bust Size', value: bust, setValue: setBust },
            { label: 'Waist Size', value: waist, setValue: setWaist },
            { label: 'High Hip Size', value: highHip, setValue: setHighHip },
            { label: 'Hip Size', value: hip, setValue: setHip }
          ].map(({ label, value, setValue }, i) => (
            <div key={i}>
              <label className="block mb-1">{label}</label>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="border px-2 py-1 w-full rounded"
                />
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="border px-1 py-1 rounded text-xs"
                >
                  <option value="inches">inches</option>
                  <option value="cm">cm</option>
                </select>
              </div>
            </div>
          ))}

          <div className="flex justify-center gap-2 mt-3">
            <button onClick={calculate} className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded">
              Calculate
            </button>
            <button onClick={clear} className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-1 rounded">
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
    </HealthLayout>
  );
}
