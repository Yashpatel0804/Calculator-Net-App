'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

const FLASK_API_BASE = 'http://localhost:5000';

export default function SlopeCalculator() {
  const [x1, setX1] = useState('');
  const [y1, setY1] = useState('');
  const [x2, setX2] = useState('');
  const [y2, setY2] = useState('');
  const [distance, setDistance] = useState('');
  const [slope, setSlope] = useState('');
  const [angle, setAngle] = useState('');
  const [result, setResult] = useState(null);
  const [result1, setResult1] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function calculate() {
    if (!x1 || !y1 || !x2 || !y2) {
      alert('Please enter all point values');
      return;
    }

    try {
      const response = await fetch(`${FLASK_API_BASE}/slope-distance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ x1, y1, x2, y2 }),
      });
      if (!response.ok) throw new Error('API error');
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Error calculating slope and distance');
    }
  }

  async function calculate1() {
    if (!x1 || !y1 || !distance || (!slope && !angle)) {
      alert('Please fill in required fields.');
      return;
    }

    try {
      const response = await fetch(`${FLASK_API_BASE}/point-slope-distance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ x1, y1, distance, slope, angle }),
      });
      if (!response.ok) {
        const err = await response.json();
        alert(err.error || 'API error');
        return;
      }
      const data = await response.json();
      setResult1(data);
    } catch (error) {
      alert('Error calculating new point');
    }
  }

  function clear() {
    setX1('');
    setY1('');
    setX2('');
    setY2('');
    setResult(null);
  }

  function clear1() {
    setX1('');
    setY1('');
    setDistance('');
    setSlope('');
    setAngle('');
    setResult1(null);
  }

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96 space-y-6">
        {/* Calculator 1 */}
        <div className="max-w-md mx-auto text-black p-4 space-y-4 w-80 bg-white rounded-lg shadow">
          <h1 className="text-lg font-semibold">
            Slope Calculator (Two Points)
            <button onClick={() => setIsModalOpen(true)} className="ml-2">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h1>

          <div className="grid grid-cols-4 gap-2">
            <input
              value={x1}
              onChange={e => setX1(e.target.value)}
              className="border p-2 text-center"
              placeholder="X₁"
              type="number"
            />
            <input
              value={y1}
              onChange={e => setY1(e.target.value)}
              className="border p-2 text-center"
              placeholder="Y₁"
              type="number"
            />
            <input
              value={x2}
              onChange={e => setX2(e.target.value)}
              className="border p-2 text-center"
              placeholder="X₂"
              type="number"
            />
            <input
              value={y2}
              onChange={e => setY2(e.target.value)}
              className="border p-2 text-center"
              placeholder="Y₂"
              type="number"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={calculate}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Calculate
            </button>
            <button
              onClick={clear}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Clear
            </button>
          </div>

          {result && (
            <div className="text-sm space-y-2">
              <p>
                <strong>Distance (d)</strong> ={' '}
                <span className="font-mono">{result.distance}</span>
              </p>
              <p>
                <strong>Slope (m)</strong> ={' '}
                <span className="font-mono">{result.slope}</span>
              </p>
              <p>
                <strong>Line Equation:</strong> <code>{result.lineEq}</code>
              </p>
            </div>
          )}
        </div>

        {/* Calculator 2 */}
        <div className="max-w-xl mx-auto w-80 text-black bg-white p-4 rounded shadow space-y-4">
          <h2 className="text-lg font-bold">Point & Slope to Find Second Point</h2>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center gap-2">
              X₁:
              <input
                value={x1}
                onChange={e => setX1(e.target.value)}
                className="border p-1 w-full"
                type="number"
              />
            </label>
            <label className="flex items-center gap-2">
              Y₁:
              <input
                value={y1}
                onChange={e => setY1(e.target.value)}
                className="border p-1 w-full"
                type="number"
              />
            </label>
            <label className="flex items-center gap-2">
              Distance (d):
              <input
                value={distance}
                onChange={e => setDistance(e.target.value)}
                className="border p-1 w-full"
                type="number"
              />
            </label>
            <label className="flex items-center gap-2">
              Slope (m):
              <input
                value={slope}
                onChange={e => setSlope(e.target.value)}
                className="border p-1 w-full"
                type="number"
              />
            </label>
            <label className="flex items-center gap-2">
              Angle (°):
              <input
                value={angle}
                onChange={e => setAngle(e.target.value)}
                className="border p-1 w-full"
                type="number"
              />
            </label>
          </div>

          <div className="flex gap-3">
            <button
              onClick={calculate1}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Calculate
            </button>
            <button
              onClick={clear1}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Clear
            </button>
          </div>

          {result1 && (
            <div className="text-sm bg-gray-100 border border-gray-300 rounded-lg p-4 space-y-2">
              <p>
                <strong>ΔX:</strong> {result1.dx}
              </p>
              <p>
                <strong>ΔY:</strong> {result1.dy}
              </p>
              <p>
                <strong>Angle (θ):</strong> {result1.theta}°
              </p>
              <p>
                <strong>New Point:</strong> ({result1.x2}, {result1.y2})
              </p>
              <p>
                <strong>Line Equation:</strong> <code>{result1.lineEq}</code>
              </p>
              <p>
                <strong>Y-Intercept:</strong> {result1.yIntercept}
              </p>
              <p>
                <strong>X-Intercept:</strong> {result1.xIntercept !== null ? result1.xIntercept : 'undefined'}
              </p>
            </div>
          )}
        </div>

        {/* Modal */}
        <Dialog
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          className="fixed inset-0 z-10 overflow-y-auto"
        >
          <div className="flex items-center justify-center min-h-screen p-4">
            <Dialog.Panel className="bg-white rounded p-6 max-w-lg mx-auto shadow-lg">
              <Dialog.Title className="text-lg font-bold mb-4">
                How to Use This Calculator
              </Dialog.Title>
              <Dialog.Description className="mb-4 text-sm">
                <ul className="list-disc pl-5 space-y-2">
                  <li>Enter two points (X₁, Y₁) and (X₂, Y₂) to calculate slope, distance, and line equation.</li>
                  <li>Alternatively, provide a starting point (X₁, Y₁), distance, and slope or angle to find the second point.</li>
                  <li>If slope is undefined (vertical line), use the angle input.</li>
                </ul>
              </Dialog.Description>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </FinancialLayout>
  );
}
 