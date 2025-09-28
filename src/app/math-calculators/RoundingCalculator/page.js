'use client';
import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { Info } from 'lucide-react';
import MathLayout from '@/components/MathLayout';

export default function RoundingCalculator() {
  const [number, setNumber] = useState('');
  const [precision, setPrecision] = useState('whole');
  const [result, setResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCalculate = async () => {
  const num = parseFloat(number);
  if (isNaN(num)) return;

  try {
    const res = await fetch("http://localhost:5000/round-number", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ number: num, precision }),
    });

    const data = await res.json();

    if (!res.ok) {
      setResult(data.error || "Something went wrong.");
      return;
    }

    setResult(data.rounded);
  } catch (err) {
    setResult("Error connecting to API.");
  }
};


  const handleClear = () => {
    setNumber('');
    setResult(null);
    setPrecision('whole');
  };

  return (
    <MathLayout>
      <div className="flex-1 -ml-12">
    <div className="max-w-sm mx-auto p-6 w-72 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center">Rounding Calculator
      <button
                        onClick={() => setIsModalOpen(true)}
                        className="text-red-500 ml-2 hover:text-red-400"
                    >
                        <Info className="w-4 h-4" />
                    </button>
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Number</label>
          <input
            type="text"
            className="w-full border rounded p-2"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="Enter number"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Precision</label>
          <select
            value={precision}
            onChange={(e) => setPrecision(e.target.value)}
            className="w-full border rounded p-2"
          >
            <option value="Decimal" className='font-bold'>Decimal</option>
            <option value="Tenths(1)">Tenths(1)</option>
            <option value="Hundredths(2)" className='-mr-10'>Hundredths(2)</option>
            <option value="Thousands(3)">Thousands(3)</option>
            <option value="Ten Thousands(4)">Ten Thousands(4)</option>
            <option value="Hundredths Thousands(4)">Hundredths Thousands(5)</option>
            <option value="Millions(6)"> Millions(6)</option>
           
 
            <option value="whole" className='font-bold'>Whole Number</option>
            <option value="Ones(0)">Ones(0)</option>
            <option value="Tens(-1)">Tens(-1)</option>
            <option value="Hundredths(-2)">Hundredths(-2)</option>
            <option value="Thousandths(-3)">Thousandths(-3)</option>
            <option value="Millions(-6)">Millions(-6)</option>

            <option value="Fraction" className='font-bold'> Fraction</option>
            <option value="1/2">1/2</option>
            <option value="1/4">1/4</option>
            <option value="1/8">1/8</option>
            <option value="1/16">1/16</option>
            <option value="1/32">1/32</option>
            <option value="1/64">1/64</option>
          </select>
        </div>
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleCalculate}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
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
        {result !== null && (
          <div className="bg-green-100 text-green-800 p-3 rounded text-center font-semibold">
            Result: {result}
          </div>
        )}
      </div>
    </div>
    </div>

    {/* Content of Rounding calculator */}
           
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 ml-4  mb-10 mx-auto max-w-xl">
        <h2 className="font-bold">What is Rounding Calculator?</h2>
        <p>A Rounding Number Calculator is a tool used to round numbers to the nearest whole number, decimal place (like tenths or hundredths), or fractional value (like 1/2, 1/4, etc.), based on the selected precision.</p>
        <h4 className='font-bold'>Rounding Methods:</h4>
        <li>Round Half-Up</li>
        <p>This is the most common method.If the digit after the rounding place is 5 or more, the number is rounded up.
        Example:
        2.5 → 3
        2.4 → 2</p>
        <li> Round Half-Down</li>
        <p>If the digit after the rounding place is less than 5, round down.If it is exactly 5, also round down.
        Example:
        2.5 → 2
        2.6 → 3</p>
        <li> Round Ceiling-Up</li>
        <p>Rounds the number upward to the nearest selected precision regardless of the decimal.
        Example:
        2.1 → 3
        2.9 → 3</p>
        <li>Round Ceiling-Down</li>
        <p>Always rounds down to the nearest integer (or precision), regardless of whether the number is positive or negative.
        Example:
        2.9 → 2
        -2.1 → -3</p>
        <li>Round Half to Even</li>
        <p>If the number is exactly halfway between two others, it is rounded to the nearest even number.Reduces rounding bias in large datasets.
        Example:
        2.5 → 2
        3.5 → 4
        </p>
        <li>Round Half to Odd</li>
        <p>Opposite of half to even.
        If the number is exactly halfway, it is rounded to the nearest odd number.
        Example:    
        2.5 → 3
        4.5 → 5 </p>
        <li>Round Half Away from Zero</li>
        <p>If the number is exactly halfway, it is rounded up, away from zero.
        Example:
        2.5 → 3 
        -2.5 → -3</p>
        <li>Round Half Towards Zero</li>
        <p>If the number is exactly halfway, it is rounded down, toward zero.
        Example:
        2.5 → 2
        -2.5 → -2</p>
        <li>Rounding to Fractions</li>
        <p>Rounds the number to the nearest specified fraction such as 1/2, 1/4, 1/8, etc.Very useful in measurements and construction.
        Example (to 1/4):
        2.62 → 2.5
        2.74 → 2.75</p>

    </div>
    <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">
              Rounding Calculator Help
            </Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">
              This calculator helps you round a number to a selected precision. You can:
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Enter a number in the input field.</li>
                <li>Select the rounding precision: whole number, decimal, or fraction.</li>
                <li>Click <strong>Calculate</strong> to round the number accordingly.</li>
                <li>Click <strong>Clear</strong> to reset and enter a new value.</li>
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