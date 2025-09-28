'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function TDEECalculatorUI() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [bmrMethod, setBmrMethod] = useState('mifflin');
  const [activeTab, setActiveTab] = useState('Length');

  // Input states for US tab
  const [age, setAge] = useState(25);
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(10);
  const [weight, setWeight] = useState(165);
  const [activity, setActivity] = useState(1.2);
  const [bodyFat, setBodyFat] = useState(20);

  const [result, setResult] = useState(null);

  const unitOptions = {
    Length: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Micrometer', 'Nanometer', 'Mile', 'Yard', 'Foot', 'Inch', 'Light Year'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
    Area: ['Square Meter', 'Square Kilometer', 'Square Centimeter', 'Square Milimeter', 'Square Micrometer', 'Square mile', 'Square yard', 'Square Inch', 'Square Foot', 'Acre', 'Hectare'],
    Volume: ['Liter', 'Milliliter', 'Cubic Meter', 'Cubic Centimeter', 'Cubic Milimeter', 'Cubic Kilometer', 'US Gallon', 'US Quart', 'US Pint', 'US Cup', 'US Fluid Ounce', 'US Table Spoon', 'US Tea Spoon', 'Imperial Gallon', 'Imperial Quart', 'Imperial Pint', 'Imperial Fluid Ounce', 'Imperial Table Spoon', 'Imperial Tea Spoon', 'Cubic Mile', 'Cubic Yard', 'Cubic Foot', 'Cubic Inch'],
    Weight: ['Gram', 'Kilogram', 'Miligram', 'Metric Ton', 'Long Ton', 'Short Ton', 'Pound', 'Ounce', 'Carrat', 'Atomic Mass Unit'],
  };

  const tabClass = (tab) =>
    `px-4 py-2 rounded-t-md border border-b-0 font-semibold ${
      unitTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
    }`;

  const calculateTDEE = () => {
    const heightInInches = parseFloat(feet) * 12 + parseFloat(inches);
    const weightInPounds = parseFloat(weight);
    const ageVal = parseFloat(age);

    let bmr = 0;
    if (bmrMethod === 'mifflin') {
      bmr =
        gender === 'male'
          ? 66 + 6.23 * weightInPounds + 12.7 * heightInInches - 6.8 * ageVal
          : 655 + 4.35 * weightInPounds + 4.7 * heightInInches - 4.7 * ageVal;
    } else {
      // Katch-McArdle
      const leanMass = weightInPounds * (1 - bodyFat / 100);
      bmr = 370 + 21.6 * (leanMass / 2.20462); // Convert lb to kg
    }

    const tdee = bmr * parseFloat(activity);
    const fatMinGrams = ((tdee * 0.20) / 9).toFixed(1);
    const fatMaxGrams = ((tdee * 0.35) / 9).toFixed(1);

    setResult({
      tdee: tdee.toFixed(0),
      fatMinGrams,
      fatMaxGrams,
    });
  };

  const clearAll = () => {
    setAge(25);
    setFeet(5);
    setInches(10);
    setWeight(165);
    setActivity(1.2);
    setBodyFat(20);
    setResult(null);
  };

  return (
    <HealthLayout>
      <div className='flex -ml-12'>
        <div className="flex justify-center w-80 text-black ">
          <div className="w-full max-w-2xl bg-white rounded shadow-lg">
            <h2 className='text-lg font-bold ml-5 py-4'>Fat Intake Calculator</h2>

            <div className="flex border-b bg-gray-50 justify-center space-x-2 px-4 pt-4">
              <button className={tabClass('us')} onClick={() => setUnitTab('us')}>US Units</button>
              <button className={tabClass('metric')} onClick={() => setUnitTab('metric')}>Metric Units</button>
              <button className={tabClass('other')} onClick={() => setUnitTab('other')}>Other Units</button>
            </div>

            {unitTab === 'us' && (
              <div className="p-6 space-y-4">
                <div>
                  <label>Age:</label>
                  <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="border px-2 py-1 w-24 ml-2" />
                  <span className="text-sm text-gray-600 ml-2">ages 18 - 80</span>
                </div>

                <div>
                  <label className="mr-4">Gender:</label>
                  <label><input type="radio" name="gender-us" checked={gender === 'male'} onChange={() => setGender('male')} /> Male</label>
                  <label className="ml-4"><input type="radio" name="gender-us" checked={gender === 'female'} onChange={() => setGender('female')} /> Female</label>
                </div>

                <div>
                  <label>Height:</label>
                  <input type="number" value={feet} onChange={(e) => setFeet(e.target.value)} className="border px-2 py-1 w-16 ml-2" /> feet
                  <input type="number" value={inches} onChange={(e) => setInches(e.target.value)} className="border px-2 py-1 w-16 ml-2" /> inches
                </div>

                <div>
                  <label>Weight:</label>
                  <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="border px-2 py-1 w-24 ml-2" /> pounds
                </div>

                <div>
                  <label>Activity:</label>
                  <select className="border px-2 py-1 w-full mt-1" value={activity} onChange={(e) => setActivity(e.target.value)}>
                    <option value={1.2}>Sedentary: little or no exercise</option>
                    <option value={1.375}>Light: exercise 1–3 times/week</option>
                    <option value={1.55}>Moderate: exercise 4–5 times/week</option>
                    <option value={1.725}>Active: daily or intense 3–4 days/week</option>
                    <option value={1.9}>Very Active: intense exercise 6–7 days/week</option>
                  </select>
                </div>

                <details className="text-sm mt-4">
                  <summary className="text-blue-600 cursor-pointer underline">Settings</summary>
                  <div className="pl-4 mt-2 space-y-2">
                    <h4 className="text-sm font-semibold">BMR estimation formula:</h4>
                    <label className="block font-semibold mb-1">BMR Estimation Formula:</label>
                    <div className="sm:items-center sm:space-x-6">
                      <label className="items-center space-x-2">
                        <input type="radio" name="bmr-us" checked={bmrMethod === 'mifflin'} onChange={() => setBmrMethod('mifflin')} />
                        <span>Mifflin St Jeor</span>
                      </label>

                      <label className="flex items-center space-x-2">
                        <input type="radio" name="bmr-us" checked={bmrMethod === 'katch'} onChange={() => setBmrMethod('katch')} />
                        <span>Katch-McArdle</span>
                      </label>

                      <div className="flex items-center space-x-2">
                        <span>Body Fat:</span>
                        <input type="number" value={bodyFat} onChange={(e) => setBodyFat(e.target.value)} className="border px-2 py-1 w-20 rounded" />
                        <span>%</span>
                      </div>
                    </div>
                  </div>
                </details>

                <div className="space-x-4 pt-4">
                  <button onClick={calculateTDEE} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button onClick={clearAll} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Clear</button>
                </div>

                {result && (
                  <div className="mt-6 border-t pt-4 text-sm text-gray-800">
                    <p><strong>TDEE:</strong> {result.tdee} calories/day</p>
                    <p><strong>Recommended Fat Intake:</strong> {result.fatMinGrams}g – {result.fatMaxGrams}g per day</p>
                  </div>
                )}
              </div>
            )}

            {/* Metric and Other Units logic unchanged, as per your request */}
          </div>
        </div>
      </div>
    </HealthLayout>
  );
}
