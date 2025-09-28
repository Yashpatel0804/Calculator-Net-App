'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

  import axios from 'axios';
export default function TDEECalculatorUI() {
  const [unitTab, setUnitTab] = useState('us');
  const [gender, setGender] = useState('male');
  const [bmrMethod, setBmrMethod] = useState('mifflin');
  const [activeTab, setActiveTab] = useState('Length');




const handleCalculate = async () => {
  try {
    const response = await axios.post('http://127.0.0.1:5000/api/calculate-tdee', {
      unit: unitTab,        // "us", "metric"
      gender,               // "male" or "female"
      age: 25,              // replace with state
      height_ft: 5,         // only for "us" units
      height_in: 10,
      height_cm: 178,       // only for metric
      weight: 165,          // pounds or kg depending on unitTab
      activity: 1.55,       // selected activity multiplier
      method: bmrMethod,    // "mifflin" or "katch"
      body_fat: 20          // only if katch
    });

    console.log('Result:', response.data);
  } catch (error) {
    console.error('API Error:', error.message);
  }
};

  const unitOptions = {
    Length: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Micrometer','Nanometer','Mile','Yard','Foot','Inch','Light Year'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
    Area: ['Square Meter', 'Square Kilometer', 'Square Centimeter','Square Milimeter','Square Micrometer',
      'Square mile','Square yard','Square Inch','Square Foot', 'Acre', 'Hectare'],
    Volume: ['Liter', 'Milliliter', 'Cubic Meter', 'Cubic Centimeter','Cubic Milimeter','Cubic Kilometer',
      'US Gallon','US Quart','US Pint','US Cup','US Fluid Ounce','US Table Spoon','US Tea Spoon','Imperial Gallon',
      'Imperial Quart','Imperial Pint','Imperial Fluid Ounce','Imperial Table Spoon','Imperial Tea Spoon','Cubic Mile',
      'Cubic Yard','Cubic Foot','Cubic Inch'],
    Weight: ['Gram', 'Kilogram','Miligram','Metric Ton','Long Ton','Short Ton', 'Pound', 'Ounce', 'Carrat','Atomic Mass Unit'],
  };

  const tabClass = (tab) =>
    `px-4 py-2 rounded-t-md border border-b-0 font-semibold ${
      unitTab === tab
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
    }`;

  return (
    <HealthLayout>
      <div className='flex -ml-12'>
      <div className="flex justify-center w-80 text-black ">
        <div className="w-full max-w-2xl bg-white rounded shadow-lg">
            <h2 className='text-lg font-bold ml-5 py-4'>Macro Calculator</h2>
          {/* Tab Headers */}
          <div className="flex border-b bg-gray-50 justify-center space-x-2 px-4 pt-4">
            <button className={tabClass('us')} onClick={() => setUnitTab('us')}>US Units</button>
            <button className={tabClass('metric')} onClick={() => setUnitTab('metric')}>Metric Units</button>
            <button className={tabClass('other')} onClick={() => setUnitTab('other')}>Other Units</button>
          </div>

          {/* US Units */}
          {unitTab === 'us' && (
            <div className="p-6 space-y-4">
              {/* <h2 className="text-xl font-bold">TDEE Calculator - US Units</h2> */}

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
                  <div>
                    {/* <label>Results unit:</label>
                    <label className="ml-4"><input type="radio" name="unit-us" defaultChecked /> Calories</label>
                    <label className="ml-4"><input type="radio" name="unit-us" /> Kilojoules</label> */}
                    <h4 className="text-sm font-semibold">BMR estimation formula:</h4>
                  </div>
                  <div>
                  {/* <label className="block font-semibold mb-1">BMR Estimation Formula:</label> */}
  <div className=" sm:items-center sm:space-x-6">
    <label className=" items-center space-x-2">
      <input
        type="radio"
        name="bmr-us"
        checked={bmrMethod === 'mifflin'}
        onChange={() => setBmrMethod('mifflin')}
      />
      <span>Mifflin St Jeor</span>
    </label>

    <label className="flex items-center space-x-2">
      <input
        type="radio"
        name="bmr-us"
        checked={bmrMethod === 'katch'}
        onChange={() => setBmrMethod('katch')}
      />
      <span>Katch-McArdle</span>
    </label>

    {/* {bmrMethod === 'katch' && ( */}
      <div className="flex items-center space-x-2">
        <span>Body Fat:</span>
        <input
          type="number"
          defaultValue={20}
          className="border px-2 py-1 w-20 rounded"
        />
        <span>%</span>
      </div>
    {/* )} */}
  </div>
                  </div>
                </div>
              </details>

              <div className="space-x-4 pt-4">
                <button
  className="bg-green-600 text-white px-4 py-2 rounded"
  onClick={handleCalculate}
>
  Calculate
</button>

                <button className="bg-gray-500 text-white px-4 py-2 rounded">Clear</button>
              </div>
            </div>
          )}

          {/* Metric Units */}
          {unitTab === 'metric' && (
            <div className="p-6 space-y-4">
              {/* <h2 className="text-xl font-bold">TDEE Calculator - Metric Units</h2> */}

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
                  <div>
                    {/* <label>Results unit:</label>
                    <label className="ml-4"><input type="radio" name="unit-metric" /> Calories</label>
                    <label className="ml-4"><input type="radio" name="unit-metric" defaultChecked /> Kilojoules</label> */}
                    <h4 className='text-sm font-semibold'>BMR estimation formula:</h4>
                  </div>
                  <div>
                  <div className=" sm:items-center sm:space-x-6">
    <label className=" items-center space-x-2">
      <input
        type="radio"
        name="bmr-us"
        checked={bmrMethod === 'mifflin'}
        onChange={() => setBmrMethod('mifflin')}
      />
      <span>Mifflin St Jeor</span>
    </label>

    <label className="flex items-center space-x-2">
      <input
        type="radio"
        name="bmr-us"
        checked={bmrMethod === 'katch'}
        onChange={() => setBmrMethod('katch')}
      />
      <span>Katch-McArdle</span>
    </label>

    {/* {bmrMethod === 'katch' && ( */}
      <div className="flex items-center space-x-2">
        <span>Body Fat:</span>
        <input
          type="number"
          defaultValue={20}
          className="border px-2 py-1 w-20 rounded"
        />
        <span>%</span>
      </div>
    {/* )} */}
  </div>
                  </div>
                </div>
              </details>

              <div className="space-x-4 pt-4">
                <button className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
                <button className="bg-gray-500 text-white px-4 py-2 rounded">Clear</button>
              </div>
            </div>
          )}

          {/* Other Units */}
          {unitTab === 'other' && (
            <div className="p-6 space-y-4 bg-blue-50">
              <h2 className="text-lg font-semibold text-blue-800">Unit Converter</h2>
              <p className="text-sm text-gray-700">
                Use this converter to convert to the unit accepted by the calculator.
              </p>

              <div className="flex flex-wrap gap-2">
                {Object.keys(unitOptions).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 text-sm border rounded ${
                      activeTab === tab ? 'bg-blue-700 text-white' : 'bg-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="bg-white p-4 rounded shadow">
                <div>
                  <label>Value:</label>
                  <input type="number" defaultValue={1} className="border px-2 py-1 w-full mt-1" />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <div>
                    <label>From:</label>
                    <select className="border px-2 py-1 w-20">
                      {unitOptions[activeTab].map((unit) => (
                        <option key={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label>To:</label>
                    <select className="border px-2 py-1 w-20">
                      {unitOptions[activeTab].map((unit) => (
                        <option key={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-x-4 mt-4">
                  <button className="bg-green-600 text-white px-4 py-2 mb-5 rounded">Calculate</button>
                  <button className="bg-gray-500 text-white px-4 py-2 rounded">Clear</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    </HealthLayout>
  );
}