'use client';
import { useState } from "react";
import HealthLayout from '@/components/HealthLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function PregnancyWeightGainCalculator() {
  const [tab, setTab] = useState("us");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Inputs
  const [week, setWeek] = useState(0);
  const [isTwin, setIsTwin] = useState(false);
  const [heightFeet, setHeightFeet] = useState('');
  const [heightInches, setHeightInches] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [preWeight, setPreWeight] = useState('');
  const [currentWeight, setCurrentWeight] = useState('');

  const [result, setResult] = useState(null);

  const clearAll = () => {
    setWeek(0);
    setIsTwin(false);
    setHeightFeet('');
    setHeightInches('');
    setHeightCm('');
    setPreWeight('');
    setCurrentWeight('');
    setResult(null);
  };

  const calculate = () => {
    let heightMeters;
    let preKg;
    let currentKg;

    if (tab === 'us') {
      const heightInInches = (parseFloat(heightFeet) || 0) * 12 + (parseFloat(heightInches) || 0);
      heightMeters = heightInInches * 0.0254;
      preKg = parseFloat(preWeight) * 0.453592;
      currentKg = parseFloat(currentWeight) * 0.453592;
    } else {
      heightMeters = (parseFloat(heightCm) || 0) / 100;
      preKg = parseFloat(preWeight);
      currentKg = parseFloat(currentWeight);
    }

    if (!heightMeters || !preKg || !currentKg || heightMeters <= 0 || preKg <= 0 || currentKg <= 0) {
      setResult(null);
      return;
    }

    const bmi = preKg / (heightMeters * heightMeters);
    let totalMin, totalMax;

    if (isTwin) {
      totalMin = 16.8;
      totalMax = 24.5;
    } else if (bmi < 18.5) {
      totalMin = 12.5;
      totalMax = 18;
    } else if (bmi < 25) {
      totalMin = 11.5;
      totalMax = 16;
    } else if (bmi < 30) {
      totalMin = 7;
      totalMax = 11.5;
    } else {
      totalMin = 5;
      totalMax = 9;
    }

    const expectedGainMin = Math.min((week / 40) * totalMin, totalMin).toFixed(1);
    const expectedGainMax = Math.min((week / 40) * totalMax, totalMax).toFixed(1);
    const actualGain = (currentKg - preKg).toFixed(1);

    setResult({
      bmi: bmi.toFixed(1),
      totalMin,
      totalMax,
      expectedGainMin,
      expectedGainMax,
      actualGain,
      unit: tab === 'us' ? 'lbs' : 'kg',
    });
  };

  return (
    <HealthLayout>
      <div className="flex -ml-12">
        <div className="p-6 max-w-xl text-black w-80 mx-auto bg-white rounded">
          <h1 className="text-base -ml-2 font-bold mb-4">Pregnancy Weight Gain Calculator
            <button onClick={() => setIsModalOpen(true)} className="text-red-500 hover:text-red-400">
              <Info className="w-5 h-5 -mr-1" />
            </button>
          </h1>

          {/* Tabs */}
          <div className="flex space-x-4 -ml-2 mb-4">
            <button onClick={() => setTab("us")} className={`px-4 py-2 font-semibold rounded ${tab === "us" ? "bg-blue-600 text-white" : "bg-gray-200"}`}>
              US Units
            </button>
            <button onClick={() => setTab("metric")} className={`px-4 py-2 font-semibold rounded ${tab === "metric" ? "bg-blue-600 text-white" : "bg-gray-200"}`}>
              Metric Units
            </button>
          </div>

          {/* Form */}
          {(tab === "us" || tab === "metric") && (
            <>
              <label className="block -ml-2 mb-2">
                Your Current Pregnancy Stage
                <select value={week} onChange={e => setWeek(parseInt(e.target.value))} className="w-full border p-2 mt-1">
                  {Array.from({ length: 41 }, (_, i) => (
                    <option key={i} value={i}>Week {i}</option>
                  ))}
                </select>
              </label>

              <label className="block -ml-2 mb-2">
                Pregnant with Twins
                <div className="flex space-x-4 mt-1">
                  <label><input type="radio" name="twins" checked={!isTwin} onChange={() => setIsTwin(false)} /> No</label>
                  <label><input type="radio" name="twins" checked={isTwin} onChange={() => setIsTwin(true)} /> Yes</label>
                </div>
              </label>

              {tab === 'us' ? (
                <>
                  <label className="block -ml-2 mb-2">
                    Your Height
                    <div className="flex items-center gap-2 mt-1">
                      <input type="text" value={heightFeet} onChange={e => setHeightFeet(e.target.value)} className="w-16 border p-1" placeholder="Feet" />
                      <span>feet</span>
                      <input type="text" value={heightInches} onChange={e => setHeightInches(e.target.value)} className="w-16 border p-1" placeholder="Inches" />
                      <span>inches</span>
                    </div>
                  </label>
                  <label className="block -ml-2 mb-2">
                    Your Weight Before Pregnancy
                    <div className="flex items-center mt-1">
                      <input type="text" value={preWeight} onChange={e => setPreWeight(e.target.value)} className="border p-2 w-full" />
                      <span className="ml-2">pounds</span>
                    </div>
                  </label>
                  <label className="block -ml-2 mb-4">
                    Your Weight Now
                    <div className="flex items-center mt-1">
                      <input type="text" value={currentWeight} onChange={e => setCurrentWeight(e.target.value)} className="border p-2 w-full" />
                      <span className="ml-2">pounds</span>
                    </div>
                  </label>
                </>
              ) : (
                <>
                  <label className="block -ml-2 mb-2">
                    Your Height
                    <div className="flex items-center mt-1">
                      <input type="text" value={heightCm} onChange={e => setHeightCm(e.target.value)} className="border p-2 w-full" />
                      <span className="ml-2">cm</span>
                    </div>
                  </label>
                  <label className="block -ml-2 mb-2">
                    Your Weight Before Pregnancy
                    <div className="flex items-center mt-1">
                      <input type="text" value={preWeight} onChange={e => setPreWeight(e.target.value)} className="border p-2 w-full" />
                      <span className="ml-2">kg</span>
                    </div>
                  </label>
                  <label className="block -ml-2 mb-4">
                    Your Weight Now
                    <div className="flex items-center mt-1">
                      <input type="text" value={currentWeight} onChange={e => setCurrentWeight(e.target.value)} className="border p-2 w-full" />
                      <span className="ml-2">kg</span>
                    </div>
                  </label>
                </>
              )}

              <button onClick={calculate} className="bg-blue-500 -ml-2 text-white px-4 py-2 rounded mr-2">Calculate</button>
              <button onClick={clearAll} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Clear</button>
            </>
          )}

          {result && (
            <div className="mt-4 p-4 bg-green-100 border-l-4 border-green-600 text-green-800 text-sm">
              <p><strong>Pre-pregnancy BMI:</strong> {result.bmi}</p>
              <p><strong>Total Recommended Gain:</strong> {result.totalMin}–{result.totalMax} {result.unit}</p>
              <p><strong>Expected Gain till Week {week}:</strong> {result.expectedGainMin}–{result.expectedGainMax} {result.unit}</p>
              <p><strong>Your Gain:</strong> {result.actualGain} {result.unit}</p>
            </div>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">
              Pregnancy Weight Gain Calculator Help
            </Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">
              <p>
                The Pregnancy Weight Gain Calculator estimates how much weight you should gain during pregnancy based on your pre-pregnancy BMI and current week.
              </p>
              {/* rest unchanged */}
            </Dialog.Description>
            <div className="mt-4">
              <button onClick={() => setIsModalOpen(false)} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </HealthLayout>
  );
}
