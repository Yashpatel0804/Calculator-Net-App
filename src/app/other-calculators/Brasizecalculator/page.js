'use client';
import { useState } from 'react';
import Otherlayout from '@/components/OtherLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function BraSizeCalculator() {
  const [band, setBand] = useState('');
  const [bust, setBust] = useState('');
  const [unit, setUnit] = useState('inches');
  const [size, setSize] = useState(null);
  const [BraIsModalOpen, setBraIsModalOpen] = useState(false);
  const [ConvertBraIsModalOpen, setConvertBraIsModalOpen] = useState(false);

  const [underbust, setUnderbust] = useState(32);
  const [region, setRegion] = useState('US');
  const [convertedSize, setConvertedSize] = useState('');

  const handleCalculate = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/calculate-bra-size', {
        method: 'POST',
        headers: {  
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ band, bust, unit })
      });
      const data = await res.json();
      if (res.ok) {
        setSize(data);
      } else {
        setSize({ error: data.error });
      }
    } catch (err) {
      setSize({ error: 'Server error. Please try again later.' });
    }
  };

  const handleConvert = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/convert-bra-size', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ underbust, bust, region })
      });
      const data = await res.json();
      if (res.ok) {
        setConvertedSize(data.convertedSize);
      } else {
        setConvertedSize('Invalid input');
      }
    } catch (err) {
      setConvertedSize('Server error');
    }
  };

  const braSizeChart = {
    US: { band: [28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60] },
    CA: { band: [28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60] },
    AU: { band: [6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38] },
    NZ: { band: [6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38] }
  };

  return (
    <Otherlayout>
      <div className="flex-1 text-black flex flex-wrap gap-4 justify-center p-4">
        {/* Calculator Section */}
        <div className="w-80 min-w-[300px] bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">
            Bra Size Calculator
            <button
              onClick={() => setBraIsModalOpen(true)}
              className="ml-2 mb-3 text-red-500 hover:text-red-400"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="mb-3">
            <label className="block text-gray-700">Unit</label>
            <select
              className="w-full p-2 border rounded-lg"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              <option value="inches">Inches</option>
              <option value="cm">Centimeters</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="block text-gray-700">Band Size ({unit})</label>
            <input
              type="number"
              className="w-full p-2 border rounded-lg"
              value={band}
              onChange={(e) => setBand(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="block text-gray-700">Bust Size ({unit})</label>
            <input
              type="number"
              className="w-full p-2 border rounded-lg"
              value={bust}
              onChange={(e) => setBust(e.target.value)}
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Calculate
          </button>

          {size && (
            <div className="mt-4 p-4 bg-gray-100 rounded-lg">
              <h3 className="text-lg font-bold">Your Bra Size</h3>
              {size.error ? (
                <p className="text-red-500">{size.error}</p>
              ) : (
                <>
                  <p><strong>US:</strong> {size.usSize}</p>
                  <p><strong>UK:</strong> {size.ukSize}</p>
                  <p><strong>EU:</strong> {size.euSize}</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Converter Section */}
        <div className="p-4 max-w-md w-80 bg-white shadow-lg rounded-xl">
          <h2 className="text-xl font-semibold mb-4">
            Bra Size Converter
            <button
              onClick={() => setConvertBraIsModalOpen(true)}
              className="ml-2 mb-3 text-red-500 hover:text-red-400"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>
          <div className="mb-2">
            <label className="block">Underbust (in inches):</label>
            <input
              type="number"
              value={underbust}
              onChange={(e) => setUnderbust(Number(e.target.value))}
              className="border p-2 w-full rounded"
            />
          </div>
          <div className="mb-2">
            <label className="block">Bust (in inches):</label>
            <input
              type="number"
              value={bust}
              onChange={(e) => setBust(Number(e.target.value))}
              className="border p-2 w-full rounded"
            />
          </div>
          <div className="mb-2">
            <label className="block">Region:</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="border p-2 w-full rounded"
            >
              {Object.keys(braSizeChart).map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleConvert}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full"
          >
            Convert
          </button>
          <p className="mt-4 text-lg font-bold">Bra Size: {convertedSize}</p>
        </div>

        {/* Bra Fit Tips */}
        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 max-w-xl">
          <h3 className="font-bold">1. Band Issues</h3>
          <p>✅ Rides up: Try a smaller band.<br />✅ Digs in: Try a larger band.</p>
          <h3 className="font-bold mt-2">2. Cup Problems</h3>
          <p>✅ Spillage: Go up a cup size.<br />✅ Gaps: Go down a cup size.</p>
          <h3 className="font-bold mt-2">3. Strap Discomfort</h3>
          <p>✅ Slipping: Tighten or smaller band.<br />✅ Digging: Try wider straps or better support.</p>
          <h3 className="font-bold mt-2">4. Underwire</h3>
          <p>✅ Digs in: Cup too small.<br />✅ Too low: Band too loose.</p>
        </div>

        {/* Modal: Bra Calculator Info */}
        <Dialog open={BraIsModalOpen} onClose={() => setBraIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4 text-gray-800">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Bra Size Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Select unit (inches/cm).</li>
                <li>Enter band and bust size.</li>
                <li>Click "Calculate" to see results.</li>
              </ul>
              <button
                onClick={() => setBraIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>

        {/* Modal: Bra Converter Info */}
        <Dialog open={ConvertBraIsModalOpen} onClose={() => setConvertBraIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4 text-gray-800">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Bra Size Converter</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter underbust and bust (in inches).</li>
                <li>Select your region (US, CA, AU, NZ).</li>
                <li>Click "Convert" to see size.</li>
              </ul>
              <button
                onClick={() => setConvertBraIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </Otherlayout>
  );
}
