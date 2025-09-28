'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function ArmyBodyFatCalculator() {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [waistFeet, setWaistFeet] = useState('');
  const [waistInches, setWaistInches] = useState('');
  const [neckInches, setNeckInches] = useState('');
  const [heightFeet, setHeightFeet] = useState('');
  const [heightInches, setHeightInches] = useState('');
  const [result, setResult] = useState(null);
  const [hipInches, setHipInches] = useState('');


  const calculateBodyFat = async () => {
    const payload = {
      gender,
      age,
      weight,
      waistFeet,
      waistInches,
      neckInches,
      heightFeet,
      heightInches
    };

    try {
      const res = await fetch('http://localhost:5000/api/army-body-fat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      } else {
        alert(data.error || 'Error calculating body fat');
      }
    } catch (err) {
      alert('Server error: ' + err.message);
    }
  };

  const handleClear = () => {
    setGender('male');
    setAge('');
    setWeight('');
    setWaistFeet('');
    setWaistInches('');
    setNeckInches('');
    setHeightFeet('');
    setHeightInches('');
    setResult(null);
  };

  return (
    <HealthLayout>
      <div className="flex-1 -ml-96">
        <div className="max-w-xl mx-auto bg-white text-black p-4 w-80">
          <h2 className="text-lg font-semibold mb-4">Army Body Fat Calculator</h2>

          <div>
            <div className="mb-3">
              <label className="font-semibold block mb-1">Gender</label>
              <label className="mr-4">
                <input type="radio" value="male" checked={gender === 'male'} onChange={() => setGender('male')} /> Male
              </label>
              <label>
                <input type="radio" value="female" checked={gender === 'female'} onChange={() => setGender('female')} /> Female
              </label>
            </div>

            <div className="mb-3">
              <label className="block font-semibold">Age</label>
              <input type="text" value={age} onChange={(e) => setAge(e.target.value)} className="border p-1 w-full" />
            </div>

            <div className="mb-3">
              <label className="block font-semibold">Weight (lbs)</label>
              <input type="text" value={weight} onChange={(e) => setWeight(e.target.value)} className="border p-1 w-full" />
            </div>

            <div className="mb-3">
              <label className="block font-semibold">Waist</label>
              <div className="flex space-x-2">
                <input type="text" value={waistFeet} onChange={(e) => setWaistFeet(e.target.value)} className="border p-1 w-1/2" placeholder="feet" />
                <input type="text" value={waistInches} onChange={(e) => setWaistInches(e.target.value)} className="border p-1 w-1/2" placeholder="inches" />
              </div>
              <p className="text-sm text-gray-600 mt-1">At belly button level</p>
            </div>

            <div className="mb-3">
              <label className="block font-semibold">Neck (inches)</label>
              <input type="text" value={neckInches} onChange={(e) => setNeckInches(e.target.value)} className="border p-1 w-full" />
            </div>

            {gender === 'female' && (
  <div className="mb-3">
    <label className="block font-semibold">Hip (inches)</label>
    <input
      type="text"
      value={hipInches}
      onChange={(e) => setHipInches(e.target.value)}
      className="border p-1 w-full"
    />
  </div>
)}


            <div className="mb-3">
              <label className="block font-semibold">Height</label>
              <div className="flex space-x-2">
                <input type="text" value={heightFeet} onChange={(e) => setHeightFeet(e.target.value)} className="border p-1 w-1/2" placeholder="feet" />
                <input type="text" value={heightInches} onChange={(e) => setHeightInches(e.target.value)} className="border p-1 w-1/2" placeholder="inches" />
              </div>
            </div>

            <div className="flex mt-4 space-x-2">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={calculateBodyFat}>Calculate</button>
              <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600" onClick={handleClear}>Clear</button>
            </div>
          </div>

          {result && (
            <div className="mb-4 p-4 border border-green-700 bg-green-50 mt-4">
              <h2 className="text-lg font-bold text-green-700">Body Fat = {result.bodyFat}%</h2>
              {!result.compliant ? (
                <>
                  <p className="text-sm">You are not in compliance with the maximum allowable body fat percentage standard, which is {result.maxAllowed}%.</p>
                  <p className="text-sm mt-2">You need to reduce your body fat by {result.reduction}% to meet the standard, equivalent to losing {result.fatToLose} pounds.</p>
                </>
              ) : (
                <p className="text-sm text-green-700">You are within the allowed body fat percentage.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </HealthLayout>
  );
}
