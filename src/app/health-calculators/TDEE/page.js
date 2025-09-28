'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function TDEECalculatorUI() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [bmrMethod, setBmrMethod] = useState('mifflin');
  const [age, setAge] = useState(25);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(10);
  const [heightCm, setHeightCm] = useState(178);
  const [weightLb, setWeightLb] = useState(165);
  const [weightKg, setWeightKg] = useState(75);
  const [bodyFat, setBodyFat] = useState(20);
  const [activity, setActivity] = useState(1.55);
  const [resultUnit, setResultUnit] = useState('calories');
  const [result, setResult] = useState(null);

  const calculateTDEE = () => {
    let bmr = 0;
    let tdee = 0;

    if (unitTab === 'us') {
      const height = (heightFt * 12 + heightIn) * 2.54;
      const weight = weightLb * 0.453592;
      if (bmrMethod === 'mifflin') {
        bmr = gender === 'male'
          ? 10 * weight + 6.25 * height - 5 * age + 5
          : 10 * weight + 6.25 * height - 5 * age - 161;
      } else {
        const leanMass = weight * (1 - bodyFat / 100);
        bmr = 370 + 21.6 * leanMass;
      }
    } else {
      const height = heightCm;
      const weight = weightKg;
      if (bmrMethod === 'mifflin') {
        bmr = gender === 'male'
          ? 10 * weight + 6.25 * height - 5 * age + 5
          : 10 * weight + 6.25 * height - 5 * age - 161;
      } else {
        const leanMass = weight * (1 - bodyFat / 100);
        bmr = 370 + 21.6 * leanMass;
      }
    }

    tdee = bmr * activity;
    if (resultUnit === 'kilojoules') tdee *= 4.184;
    setResult({ bmr: bmr.toFixed(2), tdee: tdee.toFixed(2) });
  };

  return (
    <HealthLayout>
      <div className="p-4 border text-black rounded max-w-xl mx-auto space-y-4 bg-white">
        <h1 className="text-xl font-bold">TDEE Calculator</h1>

        <div>
          <label>Units:</label>
          <select value={unitTab} onChange={e => setUnitTab(e.target.value)} className="w-full border px-2 py-1">
            <option value="us">US</option>
            <option value="metric">Metric</option>
          </select>
        </div>

        <div>
          <label>Gender:</label>
          <select value={gender} onChange={e => setGender(e.target.value)} className="w-full border px-2 py-1">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div>
          <label>Age:</label>
          <input type="number" value={age} onChange={e => setAge(+e.target.value)} className="w-full border px-2 py-1" />
        </div>

        {unitTab === 'us' ? (
          <>
            <div>
              <label>Height (ft):</label>
              <input type="number" value={heightFt} onChange={e => setHeightFt(+e.target.value)} className="w-full border px-2 py-1" />
            </div>
            <div>
              <label>Height (in):</label>
              <input type="number" value={heightIn} onChange={e => setHeightIn(+e.target.value)} className="w-full border px-2 py-1" />
            </div>
            <div>
              <label>Weight (lbs):</label>
              <input type="number" value={weightLb} onChange={e => setWeightLb(+e.target.value)} className="w-full border px-2 py-1" />
            </div>
          </>
        ) : (
          <>
            <div>
              <label>Height (cm):</label>
              <input type="number" value={heightCm} onChange={e => setHeightCm(+e.target.value)} className="w-full border px-2 py-1" />
            </div>
            <div>
              <label>Weight (kg):</label>
              <input type="number" value={weightKg} onChange={e => setWeightKg(+e.target.value)} className="w-full border px-2 py-1" />
            </div>
          </>
        )}

        <div>
          <label>BMR Method:</label>
          <select value={bmrMethod} onChange={e => setBmrMethod(e.target.value)} className="w-full border px-2 py-1">
            <option value="mifflin">Mifflin-St Jeor</option>
            <option value="katch">Katch-McArdle</option>
          </select>
        </div>

        {bmrMethod === 'katch' && (
          <div>
            <label>Body Fat %:</label>
            <input type="number" value={bodyFat} onChange={e => setBodyFat(+e.target.value)} className="w-full border px-2 py-1" />
          </div>
        )}

        <div>
          <label>Activity Level:</label>
          <select value={activity} onChange={e => setActivity(+e.target.value)} className="w-full border px-2 py-1">
            <option value={1.2}>Sedentary</option>
            <option value={1.375}>Lightly Active</option>
            <option value={1.55}>Moderately Active</option>
            <option value={1.725}>Very Active</option>
            <option value={1.9}>Extra Active</option>
          </select>
        </div>

        <div>
          <label>Result Unit:</label>
          <select value={resultUnit} onChange={e => setResultUnit(e.target.value)} className="w-full border px-2 py-1">
            <option value="calories">Calories</option>
            <option value="kilojoules">Kilojoules</option>
          </select>
        </div>

        <button
          onClick={calculateTDEE}
          className="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Calculate
        </button>

        {result && (
          <div className="mt-4 bg-green-100 p-4 rounded">
            <p><strong>BMR:</strong> {result.bmr}</p>
            <p><strong>TDEE:</strong> {result.tdee} {resultUnit === 'kilojoules' ? 'kJ' : 'Calories'}</p>
          </div>
        )}
      </div>
    </HealthLayout>
  );
}
