'use client';
import { useState } from "react";
import MathLayout from '@/components/MathLayout';

export default function RatioCalculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [x, setX] = useState('');

  const [originalWidth, setOriginalWidth] = useState('');
  const [originalHeight, setOriginalHeight] = useState('');
  const [scaleFactor, setScaleFactor] = useState('1');
  const [scaleType, setScaleType] = useState('shrink');
  const [newWidth, setNewWidth] = useState('');
  const [newHeight, setNewHeight] = useState('');

  const calculateX = async () => {
    const res = await fetch('http://localhost:5000/api/ratio-x', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ a, b, c })
    });
    const data = await res.json();
    if (data.x !== undefined) {
      setX(data.x);
    } else {
      setX('Error');
    }
  };

  const calculateScale = async () => {
    const res = await fetch('http://localhost:5000/api/scale-ratio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        width: originalWidth,
        height: originalHeight,
        scale_factor: scaleFactor,
        scale_type: scaleType,
      })
    });
    const data = await res.json();
    if (data.new_width !== undefined) {
      setNewWidth(data.new_width);
      setNewHeight(data.new_height);
    } else {
      setNewWidth('Error');
      setNewHeight('Error');
    }
  };

  const clearX = () => {
    setA('');
    setB('');
    setC('');
    setX('');
  };

  const clearScale = () => {
    setOriginalWidth('');
    setOriginalHeight('');
    setScaleFactor('1');
    setScaleType('shrink');
    setNewWidth('');
    setNewHeight('');
  };

  return (
    <MathLayout>
      <div className="flex flex-col gap-8 justify-center items-center mb-22 p-6">
        {/* Ratio Calculator */}
        <div className="p-6 max-w-md bg-white mr-72 shadow-md rounded-md text-gray-800 w-96">
          <h2 className="text-xl font-bold mb-6 text-center">Ratio Calculator</h2>
          <div className="grid grid-cols-3 gap-4 items-center text-center">
            <input type="number" value={a} onChange={(e) => setA(e.target.value)} placeholder="A" className="p-2 border rounded text-center" />
            <span className="text-2xl font-bold">:</span>
            <input type="number" value={b} onChange={(e) => setB(e.target.value)} placeholder="B" className="p-2 border rounded text-center" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 items-center text-center">
            <input type="number" value={c} onChange={(e) => setC(e.target.value)} placeholder="C" className="p-2 border rounded text-center" />
            <span className="text-2xl font-bold">:</span>
            <input type="number" value={x} readOnly placeholder="X" className="p-2 border rounded bg-gray-100 text-center" />
          </div>
          <div className="mt-6 flex gap-4">
            <button onClick={calculateX} className="flex-1 p-2 bg-blue-500 text-white rounded hover:bg-blue-600">Calculate X</button>
            <button onClick={clearX} className="flex-1 p-2 bg-red-500 text-white rounded hover:bg-red-600">Clear X</button>
          </div>
        </div>

        {/* Scale Calculator */}
        <div className="p-6 max-w-md bg-white shadow-md mr-72 rounded-md text-gray-800 w-96">
          <h2 className="text-xl font-bold mb-6 text-center">Ratio Scale Calculator</h2>
          <div className="grid grid-cols-3 gap-4 items-center text-center">
            <input type="number" value={originalWidth} onChange={(e) => setOriginalWidth(e.target.value)} placeholder="Width" className="p-2 border rounded text-center" />
            <span className="text-2xl font-bold">:</span>
            <input type="number" value={originalHeight} onChange={(e) => setOriginalHeight(e.target.value)} placeholder="Height" className="p-2 border rounded text-center" />
          </div>
          <div className="mt-4 flex items-center justify-center gap-4">
            <select value={scaleType} onChange={(e) => setScaleType(e.target.value)} className="p-2 border rounded text-center">
              <option value="shrink">Shrink</option>
              <option value="enlarge">Enlarge</option>
            </select>
            <select value={scaleFactor} onChange={(e) => setScaleFactor(e.target.value)} className="p-2 border rounded text-center">
              <option value="1.25">125%</option>
              <option value="1.5">150%</option>
              <option value="2">200%</option>
            </select>
          </div>
          <div className="mt-6 flex gap-4">
            <button onClick={calculateScale} className="flex-1 p-2 bg-blue-500 text-white rounded hover:bg-blue-600">Calculate</button>
            <button onClick={clearScale} className="flex-1 p-2 bg-red-500 text-white rounded hover:bg-red-600">Clear</button>
          </div>
          <div className="mt-4 p-4 bg-gray-100 rounded text-center">
            <p><strong>New Width:</strong> {newWidth || '-'}</p>
            <p><strong>New Height:</strong> {newHeight || '-'}</p>
          </div>
        </div>
      </div>
    </MathLayout>
  );
}
