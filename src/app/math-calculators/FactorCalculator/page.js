'use client';

import { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Dialog } from "@headlessui/react";
import { Info } from "lucide-react";
function getFactors(n) {
  const factors = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) factors.push(i);
  }
  return factors;
}

function getFactorPairs(n) {
  const pairs = [];
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      pairs.push([i, n / i]);
    }
  }
  return pairs;
}

function getPrimeFactors(n) {
  const result = [];
  let num = n;
  for (let i = 2; i <= num; i++) {
    while (num % i === 0) {
      result.push(i);
      num /= i;
    }
  }
  return result;
}

export default function FactorCalculator() {
  const [number, setNumber] = useState('120');
  const [factors, setFactors] = useState([]);
  const [pairs, setPairs] = useState([]);
  const [primeFactors, setPrimeFactors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

 const handleCalculate = async () => {
  const num = parseInt(number);
  if (!isNaN(num) && num > 0) {
    try {
      const res = await fetch('http://localhost:5000/api/factors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: num })
      });

      const data = await res.json();
      if (res.ok) {
        setFactors(data.factors);
        setPairs(data.factor_pairs);
        setPrimeFactors(data.prime_factors);
      } else {
        alert(data.error || 'An error occurred.');
      }
    } catch (error) {
      alert('Failed to fetch data from backend');
      console.error(error);
    }
  }
};


  const handleClear = () => {
    setNumber('');
    setFactors([]);
    setPairs([]);
    setPrimeFactors([]);
  };

  return (
    <MathLayout>
        <div className='flex-1 -ml-16'>
         <div className="max-w-sm mx-auto  w-80 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center">Factor Calculator
      <button onClick={() => setIsModalOpen(true)} className="text-red-500 hover:text-red-400">
            <Info className="w-4 h-4 ml-2" />
          </button>
      </h2>
        <label className="text-lg">Enter a number:</label>
        <div className="flex flex-col items-center gap-4">
        <input
          className="border p-2 rounded w-full"
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter a number"
        />
        <div className="flex gap-4 w-full justify-center">
          <button
            onClick={handleCalculate}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Calculate
          </button>
          <button
            onClick={handleClear}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear
          </button>
        </div>
        {factors.length > 0 && (
          <div className="bg-gray-100 p-3 rounded w-full space-y-3">
            <p><strong>Factors:</strong> {factors.join(', ')}</p>
            <p><strong>Factor Pairs:</strong> {pairs.map(p => `(${p[0]}, ${p[1]})`).join(' ')}</p>
            <p><strong>Prime Factors:</strong> {number} = {primeFactors.join(' × ')}</p>
          </div>
        )}
      </div>
    </div>
    </div>

   {/* Content of scientific calculator */}
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-80 ml-4  mb-10 mx-auto max-w-xl">
        <h2 className="font-bold">What is a Factor Calculator?</h2>
        <p>A Factor Calculator is a tool that finds all the factors, factor pairs, and prime factors of a given number.</p>
        <p>Factors are numbers that divide evenly into the given number.</p>
        <p>Factor Pairs are two numbers that multiply to give the original number.</p>
        <p>Prime Factors are the prime numbers that multiply to make the original number.</p>
        <h4>1. Factors</h4>
        <p>All the whole numbers that divide a given number without leaving a remainder.</p>
        <p>Example: For 12, the factors are:
        1, 2, 3, 4, 6, 12</p>
        <h4> 2. Factor Pairs</h4>
        <p>Two numbers that multiply together to give the original number.</p>
        <p>For 12, the factor pairs are:
        (1, 12), (2, 6), (3, 4)</p>
        <h4>3. Prime Factors</h4>
        <p>The prime numbers that multiply together to make the original number.</p>
        <p>For 12, the prime factorization is:
        2 × 2 × 3</p>
    </div>

    <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">
              Factor Calculator Help
            </Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">
              This calculator helps you find all the factors, factor pairs, and prime factors of a given number.
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Enter a positive whole number in the input field.</li>
                <li>Click <strong>Calculate</strong> to see all its factors.</li>
                <li>You'll also get the factor pairs and prime factorization.</li>
                <li>Click <strong>Clear</strong> to reset and enter a new number.</li>
              </ul>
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
}