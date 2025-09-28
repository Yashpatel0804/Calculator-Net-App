'use client';

import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';
export default function BACCalculator() {
  const initialState = {
    gender: 'male',
    weight: '',
    weightUnit: 'pounds',
    hours: '',
    minutes: '',

    beerAmount: '',
    beerSize: '12oz/330ml bottle',
    beerABV: '5',

    wineAmount: '',
    wineSize: '5oz/150ml cup',
    wineABV: '12',

    liquorAmount: '',
    liquorSize: '1.5oz/50ml shot',
    liquorABV: '40',

    otherAmount: '',
    otherSize: 'Milliliter, ml',
    otherABV: '8',
  };

  const [state, setState] = useState(initialState);
  const [result, setResult] = useState(null);

  const sizeToOz = {
    '12oz/330ml bottle': 12,
    '16oz/473ml can': 16,
    '22oz/650ml bomber': 22,
    '5oz/150ml cup': 5,
    '8oz glass': 8,
    '1.5oz/50ml shot': 1.5,
    '2oz double shot': 2,
    'Milliliter, ml': 0.0338,
    'Ounce, oz': 1,
  };

  const handleChange = (field, value) => {
    setState(prev => ({ ...prev, [field]: value }));
  };

 const calculateBAC = async () => {
  const payload = {
    gender: state.gender,
    weight: state.weight,
    weightUnit: state.weightUnit,
    hours: state.hours,
    minutes: state.minutes,
    beerAmount: state.beerAmount,
    beerSize: state.beerSize,
    beerABV: state.beerABV,
    wineAmount: state.wineAmount,
    wineSize: state.wineSize,
    wineABV: state.wineABV,
    liquorAmount: state.liquorAmount,
    liquorSize: state.liquorSize,
    liquorABV: state.liquorABV,
    otherAmount: state.otherAmount,
    otherSize: state.otherSize,
    otherABV: state.otherABV,
  };

  try {
    const res = await fetch('http://localhost:5000/calculate_bac', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setResult({
      bac: data.bac.toFixed(3),
      hoursToSober: data.hoursToSober.toFixed(1),
    });
  } catch (err) {
    alert('Failed to calculate BAC. Please check your inputs and try again.');
    console.error(err);
  }
};


  const clearAll = () => {
    setState(initialState);
    setResult(null);
  };

  return (
    <HealthLayout>
        <div className='flex -ml-12'>
    <div className="max-w-md mx-auto w-80 p-4  text-black rounded shadow space-y-4 bg-white">
        <h1 className='text-lg font-bold mb-4'>Blood Alcohol Concentration Calculator</h1>
      <div className="flex space-x-4 items-center">
        <label>Gender:</label>
        <label><input type="radio" name="gender" checked={state.gender === 'male'} onChange={() => handleChange('gender', 'male')} /> Male</label>
        <label><input type="radio" name="gender" checked={state.gender === 'female'} onChange={() => handleChange('gender', 'female')} /> Female</label>
      </div>

      <div className="flex space-x-2 items-center">
        <label>Body Weight:</label>
        <input value={state.weight} onChange={e => handleChange('weight', e.target.value)} className="border px-2 py-1 w-20" />
        <select value={state.weightUnit} onChange={e => handleChange('weightUnit', e.target.value)} className="border px-2 py-1">
          <option value="pounds">pounds</option>
          <option value="kilograms">kilograms</option>
        </select>
      </div>

      <div className="flex space-x-2 items-center">
        <label>Time Since First Drink:</label>
        <input value={state.hours} onChange={e => handleChange('hours', e.target.value)} className="border px-2 py-1 w-12" /> hours
        <input value={state.minutes} onChange={e => handleChange('minutes', e.target.value)} className="border px-2 py-1 w-12" /> minutes
      </div>

      <div className="font-bold bg-blue-700 text-white px-2 py-1">Amount of Alcohol Consumed</div>

      <div className="grid grid-cols-4 gap-2 items-center">
        <div>Type</div><div>Amount</div><div>Size</div><div>ABV</div>

        {/* Beer */}
        <div>Beer</div>
        <input value={state.beerAmount} onChange={e => handleChange('beerAmount', e.target.value)} className="border px-2 py-1" />
        <select value={state.beerSize} onChange={e => handleChange('beerSize', e.target.value)} className="border px-2 py-1">
          <option>12oz/330ml bottle</option>
          <option>16oz/473ml can</option>
          <option>22oz/650ml bomber</option>
        </select>
        <select value={state.beerABV} onChange={e => handleChange('beerABV', e.target.value)} className="border px-2 py-1">
          <option>34.2%,light</option><option>5%</option><option>5.8%</option>
        </select>

        {/* Wine */}
        <div>Wine</div>
        <input value={state.wineAmount} onChange={e => handleChange('wineAmount', e.target.value)} className="border px-2 py-1" />
        <select value={state.wineSize} onChange={e => handleChange('wineSize', e.target.value)} className="border px-2 py-1">
          <option>5oz/150ml cup</option>
          <option>8oz glass</option>
        </select>
        <select value={state.wineABV} onChange={e => handleChange('wineABV', e.target.value)} className="border px-2 py-1">
          <option>6%</option><option>7%</option><option>8%</option><option>9%</option><option>10%</option><option>11%</option>
          <option>12%</option><option>13%</option><option>14%</option><option>15%</option><option>16%</option>
        </select>

        {/* Liquor */}
        <div>Liquor</div>
        <input value={state.liquorAmount} onChange={e => handleChange('liquorAmount', e.target.value)} className="border px-2 py-1" />
        <select value={state.liquorSize} onChange={e => handleChange('liquorSize', e.target.value)} className="border px-2 py-1">
          <option>1.5oz/50ml shot</option>
          <option>2oz double shot</option>
        </select>
        <select value={state.liquorABV} onChange={e => handleChange('liquorABV', e.target.value)} className="border px-2 py-1">
          <option>30</option><option>35</option><option>40</option><option>45</option><option>50</option><option>55</option>
          <option>60</option>
        </select>

        {/* Other */}
        <div>Other</div>
        <input value={state.otherAmount} onChange={e => handleChange('otherAmount', e.target.value)} className="border px-2 py-1" />
        <select value={state.otherSize} onChange={e => handleChange('otherSize', e.target.value)} className="border px-2 py-1">
          <option>Milliliter, ml</option>
          <option>Ounce, oz</option>
        </select>
        <input
  type="text"
  value={state.otherABV}
  onChange={e => handleChange('otherABV', e.target.value)}
  placeholder="%"
  className="border px-2 py-1 24"
/>
      </div>

      <div className="flex space-x-4">
        <button onClick={calculateBAC} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
        <button onClick={clearAll} className="bg-gray-400 text-white px-4 py-2 rounded">Clear</button>
      </div>

      {result && (
        <div className="mt-4 p-2 border rounded bg-gray-100">
          <p><strong>BAC:</strong> {result.bac}%</p>
          <p><strong>Time to Sober:</strong> About {result.hoursToSober} more hour(s)</p>
        </div>
      )}
    </div>
    </div>
    </HealthLayout>
  );
}