'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function HealthyWeightRange() {
  const [tab, setTab] = useState('us');
  const [feet, setFeet] = useState('');
  const [inches, setInches] = useState('');
  const [cm, setCm] = useState('');
  const [range, setRange] = useState(null);

  const calculateRange = () => {
    let heightMeters = 0;

    if (tab === 'us') {
      const totalInches = parseFloat(feet || 0) * 12 + parseFloat(inches || 0);
      heightMeters = totalInches * 0.0254;
    } else {
      heightMeters = parseFloat(cm || 0) / 100;
    }

    if (!heightMeters || heightMeters <= 0) {
      setRange(null);
      return;
    }

    const minWeightKg = 18.5 * heightMeters * heightMeters;
    const maxWeightKg = 24.9 * heightMeters * heightMeters;

    const min = tab === 'us' ? (minWeightKg * 2.20462).toFixed(0) : minWeightKg.toFixed(1);
    const max = tab === 'us' ? (maxWeightKg * 2.20462).toFixed(0) : maxWeightKg.toFixed(1);

    setRange({
      unit: tab === 'us' ? 'lbs' : 'kg',
      min,
      max,
    });
  };

  const clearInputs = () => {
    setFeet('');
    setInches('');
    setCm('');
    setRange(null);
  };

  return (
    <HealthLayout>
      <div className='flex-1 -ml-96'>
        <div className="max-w-md text-black mx-auto p-6 w-80 rounded shadow bg-white">
          <h2 className="text-lg font-bold mb-4">Healthy Weight Calculator</h2>

          {/* Tabs */}
          <div className="flex mb-4 border-b">
            <button
              className={`px-4 py-2 font-medium ${tab === 'us' ? 'bg-blue-100 border-t border-l border-r rounded-t' : ''}`}
              onClick={() => { setTab('us'); setRange(null); }}
            >
              US Unit
            </button>
            <button
              className={`px-4 py-2 font-medium ${tab === 'metric' ? 'bg-blue-100 border-t border-l border-r rounded-t' : ''}`}
              onClick={() => { setTab('metric'); setRange(null); }}
            >
              Metric Units
            </button>
          </div>

          {/* Inputs */}
          {tab === 'us' ? (
            <div className="mb-4 flex gap-2">
              <input
                type="number"
                placeholder="feet"
                value={feet}
                onChange={(e) => setFeet(e.target.value)}
                className="border p-2 w-1/2 rounded"
              />
              <input
                type="number"
                placeholder="inches"
                value={inches}
                onChange={(e) => setInches(e.target.value)}
                className="border p-2 w-1/2 rounded"
              />
            </div>
          ) : (
            <div className="mb-4">
              <input
                type="number"
                placeholder="Height in cm"
                value={cm}
                onChange={(e) => setCm(e.target.value)}
                className="border p-2 w-full rounded"
              />
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={calculateRange}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Calculate
            </button>
            <button
              onClick={clearInputs}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Clear
            </button>
          </div>

          {/* Result */}
          {range && (
            <div className="p-4 mt-4 bg-green-100 border-l-4 border-green-600 text-green-800">
              The healthy weight range for the height is <strong>{range.min}{range.unit} - {range.max}{range.unit}</strong>.
            </div>
          )}
        </div>
      </div>
    </HealthLayout>
  );
}
