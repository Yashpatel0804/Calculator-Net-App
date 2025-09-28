'use client';
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';

export default function BinaryCalculator() {
  const [binary1, setBinary1] = useState('');
  const [binary2, setBinary2] = useState('');
  const [operator, setOperator] = useState('+');
  const [binaryResult, setBinaryResult] = useState('');
  const [decimalResult, setDecimalResult] = useState(null);
  const [binaryToDecimal, setBinaryToDecimal] = useState('');
  const [decimalFromBinary, setDecimalFromBinary] = useState(null);
  const [decimalToBinary, setDecimalToBinary] = useState('');
  const [binaryFromDecimal, setBinaryFromDecimal] = useState('');

  const API_BASE = 'http://localhost:5000';

  const calculateBinaryOperation = async () => {
    try {
      const res = await fetch(`${API_BASE}/binary-calc`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ binary1, binary2, operator }),
      });
      const data = await res.json();
      if (res.ok) {
        setBinaryResult(data.binaryResult);
        setDecimalResult(data.decimalResult);
      } else {
        setBinaryResult('');
        setDecimalResult(null);
        alert(data.error);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const convertBinaryToDecimal = async () => {
    try {
      const res = await fetch(`${API_BASE}/binary-to-decimal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ binary: binaryToDecimal }),
      });
      const data = await res.json();
      if (res.ok) {
        setDecimalFromBinary(data.decimal);
      } else {
        setDecimalFromBinary(null);
        alert(data.error);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const convertDecimalToBinary = async () => {
    try {
      const res = await fetch(`${API_BASE}/decimal-to-binary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decimal: decimalToBinary }),
      });
      const data = await res.json();
      if (res.ok) {
        setBinaryFromDecimal(data.binary);
      } else {
        setBinaryFromDecimal('');
        alert(data.error);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const ClearBinary = () => {
    setBinary1('');
    setBinary2('');
    setBinaryResult('');
    setDecimalResult(null);
  };

  const ClearDecimalToBinary = () => {
    setBinaryToDecimal('');
    setDecimalFromBinary(null);
  };

  const ClearBinaryToDecimal = () => {
    setDecimalToBinary('');
    setBinaryFromDecimal('');
  };

  return (
    <MathLayout>
      <div className="-ml-12">
        <div className="max-w-md mx-auto p-4 w-full bg-white shadow-md rounded text-black space-y-4">
          <h1 className="text-2xl font-bold">Binary Calculator</h1>

          {/* Binary Operation */}
          <div>
            <h2 className="text-lg font-semibold">Binary Calculation—Add, Subtract, Multiply, or Divide</h2>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                placeholder="Binary 1"
                value={binary1}
                onChange={(e) => setBinary1(e.target.value)}
                className="w-1/2 border rounded p-2"
              />
              <select
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                className="border rounded p-2"
              >
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">*</option>
                <option value="/">/</option>
              </select>
              <input
                type="text"
                placeholder="Binary 2"
                value={binary2}
                onChange={(e) => setBinary2(e.target.value)}
                className="w-1/2 border rounded p-2"
              />
            </div>
            <div className="flex gap-4 mt-2 justify-center">
              <button
                onClick={calculateBinaryOperation}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Calculate
              </button>
              <button
                onClick={ClearBinary}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Clear
              </button>
            </div>
            {binaryResult && (
              <div className="mt-2 font-semibold">Binary Result: {binaryResult}</div>
            )}
            {decimalResult !== null && (
              <div className="mt-1 font-semibold">Decimal Result: {decimalResult}</div>
            )}
          </div>

          {/* Binary to Decimal */}
          <div>
            <h2 className="text-lg font-semibold">Convert Binary Value to Decimal Value</h2>
            <input
              type="text"
              placeholder="Binary Value"
              value={binaryToDecimal}
              onChange={(e) => setBinaryToDecimal(e.target.value)}
              className="w-full border rounded p-2 mt-2"
            />
            <div className="flex gap-4 mt-2 justify-center">
              <button
                onClick={convertBinaryToDecimal}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Calculate
              </button>
              <button
                onClick={ClearDecimalToBinary}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Clear
              </button>
            </div>
            {decimalFromBinary !== null && (
              <div className="mt-2 font-semibold">Decimal: {decimalFromBinary}</div>
            )}
          </div>

          {/* Decimal to Binary */}
          <div>
            <h2 className="text-lg font-semibold">Convert Decimal Value to Binary Value</h2>
            <input
              type="text"
              placeholder="Decimal Value"
              value={decimalToBinary}
              onChange={(e) => setDecimalToBinary(e.target.value)}
              className="w-full border rounded p-2 mt-2"
            />
            <div className="flex gap-4 mt-2 justify-center">
              <button
                onClick={convertDecimalToBinary}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Calculate
              </button>
              <button
                onClick={ClearBinaryToDecimal}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Clear
              </button>
            </div>

            {binaryFromDecimal && (
              <div className="mt-2 font-semibold">Binary: {binaryFromDecimal}</div>
            )}
          </div>
        </div>
      </div>
    </MathLayout>
  );
}
