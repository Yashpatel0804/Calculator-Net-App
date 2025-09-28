'use client';

import { useState } from 'react';
import OtherLayout from '@/components/OtherLayout';

export default function MolarityCalculator() {
  const [mass, setMass] = useState('');
  const [massUnit, setMassUnit] = useState('g');
  const [molecularWeight, setMolecularWeight] = useState('');
  const [volume, setVolume] = useState('');
  const [volumeUnit, setVolumeUnit] = useState('L');
  const [result, setResult] = useState(null);

  const convertMassToGrams = (value, unit) => {
    switch (unit) {
      case 'mg': return value / 1000;
      case 'kg': return value * 1000;
      default: return value; // g
    }
  };

  const convertVolumeToLiters = (value, unit) => {
    switch (unit) {
      case 'mL': return value / 1000;
      case 'uL': return value / 1e6;
      default: return value; // L
    }
  };

  const calculate = () => {
    const m = parseFloat(mass);
    const mw = parseFloat(molecularWeight);
    const v = parseFloat(volume);

    if (isNaN(m) || isNaN(mw) || isNaN(v) || m <= 0 || mw <= 0 || v <= 0) {
      setResult({ error: 'Please enter valid positive numbers for all fields.' });
      return;
    }

    const massInGrams = convertMassToGrams(m, massUnit);
    const volumeInLiters = convertVolumeToLiters(v, volumeUnit);

    const moles = massInGrams / mw;
    const molarity = moles / volumeInLiters;

    setResult({ molarity: molarity.toFixed(4) });
  };

  const clear = () => {
    setMass('');
    setMolecularWeight('');
    setVolume('');
    setResult(null);
  };

  return (
    <OtherLayout>
    <div className="min-h-screen flex p-4">
      <div className="bg-white p-6 rounded shadow max-w-md w-full space-y-4">
        <h2 className="text-xl font-bold text-center">Molarity Calculator</h2>

        <div>
          <label className="block font-semibold mb-1">Mass</label>
          <div className="flex gap-2">
            <input type="number" className="border px-2 py-1 w-full" value={mass} onChange={(e) => setMass(e.target.value)} />
            <select className="border px-2 py-1" value={massUnit} onChange={(e) => setMassUnit(e.target.value)}>
              <option value="mg">mg</option>
              <option value="g">g</option>
              <option value="kg">kg</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Molecular Weight</label>
          <input type="number" className="border px-2 py-1 w-full" value={molecularWeight} onChange={(e) => setMolecularWeight(e.target.value)} placeholder="g/mol" />
        </div>

        <div>
          <label className="block font-semibold mb-1">Volume</label>
          <div className="flex gap-2">
            <input type="number" className="border px-2 py-1 w-full" value={volume} onChange={(e) => setVolume(e.target.value)} />
            <select className="border px-2 py-1" value={volumeUnit} onChange={(e) => setVolumeUnit(e.target.value)}>
              <option value="uL">uL</option>
              <option value="mL">mL</option>
              <option value="L">L</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={calculate} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Calculate</button>
          <button onClick={clear} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Clear</button>
        </div>

        {result && (
          <div className="bg-gray-100 p-4 rounded border">
            {result.error ? (
              <p className="text-red-600">{result.error}</p>
            ) : (
              <p><strong>Concentration:</strong> {result.molarity} M (moles/liter)</p>
            )}
          </div>
        )}
      </div>
    </div>
    </OtherLayout>
  );
}
