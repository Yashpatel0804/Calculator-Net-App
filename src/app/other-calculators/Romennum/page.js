'use client';

import { useState } from 'react';
import OtherLayout from '@/components/OtherLayout';

export default function RomanConverter() {
  const [romanInput, setRomanInput] = useState('');
  const [romanResult, setRomanResult] = useState(null);

  const [dateInput, setDateInput] = useState('');
  const [dateResult, setDateResult] = useState(null);

  const romanMap = {
    M: 1000,
    CM: 900,
    D: 500,
    CD: 400,
    C: 100,
    XC: 90,
    L: 50,
    XL: 40,
    X: 10,
    IX: 9,
    V: 5,
    IV: 4,
    I: 1,
  };

  const toRoman = (num) => {
    if (isNaN(num)) return '';
    let str = '';
    for (let key in romanMap) {
      while (num >= romanMap[key]) {
        str += key;
        num -= romanMap[key];
      }
    }
    return str;
  };

  const fromRoman = (roman) => {
    let str = roman.toUpperCase();
    let num = 0;
    let i = 0;
    while (i < str.length) {
      const two = str.substr(i, 2);
      const one = str.substr(i, 1);
      if (romanMap[two]) {
        num += romanMap[two];
        i += 2;
      } else if (romanMap[one]) {
        num += romanMap[one];
        i += 1;
      } else {
        return null;
      }
    }
    return num;
  };

  const handleRomanConvert = () => {
    if (!romanInput.trim()) return;
    const isNumeric = /^[0-9]+$/.test(romanInput);
    if (isNumeric) {
      setRomanResult(toRoman(parseInt(romanInput)));
    } else {
      const res = fromRoman(romanInput);
      setRomanResult(res !== null ? res : 'Invalid Roman numeral');
    }
  };

  const handleDateConvert = () => {
    if (!dateInput.trim()) return;
    const parts = dateInput.trim().split(/[-./\\\s]/);
    if (parts.length !== 3) {
      setDateResult('Invalid date format');
      return;
    }
    const isNumeric = /^[0-9]+$/.test(parts[0]);
    if (isNumeric) {
      const [y, m, d] = parts;
      setDateResult(`${toRoman(parseInt(y))}/${toRoman(parseInt(m))}/${toRoman(parseInt(d))}`);
    } else {
      const [y, m, d] = parts.map((p) => fromRoman(p));
      if ([y, m, d].includes(null)) {
        setDateResult('Invalid Roman numeral in date');
      } else {
        setDateResult(`${y}/${m}/${d}`);
      }
    }
  };

  return (
    <OtherLayout>
    <div className="min-h-screen p-4 flex flex-col gap-10 items-center justify-start">
      <div className="bg-white p-6 rounded shadow max-w-lg w-full">
        <h2 className="text-xl font-bold mb-2">Roman Numeral Converter</h2>
        <p className="text-sm mb-4">Please provide a number or Roman numeral below to convert to the other format.</p>
        <input
          type="text"
          value={romanInput}
          onChange={(e) => setRomanInput(e.target.value)}
          className="border px-2 py-1 w-full mb-2"
        />
        <div className="flex gap-2">
          <button onClick={handleRomanConvert} className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded">
            Convert
          </button>
          <button onClick={() => { setRomanInput(''); setRomanResult(null); }} className="bg-gray-400 text-white px-4 py-1 rounded">
            Clear
          </button>
        </div>
        {romanResult !== null && (
          <p className="mt-4"><strong>Result:</strong> {romanResult}</p>
        )}
      </div>

      <div className="bg-white p-6 rounded shadow max-w-lg w-full">
        <h2 className="text-xl font-bold mb-2">Roman Numeral Date Converter</h2>
        <p className="text-sm mb-4">
          Please provide a date in numeric or Roman numeral form below to convert to the other format. It accepts - . , / \ | space as separators.
        </p>
        <input
          type="text"
          value={dateInput}
          onChange={(e) => setDateInput(e.target.value)}
          className="border px-2 py-1 w-full mb-2"
        />
        <div className="flex gap-2">
          <button onClick={handleDateConvert} className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded">
            Convert
          </button>
          <button onClick={() => { setDateInput(''); setDateResult(null); }} className="bg-gray-400 text-white px-4 py-1 rounded">
            Clear
          </button>
        </div>
        {dateResult && (
          <p className="mt-4"><strong>Result:</strong> {dateResult}</p>
        )}
      </div>
    </div>
    </OtherLayout>
  );
}
