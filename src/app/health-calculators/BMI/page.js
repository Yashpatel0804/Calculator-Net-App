'use client';
import { useState, useEffect } from 'react';
import HealthLayout from '@/components/HealthLayout';


export default function Home() {
  const [activeTab, setActiveTab] = useState('bmi');
  const [unitType, setUnitType] = useState('metric');
  const [bmiResult, setBmiResult] = useState('');
  const [convType, setConvType] = useState('Length');
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [convResult, setConvResult] = useState('');
  const [units, setUnits] = useState([]);

  const [metricHeight, setMetricHeight] = useState('');
  const [metricWeight, setMetricWeight] = useState('');
  const [usFeet, setUsFeet] = useState('');
  const [usInches, setUsInches] = useState('');
  const [usWeight, setUsWeight] = useState('');

  const unitOptions = {
    Length: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Micrometer'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
    Area: ['Square Meter', 'Square Kilometer', 'Square Mile', 'Square Foot'],
    Volume: ['Cubic Meter', 'Liter', 'Milliliter', 'Gallon'],
    Weight: ['Kilogram', 'Gram', 'Pound', 'Ounce'],
  };

  useEffect(() => {
    setUnits(unitOptions[convType]);
    setFromUnit(unitOptions[convType][0]);
    setToUnit(unitOptions[convType][1]);
  }, [convType]);

  const handleBMICalculate = async () => {
    let payload = {};
    if (unitType === 'metric') {
      if (!metricHeight || !metricWeight) return setBmiResult('Please fill all fields');
      payload = {
        unit_type: 'metric',
        height: parseFloat(metricHeight),
        weight: parseFloat(metricWeight),
      };
    } else {
      if (!usFeet || !usInches || !usWeight) return setBmiResult('Please fill all fields');
      payload = {
        unit_type: 'us',
        height: parseFloat(usFeet),
        inches: parseFloat(usInches),
        weight: parseFloat(usWeight),
      };
    }

    try {
      const res = await fetch('http://localhost:5000/calculate_bmi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setBmiResult(data.result || 'Invalid input');
    } catch (error) {
      console.error(error);
      setBmiResult('Error connecting to backend.');
    }
  };

  const handleConversion = async () => {
    if (!fromValue || !fromUnit || !toUnit) return setConvResult('Please fill all fields');

    try {
      const res = await fetch('http://localhost:5000/convert_units', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: convType,
          value: parseFloat(fromValue),
          from_unit: fromUnit,
          to_unit: toUnit,
        }),
      });
      const data = await res.json();
      setConvResult(data.result || 'Invalid conversion');
    } catch (error) {
      console.error(error);
      setConvResult('Error connecting to backend.');
    }
  };

  return (
    <HealthLayout>
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-center mb-6">BMI & Unit Converter</h2>

        <div className="flex space-x-4 mb-6">
          <button onClick={() => setActiveTab('bmi')} className={`px-4 py-2 border-b-2 ${activeTab === 'bmi' ? 'border-blue-500 font-bold' : 'border-transparent'}`}>
            BMI Calculator
          </button>
          <button onClick={() => setActiveTab('converter')} className={`px-4 py-2 border-b-2 ${activeTab === 'converter' ? 'border-blue-500 font-bold' : 'border-transparent'}`}>
            Unit Converter
          </button>
        </div>

        {activeTab === 'bmi' && (
          <div className="space-y-4">
            <label className="block font-medium">Unit Type:</label>
            <select value={unitType} onChange={(e) => setUnitType(e.target.value)} className="w-full border p-2 rounded">
              <option value="us">US Units</option>
              <option value="metric">Metric Units</option>
            </select>

            {unitType === 'us' ? (
              <>
                <label className="block">Height:</label>
                <div className="flex gap-2">
                  <input type="number" placeholder="Feet" value={usFeet} onChange={e => setUsFeet(e.target.value)} className="w-1/2 border p-2 rounded" />
                  <input type="number" placeholder="Inches" value={usInches} onChange={e => setUsInches(e.target.value)} className="w-1/2 border p-2 rounded" />
                </div>
                <label>Weight (lbs):</label>
                <input type="number" placeholder="Pounds" value={usWeight} onChange={e => setUsWeight(e.target.value)} className="w-full border p-2 rounded" />
              </>
            ) : (
              <>
                <label>Height (cm):</label>
                <input type="number" placeholder="cm" value={metricHeight} onChange={e => setMetricHeight(e.target.value)} className="w-full border p-2 rounded" />
                <label>Weight (kg):</label>
                <input type="number" placeholder="kg" value={metricWeight} onChange={e => setMetricWeight(e.target.value)} className="w-full border p-2 rounded" />
              </>
            )}

            <button onClick={handleBMICalculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>

            <div className="bg-green-100 p-4 mt-4 rounded shadow text-center">
              <div className="text-lg font-bold text-green-700">{bmiResult || 'Your BMI will appear here'}</div>
            </div>
          </div>
        )}

        {activeTab === 'converter' && (
          <div className="space-y-4">
            <label className="block">Category:</label>
            <select value={convType} onChange={e => setConvType(e.target.value)} className="w-full border p-2 rounded">
              {Object.keys(unitOptions).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <input type="number" placeholder="Value" value={fromValue} onChange={e => setFromValue(e.target.value)} className="w-full border p-2 rounded" />

            <label>From:</label>
            <select value={fromUnit} onChange={e => setFromUnit(e.target.value)} className="w-full border p-2 rounded">
              {units.map(unit => <option key={unit}>{unit}</option>)}
            </select>

            <label>To:</label>
            <select value={toUnit} onChange={e => setToUnit(e.target.value)} className="w-full border p-2 rounded">
              {units.map(unit => <option key={unit}>{unit}</option>)}
            </select>

            <button onClick={handleConversion} className="bg-blue-600 text-white px-4 py-2 rounded">Convert</button>

            <div className="bg-blue-100 p-4 mt-4 rounded shadow text-center">
              <div className="text-lg font-bold text-blue-700">{convResult || 'Converted value will appear here'}</div>
            </div>
          </div>
        )}
      </div>
    </div>
    </HealthLayout>
  );
}
