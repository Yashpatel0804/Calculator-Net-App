'use client';

import { useState } from 'react';
import axios from 'axios';  // Ensure axios is imported
import FinancialLayout from '@/components/FinancialLayout';

export default function BondCalculator() {
  const [price, setPrice] = useState('');
  const [faceValue, setFaceValue] = useState('100');
  const [yieldRate, setYieldRate] = useState('');
  const [maturity, setMaturity] = useState('');
  const [coupon, setCoupon] = useState('');
  const [couponType, setCouponType] = useState('%');
  const [frequency, setFrequency] = useState('annually');
  const [result, setResult] = useState(null);

  // Function to calculate the bond
  const handleCalculate = async () => {
    try {
      const res = await axios.post('http://localhost:5000/calculate_bond', {
        price,
        faceValue,
        yieldRate,
        maturity,
        coupon,
        couponType,
        frequency,
      });
      setResult(res.data);  // Update result with response from backend
    } catch (error) {
      console.error('Calculation error:', error);
      alert('Failed to calculate bond. Check inputs and try again.');
    }
  };

  // Function to clear inputs
  const clear = () => {
    setPrice('');
    setFaceValue('100');
    setYieldRate('');
    setMaturity('');
    setCoupon('');
    setCouponType('%');
    setFrequency('annually');
    setResult(null);  // Clear the result as well
  };

  return (
    <FinancialLayout>
      <div className="max-w-md mx-auto mt-10 p-4 border shadow rounded bg-white">
        <h1 className="text-xl font-bold text-blue-900 mb-2">Bond Calculator</h1>
        <p className="text-sm mb-4">
          Please enter any four values into the fields below to calculate the fifth. This calculator is for bonds issued/traded at the coupon date.
        </p>

        <div className="space-y-3">
          {/* Price Input */}
          <div>
            <label className="block text-sm">Price</label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border px-2 py-1"
              placeholder="$"
            />
          </div>

          {/* Face Value Input */}
          <div>
            <label className="block text-sm">Face value</label>
            <input
              type="text"
              value={faceValue}
              onChange={(e) => setFaceValue(e.target.value)}
              className="w-full border px-2 py-1"
              placeholder="$100"
            />
          </div>

          {/* Yield Input */}
          <div>
            <label className="block text-sm">Yield</label>
            <input
              type="text"
              value={yieldRate}
              onChange={(e) => setYieldRate(e.target.value)}
              className="w-full border px-2 py-1"
              placeholder="6 %"
            />
          </div>

          {/* Maturity Input */}
          <div>
            <label className="block text-sm">Time to maturity</label>
            <input
              type="text"
              value={maturity}
              onChange={(e) => setMaturity(e.target.value)}
              className="w-full border px-2 py-1"
              placeholder="3 years"
            />
          </div>

          {/* Coupon Input */}
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm">Annual coupon</label>
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="w-full border px-2 py-1"
                placeholder="5"
              />
            </div>

            {/* Coupon Type Select */}
            <div>
              <label className="block text-sm text-white">Type</label>
              <select
                value={couponType}
                onChange={(e) => setCouponType(e.target.value)}
                className="border px-2 py-1"
              >
                <option value="%">%</option>
                <option value="$">$</option>
              </select>
            </div>
          </div>

          {/* Frequency Select */}
          <div>
            <label className="block text-sm">Coupon frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full border px-2 py-1"
            >
              <option value="annually">annually</option>
              <option value="semiannually">semiannually</option>
              <option value="quarterly">quarterly</option>
              <option value="monthly">monthly</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleCalculate}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Calculate
            </button>
            <button
              onClick={clear}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Clear
            </button>
          </div>

          {/* Result Display */}
          {result && (
            <div className="pt-4 text-sm text-gray-700">
              <p>Price: {result.price}</p>
              <p>Yield: {result.yield}%</p>
              <p>Maturity: {result.maturity} years</p>
              <p>Coupon: {result.coupon}</p>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
