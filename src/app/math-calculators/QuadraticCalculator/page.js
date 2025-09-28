'use client';
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
function parseFraction(input) {
  if (input.includes('/')) {
    const [numerator, denominator] = input.split('/').map(Number);
    return numerator / denominator;
  }
  return parseFloat(input);
}

function solveQuadratic(a, b, c) {
  const discriminant = b * b - 4 * a * c;
  if (discriminant > 0) {
    const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    return [`x = ${root1}`, `x = ${root2}`];
  } else if (discriminant === 0) {
    const root = -b / (2 * a);
    return [`x = ${root}`];
  } else {
    const realPart = -b / (2 * a);
    const imagPart = Math.sqrt(-discriminant) / (2 * a);
    return [
      `x = ${realPart} + ${imagPart}i`,
      `x = ${realPart} - ${imagPart}i`
    ];
  }
}

export default function QuadraticCalculator() {
  const [a, setA] = useState("1");
  const [b, setB] = useState("1");
  const [c, setC] = useState("1/4");
  const [results, setResults] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCalculate = async () => {
    const aVal = parseFraction(a);
    const bVal = parseFraction(b);
    const cVal = parseFraction(c);
  
    try {
      const response = await fetch('http://localhost:5000/solve-quadratic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ a: aVal, b: bVal, c: cVal }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        setResults([data.error || 'Something went wrong.']);
        return;
      }
  
      setResults(data.roots);
    } catch (error) {
      setResults(['Error connecting to API.']);
    }
  };
  

  const handleClear = () => {
    setA("1");
    setB("1");
    setC("1/4");
    setResults([]);
  };

  return (
    <MathLayout>
    <div className='flex-1 -ml-12'>
    <div className="max-w-md mx-auto text-black w-80 bg-white p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-bold mb-4 text-center">Quadratic Equation Solver
      <button
            onClick={() => setIsModalOpen(true)}
            className="text-red-500 ml-1 hover:text-red-400"
        >
                        <Info className="w-4 h-4" />
                    </button>
      </h2>
      <div className="flex flex-col gap-4 items-center">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <label className="min-w-[20px]">a =</label>
            <input 
              className="border p-2 rounded w-32" 
              value={a} 
              onChange={(e) => setA(e.target.value)} 
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="min-w-[20px]">b =</label>
            <input 
              className="border p-2 rounded w-32" 
              value={b} 
              onChange={(e) => setB(e.target.value)} 
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="min-w-[20px]">c =</label>
            <input 
              className="border p-2 rounded w-32" 
              value={c} 
              onChange={(e) => setC(e.target.value)} 
            />
          </div>
        </div>
        <p className="text-sm text-gray-500 text-center">Fractional values such as 3/4 can be used.</p>
        <div className="flex justify-center gap-3">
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
        {results.length > 0 && (
          <div className="mt-4 bg-gray-100 p-3 rounded w-full">
            <h3 className="font-semibold">Results:</h3>
            <ul className="list-disc list-inside">
              {results.map((res, idx) => (
                <li key={idx}>{res}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
    </div>
          {/* Content of scientific calculator */}
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-80 ml-4  mb-10 mx-auto max-w-xl">
        <h2 className="font-bold">What is Quadratic Calculator?</h2>
        <p>A Quadratic Calculator is a tool used to solve quadratic equations of the standard form:
        ax² + bx + c = 0
        </p>
        <li>a, b, and c are constants (real numbers),</li>
        <li>x is the variable or unknown we're solving for,</li>
        <li>a ≠ 0 otherwise it becomes linear, not quadratic.</li>
        <p>It calculates the roots (or solutions) of the equation using the quadratic formula:
        x= -b± √(b²-4ac) / 2a
        </p>
        <li>ax²: This is the quadratic term. It's what makes the equation quadratic because it involves x².</li>
        <li>bx: This is the linear term.</li>
        <li>c: This is the constant term.</li>
        <li>= 0: We're solving to find the values of x that make the equation true — i.e., when the left-hand side equals zero.</li>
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
              <br />
              <span className="font-semibold">Note:</span> This calculator is not for decimals or negative numbers.
              <br />
             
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