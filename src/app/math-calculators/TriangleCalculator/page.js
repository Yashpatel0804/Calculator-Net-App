'use client';
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import axios from 'axios';

const TriangleCalculator = () => {
  const [angleC, setAngleC] = useState(60);
  const [sideA, setSideA] = useState(1);
  const [sideB, setSideB] = useState(1);
  const [angleA, setAngleA] = useState('');
  const [angleB, setAngleB] = useState('');
  const [angleUnit, setAngleUnit] = useState('degree');
  const [results, setResults] = useState('');
  const [sideC, setSideC] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calculate = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/triangle-calculate', {

        angleC,
        sideA,
        sideB,
        angleA,
        angleB,
        angleUnit,
      });

      const resultText = response.data.result;
      setResults(resultText);

      const match = resultText.match(/c = ([\d.]+)/);
      if (match) setSideC(match[1]);
    } catch (error) {
      console.error('Calculation error:', error);
      alert('Something went wrong. Check console for details.');
    }
  };

  const clearFields = () => {
    setAngleC(60);
    setSideA(1);
    setSideB(1);
    setSideC('');
    setAngleA('');
    setAngleB('');
    setResults('');
  };

  return (
    <MathLayout>
      <div className="flex px-8 -ml-20">
        <div className="bg-white text-black p-6 rounded-lg shadow-lg w-full max-w-xl">
          <h1 className="text-lg font-bold mt-2">
            Triangle Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-red-500 hover:text-red-400 ml-2"
            >
              <Info className="w-5 h-6" />
            </button>
          </h1>

          <div className="grid grid-cols-1 gap-4">
            {[['Angle C', angleC, setAngleC],
              ['Angle A', angleA, setAngleA],
              ['Angle B', angleB, setAngleB],
              ['Side A', sideA, setSideA],
              ['Side B', sideB, setSideB]].map(([label, val, setter]) => (
              <div key={label}>
                <label className="block font-medium">{label}</label>
                <input
                  type="number"
                  value={val}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            ))}

            <div>
              <label className="block font-medium">Side C (calculated)</label>
              <input
                type="text"
                value={sideC}
                readOnly
                className="w-full border px-3 py-2 rounded bg-gray-100"
              />
            </div>

            <div>
              <label className="block font-medium">Angle Unit</label>
              <select
                value={angleUnit}
                onChange={(e) => setAngleUnit(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="degree">Degree (°)</option>
                <option value="radian">Radian</option>
              </select>
            </div>

            <div className="flex gap-4 mt-4">
              <button
                onClick={calculate}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
              >
                Calculate
              </button>
              <button
                onClick={clearFields}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded w-full"
              >
                Clear
              </button>
            </div>

            {results && (
              <div className="mt-6">
                <h2 className="font-semibold mb-2">Results:</h2>
                <textarea
                  readOnly
                  className="w-full h-64 border rounded p-3 font-mono text-sm bg-gray-50"
                  value={results}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Help Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">
              Triangle Calculator Help
            </Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">
              This calculator solves triangles using known sides and angles. Enter any 3 known values (at least one side), choose angle unit, and hit "Calculate". You’ll see all triangle properties including area, perimeter, and vertices.
            </Dialog.Description>
            <div className="mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </MathLayout>
  );
};

export default TriangleCalculator;
