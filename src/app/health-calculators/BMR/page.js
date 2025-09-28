'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';
import axios from 'axios';

export default function TDEECalculatorUI() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [bmrMethod, setBmrMethod] = useState('mifflin');
  const [age, setAge] = useState(25);
  const [weight, setWeight] = useState(165);
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(10);
  const [heightCm, setHeightCm] = useState(178);
  const [bodyFat, setBodyFat] = useState(20);
  const [activityFactor, setActivityFactor] = useState(1.55);
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    const height = unitTab === 'us' ? { feet: heightFeet, inches: heightInches } : heightCm;

    const payload = {
      unit: unitTab,
      gender,
      age,
      weight,
      height,
      bmr_method: bmrMethod,
      body_fat: bodyFat,
      activity_factor: activityFactor,
    };

    try {
      const res = await axios.post('http://localhost:5000/calculate_tdee', payload);
      setResult(res.data);  // store result in state
    } catch (err) {
      console.error(err);
      alert('Error calculating TDEE. Please check server.');
    }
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
          <h2 className="text-lg font-bold ml-5 py-4">BMR Calculator</h2>

          <div className="flex border-b bg-gray-50 justify-center space-x-2 px-4">
            <button className={tabClass('us')} onClick={() => setUnitTab('us')}>US Units</button>
            <button className={tabClass('metric')} onClick={() => setUnitTab('metric')}>Metric Units</button>
            <button className={tabClass('other')} onClick={() => setUnitTab('other')}>Other Units</button>
          </div>

          {/* Input Forms */}
          <div className="p-6 space-y-4">
            <div>
              <label>Age:</label>
              <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="border px-2 py-1 w-24 ml-2" />
            </div>

            <div>
              <label className="mr-4">Gender:</label>
              <label><input type="radio" name="gender" checked={gender === 'male'} onChange={() => setGender('male')} /> Male</label>
              <label className="ml-4"><input type="radio" name="gender" checked={gender === 'female'} onChange={() => setGender('female')} /> Female</label>
            </div>

            {unitTab === 'us' ? (
              <div>
                <label>Height:</label>
                <input type="number" value={heightFeet} onChange={(e) => setHeightFeet(Number(e.target.value))} className="border px-2 py-1 w-16 ml-2" /> ft
                <input type="number" value={heightInches} onChange={(e) => setHeightInches(Number(e.target.value))} className="border px-2 py-1 w-16 ml-2" /> in
              </div>
            ) : (
              <div>
                <label>Height:</label>
                <input type="number" value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} className="border px-2 py-1 w-24 ml-2" /> cm
              </div>
            )}

            <div>
              <label>Weight:</label>
              <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="border px-2 py-1 w-24 ml-2" />
              {unitTab === 'us' ? ' lbs' : ' kg'}
            </div>

            <div>
              <label>Activity Level:</label>
              <select value={activityFactor} onChange={(e) => setActivityFactor(Number(e.target.value))} className="border px-2 py-1 w-full mt-1">
                <option value={1.2}>Sedentary (little or no exercise)</option>
                <option value={1.375}>Light (1–3 days/week)</option>
                <option value={1.55}>Moderate (3–5 days/week)</option>
                <option value={1.725}>Active (6–7 days/week)</option>
                <option value={1.9}>Very Active (twice/day or hard training)</option>
              </select>
            </div>

            <details className="text-sm mt-4">
              <summary className="text-blue-600 cursor-pointer underline">Settings</summary>
              <div className="pl-4 mt-2 space-y-2">
                <h4 className="text-sm font-semibold">BMR Formula:</h4>
                <label><input type="radio" name="bmr" checked={bmrMethod === 'mifflin'} onChange={() => setBmrMethod('mifflin')} /> Mifflin-St Jeor</label>
                <label className="ml-4"><input type="radio" name="bmr" checked={bmrMethod === 'katch'} onChange={() => setBmrMethod('katch')} /> Katch-McArdle</label>
                {bmrMethod === 'katch' && (
                  <div className="flex items-center space-x-2">
                    <span>Body Fat:</span>
                    <input type="number" value={bodyFat} onChange={(e) => setBodyFat(Number(e.target.value))} className="border px-2 py-1 w-20 rounded" />
                    <span>%</span>
                  </div>
                )}
              </div>
            </details>

            <div className="space-x-4 pt-4">
              <button onClick={handleCalculate} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
              <button onClick={() => window.location.reload()} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Clear</button>
            </div>
          </div>

          {/* 🔍 Result Section */}
          {result && (
            <div className="p-6 border-t border-gray-200 bg-gray-50 text-center">
              <h3 className="text-lg font-semibold mb-2">Your Results:</h3>
              <p className="text-md">BMR: <span className="font-bold">{result.bmr}</span> kcal/day</p>
              <p className="text-md">TDEE: <span className="font-bold">{result.tdee}</span> kcal/day</p>
            </div>
          )}
        </div>
      </div>
    </HealthLayout>
  );
}
