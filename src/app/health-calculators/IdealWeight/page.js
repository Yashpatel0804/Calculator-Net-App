'use client';

import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function TDEECalculatorUI() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(25);
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(10);
  const [weight, setWeight] = useState(160); // weight in pounds
  const [tdeeResult, setTdeeResult] = useState(null);
  const [idealWeightResult, setIdealWeightResult] = useState(null);
  const [error, setError] = useState(null);

  const tabClass = (tab) =>
    `px-4 py-2 rounded-t-md border border-b-0 font-semibold ${
      unitTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
    }`;

  const calculateResults = () => {
    setError(null);
    setTdeeResult(null);
    setIdealWeightResult(null);

    try {
      if (age < 18 || age > 80) {
        setError('Age must be between 18 and 80.');
        return;
      }

      const totalHeightInches = (heightFeet * 12) + heightInches;
      const heightCm = totalHeightInches * 2.54;
      const weightKg = weight * 0.453592;

      // TDEE Calculation (Mifflin-St Jeor)
      let bmr = 0;
      if (gender === 'male') {
        bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
      } else {
        bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
      }
      const activityMultiplier = 1.55; // moderate activity
      const tdee = Math.round(bmr * activityMultiplier);
      setTdeeResult(tdee);

      // Ideal Weight (Devine Formula)
      let idealWeightKg;
      const extraInches = totalHeightInches - 60; // over 5 feet
      if (gender === 'male') {
        idealWeightKg = 50 + 2.3 * extraInches;
      } else {
        idealWeightKg = 45.5 + 2.3 * extraInches;
      }
      const idealWeightLbs = Math.round(idealWeightKg * 2.20462);
      setIdealWeightResult(idealWeightLbs);
    } catch (err) {
      setError('Failed to calculate.');
    }
  };

  const clearForm = () => {
    setAge(25);
    setGender('male');
    setHeightFeet(5);
    setHeightInches(10);
    setWeight(160);
    setTdeeResult(null);
    setIdealWeightResult(null);
    setError(null);
  };

  return (
    <HealthLayout>
      <div className='flex-1 -ml-12'>
        <div className="flex justify-center w-80 text-black ">
          <div className="w-full max-w-2xl bg-white rounded shadow-lg">
            <h2 className='text-lg font-bold ml-5 py-4'>TDEE & Ideal Weight Calculator</h2>

            <div className="flex border-b bg-gray-50 justify-center space-x-2 px-4">
              <button className={tabClass('us')} onClick={() => setUnitTab('us')}>US Units</button>
              <button className={tabClass('metric')} disabled>Metric Units</button>
              <button className={tabClass('other')} disabled>Other Units</button>
            </div>

            {unitTab === 'us' && (
              <div className="p-6 space-y-4">
                <div>
                  <label>Age:</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="border px-2 py-1 w-24 ml-2"
                  />
                  <span className="text-sm text-gray-600 ml-2">ages 18 - 80</span>
                </div>

                <div>
                  <label className="mr-4">Gender:</label>
                  <label>
                    <input type="radio" name="gender-us" checked={gender === 'male'} onChange={() => setGender('male')} /> Male
                  </label>
                  <label className="ml-4">
                    <input type="radio" name="gender-us" checked={gender === 'female'} onChange={() => setGender('female')} /> Female
                  </label>
                </div>

                <div>
                  <label>Height:</label>
                  <input
                    type="number"
                    value={heightFeet}
                    onChange={(e) => setHeightFeet(Number(e.target.value))}
                    className="border px-2 py-1 w-16 ml-2"
                  /> feet
                  <input
                    type="number"
                    value={heightInches}
                    onChange={(e) => setHeightInches(Number(e.target.value))}
                    className="border px-2 py-1 w-16 ml-2"
                  /> inches
                </div>

                <div>
                  <label>Weight:</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="border px-2 py-1 w-24 ml-2"
                  /> lbs
                </div>

                <div className="space-x-4">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded" onClick={calculateResults}>
                    Calculate
                  </button>
                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded" onClick={clearForm}>
                    Clear
                  </button>
                </div>

                {(tdeeResult || idealWeightResult) && (
                  <div className="mt-4 text-green-700 space-y-2">
                    {tdeeResult && <p><strong>TDEE:</strong> {tdeeResult} kcal/day</p>}
                    {idealWeightResult && <p><strong>Ideal Weight:</strong> {idealWeightResult} lbs</p>}
                  </div>
                )}

                {error && (
                  <div className="mt-4 text-red-600">
                    <p>Error: {error}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </HealthLayout>
  );
}
