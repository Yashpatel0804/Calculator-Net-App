'use client';
import { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import MathLayout from '@/components/MathLayout';
export default function HexCalculator() {
  const [hex1, setHex1] = useState('');
  const [hex2, setHex2] = useState('');
  const [operator, setOperator] = useState('+');
  const [hexResult, setHexResult] = useState('');
  const [decimalResult, setDecimalResult] = useState(null);
  const [hexToDecimal, setHexToDecimal] = useState('');
  const [decimalFromHex, setDecimalFromHex] = useState(null);
  const [decimalToHex, setDecimalToHex] = useState('');
  const [hexFromDecimal, setHexFromDecimal] = useState('');

  const calculateHexOperation = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/hex-calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hex1, hex2, operator }),
      });
      const data = await res.json();
      if (res.ok) {
        setHexResult(data.hexResult);
        setDecimalResult(data.decimalResult);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };
  
  const convertHexToDecimal = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/hex-to-decimal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hexValue: hexToDecimal }),
      });
      const data = await res.json();
      if (res.ok) {
        setDecimalFromHex(data.decimalResult);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };
  
  const convertDecimalToHex = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/decimal-to-hex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decimalValue: decimalToHex }),
      });
      const data = await res.json();
      if (res.ok) {
        setHexFromDecimal(data.hexResult);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };
  

  const clearHexOperation = () => {
    setHex1('');
    setHex2('');
    setHexResult('');
    setDecimalResult(null);
  };

  

  const clearHexToDecimal = () => {
    setHexToDecimal('');
    setDecimalFromHex(null);
  };

  

  const clearDecimalToHex = () => {
    setDecimalToHex('');
    setHexFromDecimal('');
  };

  return (
    <MathLayout>
      <div className='flex-1 -ml-12'>
    <div className="max-w-md mx-auto p-6 w-72 bg-white shadow-md rounded text-black space-y-6 ">
      <h1 className="text-2xl font-bold text-center">Hex Calculator</h1>

      {/* Hex Operation */}
      <div>
        <h2 className="text-lg font-semibold">Hexadecimal Calculation—Add, Subtract, Multiply, or Divide</h2>
        <div className="flex gap-2 mt-2">
          <input
            type="text"
            placeholder="Hex 1"
            value={hex1}
            onChange={(e) => setHex1(e.target.value)}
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
            placeholder="Hex 2"
            value={hex2}
            onChange={(e) => setHex2(e.target.value)}
            className="w-1/2 border rounded p-2"
          />
        </div>
        <div className="flex gap-2 mt-2">
          <button
            onClick={calculateHexOperation}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={clearHexOperation}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear
          </button>
        </div>
        {hexResult && (
          <div className="mt-2 font-semibold">Hex Result: {hexResult}</div>
        )}
        {decimalResult !== null && (
          <div className="mt-1 font-semibold">Decimal Result: {decimalResult}</div>
        )}
      </div>

      {/* Hex to Decimal */}
      <div>
        <h2 className="text-lg font-semibold">Convert Hexadecimal Value to Decimal Value</h2>
        <input
          type="text"
          placeholder="Hex Value"
          value={hexToDecimal}
          onChange={(e) => setHexToDecimal(e.target.value)}
          className="w-full border rounded p-2 mt-2"
        />
        <div className="flex gap-2 mt-2">
          <button
            onClick={convertHexToDecimal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={clearHexToDecimal}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear
          </button>
        </div>
        {decimalFromHex !== null && (
          <div className="mt-2 font-semibold">Decimal: {decimalFromHex}</div>
        )}
      </div>

      {/* Decimal to Hex */}
      <div>
        <h2 className="text-lg font-semibold">Convert Decimal Value to Hexadecimal Value</h2>
        <input
          type="text"
          placeholder="Decimal Value"
          value={decimalToHex}
          onChange={(e) => setDecimalToHex(e.target.value)}
          className="w-full border rounded p-2 mt-2"
        />
        <div className="flex gap-2 mt-2">
          <button
            onClick={convertDecimalToHex}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={clearDecimalToHex}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear
          </button>
        </div>
        {hexFromDecimal && (
          <div className="mt-2 font-semibold">Hex: {hexFromDecimal}</div>
        )}
      </div>
    </div>

    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-full mb-10 mx-auto max-w-xl mt-5">
    <p>Just like with decimal multiplication, you multiply digits and add any carry. When multiplying two hex digits:
        Convert each to decimal.
        Multiply them as regular numbers.
        Convert the result back to hexadecimal.</p>
       <h4 className='font-bold'>Hexadecimal  Divison</h4>
       <p>Hexadecimal (base-16) division is similar to decimal division but uses the digit set</p>
       <p>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A (10), B (11), C (12), D (13), E (14), F (15)</p>
       <p>Convert the hexadecimal numbers into decimal.
       Perform the division as you would in decimal.
       Convert the result back into hexadecimal.
       </p>
    </div>
    </div>

          {/* Content of Rounding calculator */}
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
    <h2 className="font-bold">What is Hex Calculator?</h2>
        <p>A Hex Calculator is a digital tool or utility that performs mathematical operations using the hexadecimal (base-16) number system. It's commonly used by software developers, computer engineers, and digital electronics professionals.</p>
       <h4 className='font-bold'> How to Convert Decimal to Hexadecimal?</h4>
       <p>Hexadecimal is a base-16 system. To convert a decimal number to hexadecimal.</p>
       <li>Divide the decimal number by 16.</li>
       <li>Write down the remainder (this becomes part of your hex number).</li>
       <li>Update the decimal number to the quotient from the division.</li>
       <li> Repeat the process until the quotient is 0.</li>
       <li>Read the remainders in reverse</li>

       <h4 className='font-bold'>Hexadecimal  Addition</h4>
        <p>Hexadecimal (base-16) addition works similarly to decimal or binary addition but uses digits from 0 to F.</p>
        <p>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A (10), B (11), C (12), D (13), E (14), F (15)
        </p>

       <h4 className='font-bold'>Hexadecimal  Subtraction</h4>
        <p>Hexadecimal (base-16) subtraction works similarly to decimal subtraction, but it uses digits from 0 to F.</p>
        <p>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A (10), B (11), C (12), D (13), E (14), F (15) </p>
        <p>If the digit you’re subtracting is larger than the digit being subtracted from, you need to borrow from the next digit</p>
        <p>When borrowing in hex, you borrow 16</p>
       <h4 className='font-bold'>Hexadecimal  Multiplication</h4>
        <p>Hexadecimal (base-16) multiplication works similarly to decimal multiplication, but uses digits from 0 to F.</p>
        <p>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A (10), B (11), C (12), D (13), E (14), F (15) </p>
        {/* <p>Just like with decimal multiplication, you multiply digits and add any carry. When multiplying two hex digits:
        Convert each to decimal.
        Multiply them as regular numbers.
        Convert the result back to hexadecimal.
</p> */}
       {/* <h4 className='font-bold'>Hexadecimal  Divison</h4>
       <p>Hexadecimal (base-16) division is similar to decimal division but uses the digit set</p>
       <p>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A (10), B (11), C (12), D (13), E (14), F (15)</p>
       <p>Convert the hexadecimal numbers into decimal.
       Perform the division as you would in decimal.
       Convert the result back into hexadecimal.
       </p> */}
    </div>
    
    </MathLayout>
  );
}