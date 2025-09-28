'use client';
import React, { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function GcfCalculator() {
  const [numbers, setNumbers] = useState(''); // State for input numbers
  const [gcf, setGcf] = useState(null); // State for the GCF result
  const [isHelpOpen, setIsHelpOpen] = useState(false); // State for help dialog visibility

  // GCF utility function
  const findGCF = (numbers) => {
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    return numbers.reduce((acc, val) => gcd(acc, val));
  };

  const calculateGCF = async () => {
    const numArray = numbers
      .split(',')
      .map(num => parseInt(num.trim()))
      .filter(num => !isNaN(num) && num > 0);
  
    if (numArray.length < 2) {
      setGcf("Please enter at least two positive integers.");
      return;
    }
  
    try {
      const res = await fetch('http://localhost:5000/api/gcf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ numbers: numArray })
      });
  
      const data = await res.json();
      if (res.ok) {
        setGcf(data.gcf);
      } else {
        setGcf(data.error || "An error occurred.");
      }
    } catch (error) {
      console.error(error);
      setGcf("Failed to connect to the backend.");
    }
  };
  

  const clear = () => {
    setNumbers('');
    setGcf(null);
  };

  return (
    <MathLayout>
      <div className="flex-1 -ml-10">
        <div className="max-w-md p-6 w-72 bg-white text-black rounded-2xl shadow-xl space-y-6">
          <h1 className="text-2xl font-bold text-center">
            GCF Calculator
            <button
              onClick={() => setIsHelpOpen(true)}
              className="text-red-500 hover:text-red-700 ml-1 mb-2"
            >
              <Info className="w-5 h-5" />
            </button>
          </h1>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Enter numbers (e.g., 48, 64, 16):
          </label>
          <input
            type="text" // Input type for numbers
            className="w-full border rounded-md p-2"
            placeholder="Enter numbers(e.g., 48, 64, 16)"
            value={numbers}
            onChange={(e) => setNumbers(e.target.value)}
          />

          <div className="flex gap-4">
            <button
              onClick={calculateGCF}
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

          {gcf !== null && (
            <div className="text-center text-xl font-semibold">
              GCF: {gcf}
            </div>
          )}
        </div>
      </div>

      <Dialog open={isHelpOpen} onClose={() => setIsHelpOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">GCF Help</Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">
              The GCF (Greatest Common Factor) is the largest number that evenly divides two or more numbers.
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Enter two or more positive integers separated by commas in the input field.</li>
                <li> Click the "Calculate" button to find the GCF of the entered numbers.</li>
                <li> Click the "Clear" button to reset the input fields..</li>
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

      {/* Content of GCF calculator page */}
      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 ml-4 mb-10 mx-auto max-w-xl">
      <h1 className='font-bold text-base'>How to Calculate the GCF</h1>
      <h2 className='font-bold'>What is the Greatest Common Factor (GCF)?</h2>
      <p>In mathematics, the greatest common factor (GCF), also known as the greatest common divisor, of two (or more) non-zero integers a and b, is the largest positive integer by which both integers can be divided. It is commonly denoted as GCF(a, b). For example, GCF(32, 256) = 32.</p>
      <h3 className='font-bold'>1.Prime Factorization:</h3>
         <p>Factor each number into its prime factors.</p>
         <p>Identify the common prime factors.</p>
         <p>Multiply the common prime factors to get the GCF.</p>
      <h3 className='font-bold'>2.Listing Factors:</h3>
         <p>List all factors of each number.</p>
         <p>Identify the largest factor that appears in all lists.</p>
      <h3 className='font-bold'>3.Example::</h3>
          <p>Input: 48, 64, 16</p>
          <p>Calculation:
            Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48
            Factors of 64: 1, 2, 4, 8, 16, 32, 64
            Factors of 16: 1, 2, 4, 8, 16
            Common factors: 1, 2, 4, 8, 16
            GCF: 16</p>
      </div>
    </MathLayout>
  );
}