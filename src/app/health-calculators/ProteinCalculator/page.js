'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function ProteinCalculator() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(25);
  const [weight, setWeight] = useState(165); // in pounds (US) or kg (Metric)
  const [activityLevel, setActivityLevel] = useState(1.55);
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    let proteinGrams = 0;

    if (unitTab === 'us') {
      proteinGrams = weight * activityLevel * 0.36; // pounds to grams
    } else if (unitTab === 'metric') {
      proteinGrams = weight * activityLevel * 0.8; // kg to grams
    }

    setResult(proteinGrams.toFixed(1));
  };

  const handleClear = () => {
    setAge(25);
    setWeight(unitTab === 'us' ? 165 : 75);
    setActivityLevel(1.55);
    setResult(null);
  };

  const tabClass = (tab) =>
    `px-4 py-2 rounded-t-md border border-b-0 font-semibold ${
      unitTab === tab
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
    }`;

  return (
    <HealthLayout>
      <div className="flex justify-center text-black">
        <div className="w-full max-w-2xl bg-white rounded shadow-lg">
          <h2 className="text-lg font-bold ml-5 py-4">Protein Calculator</h2>

          <div className="flex border-b bg-gray-50 justify-center space-x-2 px-4 pt-4">
            <button className={tabClass('us')} onClick={() => setUnitTab('us')}>
              US Units
            </button>
            <button className={tabClass('metric')} onClick={() => setUnitTab('metric')}>
              Metric Units
            </button>
          </div>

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
                <input
                  type="radio"
                  name="gender"
                  checked={gender === 'male'}
                  onChange={() => setGender('male')}
                />{' '}
                Male
              </label>
              <label className="ml-4">
                <input
                  type="radio"
                  name="gender"
                  checked={gender === 'female'}
                  onChange={() => setGender('female')}
                />{' '}
                Female
              </label>
            </div>

            <div>
              <label>Weight:</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="border px-2 py-1 w-24 ml-2"
              />
              <span className="ml-2">{unitTab === 'us' ? 'pounds' : 'kg'}</span>
            </div>

            <div>
              <label>Activity:</label>
              <select
                className="border px-2 py-1 w-full mt-1"
                value={activityLevel}
                onChange={(e) => setActivityLevel(Number(e.target.value))}
              >
                <option value={1.2}>Sedentary: little or no exercise</option>
                <option value={1.375}>Light: exercise 1–3 times/week</option>
                <option value={1.55}>Moderate: exercise 4–5 times/week</option>
                <option value={1.725}>Active: daily or intense 3–4 days/week</option>
                <option value={1.9}>Very Active: intense exercise 6–7 days/week</option>
              </select>
            </div>

            <div className="space-x-4 pt-4">
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleCalculate}
              >
                Calculate
              </button>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>

            {result && (
              <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
                <strong>Recommended Protein Intake:</strong>{' '}
                {result} grams/day
              </div>
            )}
          </div>
        </div>
      </div>
    </HealthLayout>
  );
}
