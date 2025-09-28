'use client';
import React, { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function LcmCalculator() {
  const [input, setInput] = useState('');
  const [lcm, setLcm] = useState(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const calculateLCM = async () => {
    const numbers = input
      .replace(/[^0-9, ]+/g, '')
      .split(/[\s,]+/)
      .map((n) => parseInt(n, 10))
      .filter((n) => !isNaN(n) && n > 0);

    if (numbers.length < 2) {
      setLcm('Please enter at least two valid positive integers.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/lcm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ numbers }),
      });

      const data = await res.json();

      if (res.ok) {
        setLcm(`LCM(${numbers.join(', ')}) = ${data.lcm}`);
      } else {
        setLcm(data.error || 'Something went wrong');
      }
    } catch (err) {
      setLcm('Failed to connect to the server.');
      console.error(err);
    }
  };

  const clear = () => {
    setInput('');
    setLcm(null);
  };

  return (
    <MathLayout>
      <div className="flex-1 -ml-10">
        <div className="max-w-md p-6 w-72 text-black  bg-white rounded-2xl shadow-xl space-y-6">
          <h1 className="text-2xl font-bold text-center">
            LCM Calculator
            <button
              onClick={() => setIsHelpOpen(true)}
              className="text-red-500 hover:text-red-700 ml-1 mb-2"
            >
              <Info className="w-5 h-5" />
            </button>
          </h1>

          <label className="block text-sm font-medium text-gray-700 mb-1">
            Enter numbers (e.g., 330 75 450 225):
          </label>
          <textarea
            rows={3}
            className="w-full border rounded-md p-2"
            placeholder="e.g., 330 75 450 225"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <div className="flex gap-4">
            <button
              onClick={calculateLCM}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Calculate
            </button>
            <button
              onClick={clear}
              className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
            >
              Clear
            </button>
          </div>

          {lcm !== null && (
            <div className="text-center text-xl font-semibold">
              {lcm}
            </div>
          )}
        </div>

      <Dialog open={isHelpOpen} onClose={() => setIsHelpOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">LCM Help</Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">
              The LCM (Least Common Multiple) is the smallest number that all given numbers divide into.
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Enter two or more positive integers separated by spaces or commas.</li>
                <li>Click "Calculate" to find their LCM.</li>
                <li>Click "Clear" to reset the field.</li>
              </ul>
            </Dialog.Description>
            <div className="mt-6">
              <button
                onClick={() => setIsHelpOpen(false)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
      </div>
        {/* Content Section */}
        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 ml-5 mb-10 mx-auto max-w-xl">
          <h2 className='font-bold'>Definition of LCM:</h2>
          <p>
            The LCM (Least Common Multiple) is the smallest positive number that is evenly divisible by all the numbers in a set. It is useful in problems involving synchronization or finding common denominators.
          </p>
          <br />
          <h3 className='font-bold'>Example:</h3>
          <p>
            For numbers 4 and 5, the multiples are:
            4 → 4, 8, 12, 16, 20, ...
            5 → 5, 10, 15, 20, ...
            The least common multiple is 20.
          </p>
          <br />
          <h3 className='font-bold'>Usage:</h3>
          <p>
            LCM is often used in scheduling problems, finding common time periods, and working with fractions.
          </p>
        </div>
      
    </MathLayout>
  );
}