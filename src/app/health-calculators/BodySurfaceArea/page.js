'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function Home() {
  const [gender, setGender] = useState('male');
  const [weight, setWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState('pounds');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [results, setResults] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const convertToMetric = () => {
    let w = parseFloat(weight);
    let h;

    if (weightUnit === 'pounds') w *= 0.453592;
    if (heightCm) {
      h = parseFloat(heightCm);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      h = (ft * 12 + inch) * 2.54;
    }

    return { w, h };
  };

  const calculate = async () => {
    const { w, h } = convertToMetric();
    if (!w || !h) return;

    try {
      const res = await fetch('http://localhost:5000/calculate-bsa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weight: w, height: h, gender }),
      });

      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error('Calculation error:', error);
    }
  };

  const clear = () => {
    setGender('male');
    setWeight('');
    setWeightUnit('pounds');
    setHeightFt('');
    setHeightIn('');
    setHeightCm('');
    setResults([]);
  };

  return (
    <HealthLayout>
      <div className="text-black w-80 px-4">
        <div className="bg-white shadow-lg rounded-xl p-6 max-w-2xl">
          <h2 className="text-base font-bold mb-4">
            Body Surface Area
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="mb-2">
            <label className="font-medium block mb-1">Gender:</label>
            <div className="flex space-x-4">
              <label>
                <input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={() => setGender('male')} /> Male
              </label>
              <label>
                <input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={() => setGender('female')} /> Female
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label className="font-medium block mb-1">Body Weight:</label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={weight}
                onChange={e => setWeight(e.target.value)}
                className="border rounded px-2 py-1 w-28"
              />
              <select
                value={weightUnit}
                onChange={e => setWeightUnit(e.target.value)}
                className="border rounded px-2 py-1"
              >
                <option value="pounds">pounds</option>
                <option value="kg">kg</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="font-medium block mb-1">Body Height (Feet & Inches):</label>
            <div className="flex space-x-2">
              <input type="text" value={heightFt} onChange={e => setHeightFt(e.target.value)} placeholder="Feet" className="border rounded px-2 py-1 w-20" />
              <input type="text" value={heightIn} onChange={e => setHeightIn(e.target.value)} placeholder="Inches" className="border rounded px-2 py-1 w-20" />
            </div>
          </div>

          <div className="mb-4">
            <label className="font-medium block mb-1">OR Body Height (cm):</label>
            <input
              type="text"
              value={heightCm}
              onChange={e => setHeightCm(e.target.value)}
              placeholder="Height in cm"
              className="border rounded px-2 py-1 w-32"
            />
          </div>

          <div className="flex space-x-4 mb-4">
            <button onClick={calculate} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
            <button onClick={clear} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Clear</button>
          </div>

          {results.length > 0 && (
            <div className="overflow-x-auto">
              <table className="table-auto border-collapse w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="border px-3 py-2">Formula</th>
                    <th className="border px-3 py-2">m²</th>
                    <th className="border px-3 py-2">ft²</th>
                    <th className="border px-3 py-2">in²</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="border px-3 py-2">{res.name}</td>
                      <td className="border px-3 py-2">{res.m2}</td>
                      <td className="border px-3 py-2">{res.ft2}</td>
                      <td className="border px-3 py-2">{res.in2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use BSA Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Enter your body weight and height (in feet & inches or cm).</li>
                <li>Choose your gender.</li>
                <li>Click "Calculate" to see BSA using different formulas.</li>
                <li>Use the "Clear" button to reset all fields.</li>
              </ul>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </HealthLayout>
  );
}
