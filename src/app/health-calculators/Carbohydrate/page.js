'use client';

import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function TDEECalculator() {
  const [unitTab, setUnitTab] = useState('us');
  const [bmrMethod, setBmrMethod] = useState('mifflin');
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    heightFeet: '',
    heightInches: '',
    heightCm: '',
    weight: '',
    bodyFat: '',
    activity: '1.2',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const payload = {
      ...formData,
      age: parseFloat(formData.age),
      heightFeet: parseFloat(formData.heightFeet),
      heightInches: parseFloat(formData.heightInches),
      heightCm: parseFloat(formData.heightCm),
      weight: parseFloat(formData.weight),
      bodyFat: parseFloat(formData.bodyFat),
      activity: parseFloat(formData.activity),
      unit: unitTab,
      method: bmrMethod,
    };

    try {
      const res = await fetch('http://localhost:5000/tdee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResult(data.tdee);
    } catch (error) {
      alert('Error calculating TDEE');
    }
  };

  return (
    <HealthLayout>
      <div className="max-w-2xl mx-auto p-4 bg-white dark:bg-gray-900 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">TDEE Calculator</h1>

        {/* Unit Tabs */}
        <div className="mb-4">
          <label className="font-medium">Unit System:</label>
          <div className="flex gap-2 mt-1">
            {['us', 'metric'].map((unit) => (
              <button
                key={unit}
                onClick={() => setUnitTab(unit)}
                className={`px-3 py-1 rounded border ${
                  unitTab === unit ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-black dark:text-white'
                }`}
              >
                {unit.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Age */}
        <div className="mb-4">
          <label className="font-medium">Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* Gender */}
        <div className="mb-4">
          <label className="font-medium">Gender:</label>
          <div className="flex gap-4 mt-1">
            {['male', 'female'].map((g) => (
              <label key={g}>
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={formData.gender === g}
                  onChange={handleChange}
                  className="mr-1"
                />
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </label>
            ))}
          </div>
        </div>

        {/* Height and Weight Inputs */}
        {unitTab === 'us' ? (
          <>
            <div className="mb-4">
              <label className="font-medium">Height:</label>
              <div className="flex gap-2 mt-1">
                <input
                  type="number"
                  name="heightFeet"
                  value={formData.heightFeet}
                  onChange={handleChange}
                  placeholder="Feet"
                  className="w-1/2 p-2 border rounded"
                />
                <input
                  type="number"
                  name="heightInches"
                  value={formData.heightInches}
                  onChange={handleChange}
                  placeholder="Inches"
                  className="w-1/2 p-2 border rounded"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="font-medium">Weight (lbs):</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
              />
            </div>
          </>
        ) : (
          <>
            <div className="mb-4">
              <label className="font-medium">Height (cm):</label>
              <input
                type="number"
                name="heightCm"
                value={formData.heightCm}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
              />
            </div>

            <div className="mb-4">
              <label className="font-medium">Weight (kg):</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
              />
            </div>
          </>
        )}

        {/* Body Fat */}
        <div className="mb-4">
          <label className="font-medium">Body Fat % (Optional, used for Katch):</label>
          <input
            type="number"
            name="bodyFat"
            value={formData.bodyFat}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* Activity */}
        <div className="mb-4">
          <label className="font-medium">Activity Level:</label>
          <select
            name="activity"
            value={formData.activity}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          >
            <option value="1.2">Sedentary (little or no exercise)</option>
            <option value="1.375">Lightly active (light exercise/sports 1-3 days/week)</option>
            <option value="1.55">Moderately active (moderate exercise/sports 3-5 days/week)</option>
            <option value="1.725">Very active (hard exercise/sports 6-7 days/week)</option>
            <option value="1.9">Extra active (very hard exercise & physical job)</option>
          </select>
        </div>

        {/* BMR Method */}
        <div className="mb-4">
          <label className="font-medium">BMR Method:</label>
          <div className="flex gap-4 mt-1">
            {['mifflin', 'katch'].map((m) => (
              <label key={m}>
                <input
                  type="radio"
                  name="bmrMethod"
                  value={m}
                  checked={bmrMethod === m}
                  onChange={(e) => setBmrMethod(e.target.value)}
                  className="mr-1"
                />
                {m === 'mifflin' ? 'Mifflin-St Jeor' : 'Katch-McArdle'}
              </label>
            ))}
          </div>
        </div>

        {/* Calculate Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 rounded mt-4"
        >
          Calculate
        </button>

        {/* Result Section */}
        {result !== null && (
          <div className="mt-6 p-4 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded shadow">
            <h2 className="text-xl font-semibold">Your TDEE:</h2>
            <p className="text-2xl font-bold">{result} calories/day</p>
          </div>
        )}
      </div>
    </HealthLayout>
  );
}
