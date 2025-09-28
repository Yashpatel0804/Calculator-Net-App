'use client';
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';

const SequenceCalculator = () => {
  const [arithValues, setArithValues] = useState({ a1: '', d: '', n: '' });
  const [arithResult, setArithResult] = useState(null);

  const [geoValues, setGeoValues] = useState({ a: '', r: '', n: '' });
  const [geoResult, setGeoResult] = useState(null);

  const [fibN, setFibN] = useState('');
  const [fibResult, setFibResult] = useState(null);

  const handleArithChange = (e) => {
    setArithValues({ ...arithValues, [e.target.name]: e.target.value });
  };

  const handleGeoChange = (e) => {
    setGeoValues({ ...geoValues, [e.target.name]: e.target.value });
  };

  const calculateArithmetic = async () => {
    const response = await fetch('http://localhost:5000/sequence/arithmetic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(arithValues),
    });
    const data = await response.json();
    setArithResult(data);
  };

  const calculateGeometric = async () => {
    const response = await fetch('http://localhost:5000/sequence/geometric', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geoValues),
    });
    const data = await response.json();
    setGeoResult(data);
  };

  const calculateFibonacci = async () => {
    const response = await fetch('http://localhost:5000/sequence/fibonacci', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ n: fibN }),
    });
    const data = await response.json();
    setFibResult(data);
  };

  
    const clearArithmetic = () => {
      setArithValues({ a1: '', d: '', n: '' });
      setArithResult(null);
    };
  
    const clearGeometric = () => {
      setGeoValues({ a: '', r: '', n: '' });
      setGeoResult(null);
    };

    const clearFibonacci = () => {
        setFibN('');
        setFibResult(null);
      };
  
  return (
    <MathLayout>
      <div className='flex flex-col items-center -ml-12'>
        <div className="bg-white p-4 text-gray-800 rounded-lg space-x-2 shadow-lg w-80 max-w-xl mb-4">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Arithmetic Sequence Calculator</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-600">Enter the first number:</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-md"
                type="number"
                name="a1"
                placeholder="the first number"
                value={arithValues.a1}
                onChange={handleArithChange}
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-600">Enter the common difference:</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-md"
                type="number"
                name="d"
                placeholder="common difference (d)"
                value={arithValues.d}
                onChange={handleArithChange}
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-600">Enter the nth number to obtain:</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-md"
                type="number"
                name="n"
                placeholder="the nth number to obtain"
                value={arithValues.n}
                onChange={handleArithChange}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button
              onClick={calculateArithmetic}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Calculate
            </button>
            <button
              onClick={clearArithmetic}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Clear
            </button>
          </div>

          {arithResult !== null && (
              <p className="mt-4 text-lg font-medium">
                {arithResult.n}ᵗʰ value: {arithResult.value}
              </p>
            )}
        </div>

        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-80 max-w-xl mb-4">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Geometric Sequence Calculator</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-600">Enter the first number:</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-md"
                type="number name (a)"
                name="a"
                placeholder="the first number"
                value={geoValues.a}
                onChange={handleGeoChange}
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-600">Enter the common ratio:</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-md"
                type="number"
                name="r"
                placeholder="common ratio (r)"
                value={geoValues.r}
                onChange={handleGeoChange}
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-600">Enter the nth number to obtain:</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-md"
                type="number"
                name="n"
                placeholder="the nth number to obtain"
                value={geoValues.n}
                onChange={handleGeoChange}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button
              onClick={calculateGeometric}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Calculate
            </button>
            <button
              onClick={clearGeometric}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Clear
            </button>
          </div>

          {geoResult !== null && (
              <p className="mt-4 text-lg font-medium">
                {geoResult.n}ᵗʰ value: {geoResult.value}
              </p>
            )}
        </div>
      

      {/* Content of Fibonacci calculator */}
      <div className="border border-gray-300 p-6 rounded-2xl shadow-md bg-white max-w-xl mx-auto">
      <h2 className="text-xl font-bold text-blue-800 mb-2">Fibonacci Sequence Calculator</h2>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-600">Enter the term position (n):</label>
        <input
  className="w-full p-2 border border-gray-300 rounded-md"
  type="number"
  placeholder="Enter the term position (n)"
  value={fibN}
  onChange={(e) => setFibN(e.target.value)}
/>

      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-4">
        <button
          onClick={calculateFibonacci}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          Calculate
        </button>
        <button
          onClick={clearFibonacci}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          Clear
        </button>
      </div>

     {fibResult !== null && (
  <p className="mt-4 text-lg font-medium">
    {isNaN(fibResult.value)
      ? fibResult.value
      : `${fibResult.n}ᵗʰ value: ${fibResult.value}`}
  </p>
)}

    </div>
    </div>

         {/* Content of Scientific Notation calculator */}
      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
      <h1 className='font-bold'>What is Sequence calculator?</h1>
        <p>A sequence calculator is a tool used to compute terms in mathematical sequences. In your current file </p>
        <h4 className="font-bold ">What is Arithmetic Sequence?</h4>
        <p>An arithmetic sequence is a number sequence in which the difference between each successive term remains constant. This difference can either be positive or negative, and dependent on the sign will result in terms of the arithmetic sequence tending towards positive or negative infinity.</p>
        <p>An arithmetic sequence is a list of numbers such that:
        a,a+d,a+2d,a+3d,…</p>
        <li>a is the first term.</li>
        <li>d is the common difference between terms.</li>
        <li>n is the first number.</li>
       
        <h4 className="font-bold ">What is Geometric Sequence?</h4>
        <p>A geometric sequence is a sequence of numbers where each term after the first is found by multiplying the previous term by a fixed, non-zero number called the common ratio.</p>
        <p>A geometric sequence is of the form:
        a,ar,ar2,ar3,...</p>
        <li>a = first term</li>
        <li>r = common ratio (≠ 0)</li>
        <li>n = the term number</li>
        <p>EX:  	1, 2, 4, 8, 16, 32, 64, 128, ...</p>
        <h4 className='font-bold'>What is Fibonacci Sequence?</h4>
        <p>The Fibonacci Sequence Calculator is a simple tool that helps you compute numbers in the Fibonacci sequence, either by generating a list or finding a specific term.</p>
        <p>0,1,1,2,3,5,8,13,21,34,55,…</p>
        <h6 className='font-bold'>How it works?</h6>
        <li>Return the n-th Fibonacci number</li>
        <li>Optionally show the full sequence up to n</li>
        <li>Display the recursive relation used</li>
        <p>Ex.Input: n = 7</p>
        <p>Output:</p>
        <li>Fibonacci Number F₇ = 13</li>
        <li>Sequence: 0, 1, 1, 2, 3, 5, 8, 13</li>
      </div>
    </MathLayout>
  );
};

export default SequenceCalculator;