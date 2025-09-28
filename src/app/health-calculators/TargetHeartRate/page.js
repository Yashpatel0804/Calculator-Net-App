'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';

export default function TargetHeartRateCalculator() {
  const [age, setAge] = useState('');
  const [restingHR, setRestingHR] = useState('');
  const [maxHRSource, setMaxHRSource] = useState('age');
  const [formula, setFormula] = useState('haskell');
  const [intensity, setIntensity] = useState('karvonen');
  const [submitted, setSubmitted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [result, setResult] = useState('');

  const calculateMaxHR = (age) => {
    const ageNum = parseInt(age);
    switch (formula) {
      case 'haskell':
        return 220 - ageNum;
      case 'tanaka':
        return Math.round(208 - 0.7 * ageNum);
      case 'nes':
        return Math.round(211 - 0.64 * ageNum);
      default:
        return 220 - ageNum;
    }
  };

  const handleCalculate = () => {
    if (maxHRSource === 'age' && !age) return alert('Please enter age');
    const ageNum = parseInt(age);
    const rhr = parseInt(restingHR) || 70;
    const maxHR = maxHRSource === 'age' ? calculateMaxHR(ageNum) : 190;

    let minTarget, maxTarget;

    if (intensity === 'karvonen') {
      minTarget = Math.round(((maxHR - rhr) * 0.5 + rhr));
      maxTarget = Math.round(((maxHR - rhr) * 0.85 + rhr));
    } else if (intensity === 'borg') {
      minTarget = Math.round(maxHR * 0.6);
      maxTarget = Math.round(maxHR * 0.8);
    } else if (intensity === 'cr10') {
      minTarget = Math.round(maxHR * 0.5);
      maxTarget = Math.round(maxHR * 0.9);
    }

    setResult(`Your target heart rate zone is ${minTarget} – ${maxTarget} bpm.`);
    setSubmitted(true);
  };

  const handleClear = () => {
    setAge('');
    setRestingHR('');
    setMaxHRSource('age');
    setFormula('haskell');
    setIntensity('karvonen');
    setSubmitted(false);
    setResult('');
  };

  return (
    <HealthLayout>
      <div className='flex-1 -ml-96'>
        <div className="max-w-xl text-black w-80 mx-auto p-4 bg-white rounded shadow-md space-y-2">
          <h2 className="text-lg font-semibold">Target Heart Rate</h2>

          {/* Max Heart Rate Source */}
          <div className="flex items-center space-x-4">
            <label>
              <input
                type="radio"
                name="maxHRSource"
                value="age"
                checked={maxHRSource === 'age'}
                onChange={(e) => setMaxHRSource(e.target.value)}
              />{' '}
              Estimate from age
            </label>
            <label>
              <input
                type="radio"
                name="maxHRSource"
                value="test"
                checked={maxHRSource === 'test'}
                onChange={(e) => setMaxHRSource(e.target.value)}
              />{' '}
              Test result
            </label>
          </div>

          {/* Age Input */}
          {maxHRSource === 'age' && (
            <div>
              <label className="block mb-1 font-medium">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full p-1 border rounded"
                placeholder="Enter age"
              />
            </div>
          )}

          {/* Resting HR */}
          <div>
            <label className="block mb-1 font-medium">
              Resting Heart Rate (bpm)
            </label>
            <input
              type="number"
              value={restingHR}
              onChange={(e) => setRestingHR(e.target.value)}
              className="w-full p-1 border rounded"
              placeholder="Optional"
            />
          </div>

          {/* Toggle Settings */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="text-blue-600 underline text-sm"
          >
            {showSettings ? 'Hide Settings' : 'Show Settings'}
          </button>

          {/* Settings Panel */}
          {showSettings && (
            <div className="mt-2 p-3 border rounded bg-gray-50 space-y-4">
              {/* Formula */}
              <div>
                <h4 className="font-semibold mb-2 text-sm">Max Heart Rate Formula</h4>
                <label className="block">
                  <input
                    type="radio"
                    name="formula"
                    value="haskell"
                    checked={formula === 'haskell'}
                    onChange={(e) => setFormula(e.target.value)}
                  />{' '}
                  Haskell & Fox (1971)
                </label>
                <label className="block">
                  <input
                    type="radio"
                    name="formula"
                    value="tanaka"
                    checked={formula === 'tanaka'}
                    onChange={(e) => setFormula(e.target.value)}
                  />{' '}
                  Tanaka et al. (2001)
                </label>
                <label className="block">
                  <input
                    type="radio"
                    name="formula"
                    value="nes"
                    checked={formula === 'nes'}
                    onChange={(e) => setFormula(e.target.value)}
                  />{' '}
                  Nes et al. (2013)
                </label>
              </div>

              {/* Intensity Scale */}
              <div>
                <h4 className="font-semibold mb-2 text-sm">Intensity Scale</h4>
                <label className="block">
                  <input
                    type="radio"
                    name="intensity"
                    value="karvonen"
                    checked={intensity === 'karvonen'}
                    onChange={(e) => setIntensity(e.target.value)}
                  />{' '}
                  Karvonen Formula
                </label>
                <label className="block">
                  <input
                    type="radio"
                    name="intensity"
                    value="borg"
                    checked={intensity === 'borg'}
                    onChange={(e) => setIntensity(e.target.value)}
                  />{' '}
                  Borg Scale
                </label>
                <label className="block">
                  <input
                    type="radio"
                    name="intensity"
                    value="cr10"
                    checked={intensity === 'cr10'}
                    onChange={(e) => setIntensity(e.target.value)}
                  />{' '}
                  Borg CR10 Scale
                </label>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={handleCalculate}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Calculate
            </button>
            <button
              onClick={handleClear}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Clear
            </button>
          </div>

          {/* Output */}
          {submitted && (
            <div className="mt-4 p-3 border-l-4 border-green-600 bg-green-50 text-green-700">
              <p>{result}</p>
            </div>
          )}
        </div>
      </div>
    </HealthLayout>
  );
}
