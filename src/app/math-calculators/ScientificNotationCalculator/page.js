'use client';
import { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import MathLayout from '@/components/MathLayout';

const ScientificNotationCalculator = () => {
  const [input, setInput] = useState('');
  const [scientific, setScientific] = useState('');
  const [engineering, setEngineering] = useState('');
  const [eNotation, setENotation] = useState('');
  const [real, setReal] = useState('');

  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [d, setD] = useState('');
  const [precision, setPrecision] = useState('20');
  const [result, setResult] = useState('');

  const handleConvert = async () => {
    const response = await fetch('http://localhost:5000/convert', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ input })
    });

    if (response.ok) {
      const data = await response.json();
      setScientific(data.scientific);
      setEngineering(data.engineering);
      setENotation(data.eNotation);
      setReal(data.real);
    } else {
      alert('Failed to fetch the data from the server');
    }
  };

  const handleClear = () => {
    setInput('');
    setScientific('');
    setEngineering('');
    setENotation('');
    setReal('');
    setA('');
    setB('');
    setC('');
    setD('');
    setPrecision('20');
    setResult('');
  };

  const calculate = async (operation) => {
    const response = await fetch('http://localhost:5000/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ a, b, c, d, operation, precision })
    });

    if (response.ok) {
      const data = await response.json();
      setResult(data.result);
    } else {
      alert('Failed to calculate the operation');
    }
  };

  return (
    <MathLayout>
      <div className="flex-1 -ml-16">
        {/* CONTAINER for both calculators side-by-side */}
        <div className="flex flex-wrap gap-4 w-80 px-4 mb-6">
          {/* Scientific Notation Converter */}
          <div className="flex-1 min-w-[320px] p-4 bg-white shadow-md rounded text-black space-y-4">
            <h1 className="text-base font-bold">Scientific Notation Converter</h1>
            <p className="text-sm">
              Provide a number below to get its scientific notation, E-notation, engineering notation, and real number format.
            </p>

            {scientific && (
              <>
                <div className="bg-green-700 text-white px-2 py-1 rounded font-semibold text-sm">Result</div>
                <div className="space-y-2 text-sm">
                  <p><strong>Scientific Notation:</strong><br />{scientific}</p>
                  <p><strong>E-Notation:</strong><br />{eNotation}</p>
                  <p><strong>Engineering Notation:</strong><br />{engineering}</p>
                  <p><strong>Real Number:</strong><br />{real}</p>
                </div>
              </>
            )}

            <div className="flex flex-col gap-3 border p-3 rounded bg-gray-100">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="border rounded p-2 text-sm"
                placeholder="Enter number"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleConvert}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex-1"
                >
                  Convert
                </button>
                <button
                  onClick={handleClear}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 flex-1"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Scientific Notation Calculator */}
          <div className="flex-1  min-w-[320px] bg-white shadow-md rounded p-4 space-y-4 text-black">
            <h2 className="text-base font-bold">Scientific Notation Calculator</h2>
            <p className="text-sm">Use the calculator below to perform calculations using scientific notation.</p>

            <div className="grid grid-cols-3 gap-4 items-center">
              <label>X =</label>
              <input value={a} onChange={(e) => setA(e.target.value)} className="border p-2 rounded" placeholder="Base" />
              <input value={b} onChange={(e) => setB(e.target.value)} className="border p-2 rounded" placeholder="Exponent" />

              <label>Y =</label>
              <input value={c} onChange={(e) => setC(e.target.value)} className="border p-2 rounded" placeholder="Base" />
              <input value={d} onChange={(e) => setD(e.target.value)} className="border p-2 rounded" placeholder="Exponent" />

              <label>Precision:</label>
              <input value={precision} onChange={(e) => setPrecision(e.target.value)} className="border p-2 rounded col-span-2" />
            </div>

            <div className="text-sm text-gray-600">Click the buttons below to calculate</div>

            <div className="grid grid-cols-4 gap-2">
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('add')}>X + Y</button>
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('sub')}>X − Y</button>
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('mul')}>X × Y</button>
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('div')}>X / Y</button>
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('pow')}>X^Y</button>
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('sqrt')}>√X</button>
              <button className="bg-blue-500 text-white py-2 rounded" onClick={() => calculate('square')}>X²</button>
              <button className="bg-red-500 text-white py-2 rounded" onClick={handleClear}>Clear</button>
            </div>

            {result && (
              <div className="bg-green-100 border border-green-700 text-green-900 p-4 rounded">
                <strong>Result:</strong> {result}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white p-4 text-gray-800 text-sm rounded-lg shadow-lg w-full grid-cols-1 ml-4 mb-10 mx-auto max-w-xl">
          <h4 className="font-bold">Division</h4>
          <p>Dividing numbers in scientific notation involves two main steps:</p>
          <li>Divide the decimal parts</li>
          <li>Subtract the exponents of the powers of 10.</li>
        </div>
      </div>

      {/* Content of Scientific Notation calculator */}
      <div className="bg-white p-4 text-sm text-gray-800 rounded-lg shadow-lg w-full grid-cols-1 ml-8 mb-10 mx-auto max-w-xl">
        <h2 className="font-bold">What is Scientific Notation Calculator?</h2>
        <p>A Scientific Notation Calculator is a tool that helps you convert numbers into or out of scientific notation, and perform operations like addition, subtraction, multiplication, and division with those numbers.</p>
        <h4 className='font-bold'>Format:</h4>
        <p>A number in scientific notation looks like this:</p>
        <p>a x 10^n</p>
        <p>a is a number greater than or equal to 1 and less than 10 (called the coefficient)</p>
        <p>n is an integer (called the exponent)</p>
        <p>For example, 3.5 x 10^4 is in scientific notation.</p>
        <h4 className='font-bold'>Addition:</h4>
        <p>To add numbers in scientific notation, you must make sure that both numbers have the same exponent.</p>
        <li>Convert both numbers to have the same exponent of 10.</li>
        <li>Add the coefficients (the numbers in front).</li>
        <li>Keep the exponent the same.</li>
        <li>Adjust the final result, if needed, to match proper scientific notation format.</li>
        <h4 className='font-bold'>Subtraction:</h4>
        <p>Just like with addition, to subtract numbers in scientific notation, the exponents of 10 must be the same. If they’re not, you'll need to adjust one of the numbers so both exponents match.</p>
        <li>Rewrite the numbers so they have the same exponent.</li>
        <li>Subtract the coefficients.</li>
        <li>Keep the exponent unchanged.</li>
        <li>Convert the result to proper scientific notation if needed.</li>
        <h4 className="font-bold">Multiplication</h4>
        <p>Multiplying numbers in scientific notation is a straightforward process that involves two main steps:</p>
        <li>Multiply the decimal parts</li>
        <li>Add the exponents of the powers of 10.</li>
      </div>
    </MathLayout>
  );
};

export default ScientificNotationCalculator;
