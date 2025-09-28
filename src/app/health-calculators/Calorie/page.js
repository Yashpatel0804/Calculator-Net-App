'use client';
import { useState, useEffect } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function TDEECalculatorUI() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [bmrMethod, setBmrMethod] = useState('mifflin');
  const [activeTab, setActiveTab] = useState('Length');
  const [tdeeResult, setTdeeResult] = useState(null);

  useEffect(() => {
    setTdeeResult(null); // Reset result when tab changes
  }, [unitTab]);

  const unitOptions = {
    Length: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Micrometer', 'Nanometer', 'Mile', 'Yard', 'Foot', 'Inch', 'Light Year'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
    Area: ['Square Meter', 'Square Kilometer', 'Square Centimeter', 'Square Milimeter', 'Square Micrometer', 'Square mile', 'Square yard', 'Square Inch', 'Square Foot', 'Acre', 'Hectare'],
    Volume: ['Liter', 'Milliliter', 'Cubic Meter', 'Cubic Centimeter', 'Cubic Milimeter', 'Cubic Kilometer', 'US Gallon', 'US Quart', 'US Pint', 'US Cup', 'US Fluid Ounce', 'US Table Spoon', 'US Tea Spoon', 'Imperial Gallon', 'Imperial Quart', 'Imperial Pint', 'Imperial Fluid Ounce', 'Imperial Table Spoon', 'Imperial Tea Spoon', 'Cubic Mile', 'Cubic Yard', 'Cubic Foot', 'Cubic Inch'],
    Weight: ['Gram', 'Kilogram', 'Miligram', 'Metric Ton', 'Long Ton', 'Short Ton', 'Pound', 'Ounce', 'Carrat', 'Atomic Mass Unit'],
  };

  const tabClass = (tab) =>
    `px-4 py-2 rounded-t-md border border-b-0 font-semibold ${
      unitTab === tab
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
    }`;

  const handleUSCalculate = async () => {
    const age = parseInt(document.querySelector('input[type="number"]').value);
    const heightFeet = parseInt(document.querySelectorAll('input[type="number"]')[1].value);
    const heightInches = parseInt(document.querySelectorAll('input[type="number"]')[2].value);
    const weight = parseFloat(document.querySelectorAll('input[type="number"]')[3].value);
    const activity = parseFloat(document.querySelector('select').value);

    const response = await fetch('http://localhost:5000/calculate-tdee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        unit: 'us',
        gender,
        age,
        height: { feet: heightFeet, inches: heightInches },
        weight,
        activity,
        method: bmrMethod
      }),
    });

    const data = await response.json();
    setTdeeResult(data.tdee);
  };

  const handleMetricCalculate = async () => {
    const age = parseInt(document.querySelector('input[type="number"]').value);
    const height = parseInt(document.querySelectorAll('input[type="number"]')[1].value);
    const weight = parseFloat(document.querySelectorAll('input[type="number"]')[2].value);
    const activity = parseFloat(document.querySelector('select').value);

    const response = await fetch('http://localhost:5000/calculate-tdee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        unit: 'metric',
        gender,
        age,
        height,
        weight,
        activity,
        method: bmrMethod
      }),
    });

    const data = await response.json();
    setTdeeResult(data.tdee);
  };

  return (
    <HealthLayout>
      <div className='flex -ml-12'>
        <div className="flex justify-center w-80 text-black ">
          <div className="w-full max-w-2xl bg-white rounded shadow-lg">
            <h2 className='text-lg font-bold ml-5 py-4'>Calorie Calculator</h2>

            <div className="flex border-b bg-gray-50 justify-center space-x-2 px-4 pt-4">
              <button className={tabClass('us')} onClick={() => setUnitTab('us')}>US Units</button>
              <button className={tabClass('metric')} onClick={() => setUnitTab('metric')}>Metric Units</button>
              <button className={tabClass('other')} onClick={() => setUnitTab('other')}>Other Units</button>
            </div>

            {/* US Units */}
            {unitTab === 'us' && (
              <div className="p-6 space-y-4">
                <div>
                  <label>Age:</label>
                  <input type="number" defaultValue={25} className="border px-2 py-1 w-24 ml-2" />
                  <span className="text-sm text-gray-600 ml-2">ages 18 - 80</span>
                </div>

                <div>
                  <label className="mr-4">Gender:</label>
                  <label><input type="radio" name="gender-us" checked={gender === 'male'} onChange={() => setGender('male')} /> Male</label>
                  <label className="ml-4"><input type="radio" name="gender-us" checked={gender === 'female'} onChange={() => setGender('female')} /> Female</label>
                </div>

                <div>
                  <label>Height:</label>
                  <input type="number" defaultValue={5} className="border px-2 py-1 w-16 ml-2" /> feet
                  <input type="number" defaultValue={10} className="border px-2 py-1 w-16 ml-2" /> inches
                </div>

                <div>
                  <label>Weight:</label>
                  <input type="number" defaultValue={165} className="border px-2 py-1 w-24 ml-2" /> pounds
                </div>

                <div>
                  <label>Activity:</label>
                  <select className="border px-2 py-1 w-full mt-1">
                    <option value={1.2}>Sedentary: little or no exercise</option>
                    <option value={1.375}>Light: exercise 1–3 times/week</option>
                    <option value={1.55}>Moderate: exercise 4–5 times/week</option>
                    <option value={1.725}>Active: daily or intense 3–4 days/week</option>
                    <option value={1.9}>Very Active: intense exercise 6–7 days/week</option>
                    <option value={1.9}>Extra Active: very intense exercise daily or physical job</option>
                  </select>
                </div>

                <details className="text-sm mt-4">
                  <summary className="text-blue-600 cursor-pointer underline">Settings</summary>
                  <div className="pl-4 mt-2 space-y-2">
                    <h4 className="text-sm font-semibold">BMR estimation formula:</h4>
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
                        <input type="number" defaultValue={20} className="border px-2 py-1 w-20 rounded" />
                        <span>%</span>
                      </div>
                    </div>
                  </div>
                </details>

                <div className="space-x-4 pt-4">
                  <button onClick={handleUSCalculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button onClick={() => setTdeeResult(null)} className="bg-gray-500 text-white px-4 py-2 rounded">Clear</button>
                </div>

                {tdeeResult !== null && (
                  <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-800 rounded">
                    <strong>TDEE Result:</strong> {tdeeResult} kcal/day
                  </div>
                )}
              </div>
            )}

            {/* Metric Units */}
            {unitTab === 'metric' && (
              <div className="p-6 space-y-4">
                <div>
                  <label>Age:</label>
                  <input type="number" defaultValue={25} className="border px-2 py-1 w-24 ml-2" />
                  <span className="text-sm text-gray-600 ml-2">ages 18 - 80</span>
                </div>

                <div>
                  <label className="mr-4">Gender:</label>
                  <label><input type="radio" name="gender-metric" checked={gender === 'male'} onChange={() => setGender('male')} /> Male</label>
                  <label className="ml-4"><input type="radio" name="gender-metric" checked={gender === 'female'} onChange={() => setGender('female')} /> Female</label>
                </div>

                <div>
                  <label>Height:</label>
                  <input type="number" defaultValue={178} className="border px-2 py-1 w-24 ml-2" /> cm
                </div>

                <div>
                  <label>Weight:</label>
                  <input type="number" defaultValue={75} className="border px-2 py-1 w-24 ml-2" /> kg
                </div>

                <div>
                  <label>Activity:</label>
                  <select className="border px-2 py-1 w-full mt-1">
                    <option value={1.2}>Sedentary: little or no exercise</option>
                    <option value={1.375}>Light: exercise 1–3 times/week</option>
                    <option value={1.55}>Moderate: exercise 4–5 times/week</option>
                    <option value={1.725}>Active: daily or intense 3–4 days/week</option>
                    <option value={1.9}>Very Active: intense exercise 6–7 days/week</option>
                    <option value={1.9}>Extra Active: very intense exercise daily or physical job</option>
                  </select>
                </div>

                <details className="text-sm mt-4">
                  <summary className="text-blue-600 cursor-pointer underline">Settings</summary>
                  <div className="pl-4 mt-2 space-y-2">
                    <h4 className="text-sm font-semibold">BMR estimation formula:</h4>
                    <div className="sm:items-center sm:space-x-6">
                      <label className="items-center space-x-2">
                        <input type="radio" name="bmr-metric" checked={bmrMethod === 'mifflin'} onChange={() => setBmrMethod('mifflin')} />
                        <span>Mifflin St Jeor</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="bmr-metric" checked={bmrMethod === 'katch'} onChange={() => setBmrMethod('katch')} />
                        <span>Katch-McArdle</span>
                      </label>
                      <div className="flex items-center space-x-2">
                        <span>Body Fat:</span>
                        <input type="number" defaultValue={20} className="border px-2 py-1 w-20 rounded" />
                        <span>%</span>
                      </div>
                    </div>
                  </div>
                </details>

                <div className="space-x-4 pt-4">
                  <button onClick={handleMetricCalculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button onClick={() => setTdeeResult(null)} className="bg-gray-500 text-white px-4 py-2 rounded">Clear</button>
                </div>

                {tdeeResult !== null && (
                  <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-800 rounded">
                    <strong>TDEE Result:</strong> {tdeeResult} kcal/day
                  </div>
                )}
              </div>
            )}

            {/* Other Units (unchanged) */}
            {unitTab === 'other' && (
              <div className="p-6 space-y-4 bg-blue-50">
                {/* Keep existing converter UI unchanged */}
                <h2 className="text-lg font-semibold text-blue-800">Unit Converter</h2>
                {/* ... */}
              </div>
            )}
          </div>
        </div>
      </div>
    </HealthLayout>
  );
}
