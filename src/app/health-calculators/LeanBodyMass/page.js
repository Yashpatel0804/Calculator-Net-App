'use client';
import { useState } from "react";
import HealthLayout from '@/components/HealthLayout';

const unitConversions = {
  Length: {
    Meter: 1,
    Kilometer: 1000,
    Centimeter: 0.01,
    Millimeter: 0.001,
    Micrometer: 1e-6,
    Nanometer: 1e-9,
    Mile: 1609.34,
    Yard: 0.9144,
    Foot: 0.3048,
    Inch: 0.0254,
    "Light Year": 9.461e15
  },
  Weight: {
    Gram: 0.001,
    Kilogram: 1,
    Miligram: 0.000001,
    "Metric Ton": 1000,
    "Long Ton": 1016.05,
    "Short Ton": 907.184,
    Pound: 0.453592,
    Ounce: 0.0283495,
    Carrat: 0.0002,
    "Atomic Mass Unit": 1.660539e-27
  },
  Temperature: {}, // Handled separately
  Area: {},
  Volume: {}
};

function convertTemperature(value, from, to) {
  if (from === to) return value;
  let celsius;
  if (from === "Fahrenheit") celsius = (value - 32) * 5 / 9;
  else if (from === "Kelvin") celsius = value - 273.15;
  else celsius = value;

  if (to === "Fahrenheit") return celsius * 9 / 5 + 32;
  if (to === "Kelvin") return celsius + 273.15;
  return celsius;
}

export default function LeanBodyMassCalculator() {
  const [unit, setUnit] = useState("metric");
  const [gender, setGender] = useState("male");
  const [age14OrYounger, setAge14OrYounger] = useState("no");
  const [height, setHeight] = useState({ cm: "", ft: "", in: "" });
  const [weight, setWeight] = useState({ kg: "", lb: "" });
  const [result, setResult] = useState(null);
  const [unitTab, setUnitTab] = useState("other");
  const [activeTab, setActiveTab] = useState("Length");
  const [convInput, setConvInput] = useState(1);
  const [convFrom, setConvFrom] = useState("Meter");
  const [convTo, setConvTo] = useState("Kilometer");
  const [convResult, setConvResult] = useState(null);

  const clear = () => {
    setHeight({ cm: "", ft: "", in: "" });
    setWeight({ kg: "", lb: "" });
    setResult(null);
  };

  const unitOptions = {
    Length: Object.keys(unitConversions.Length),
    Temperature: ["Celsius", "Fahrenheit", "Kelvin"],
    Area: [],
    Volume: [],
    Weight: Object.keys(unitConversions.Weight)
  };

  const calculate = () => {
    let heightCm = 0;
    let weightKg = 0;

    if (unit === "metric") {
      heightCm = parseFloat(height.cm);
      weightKg = parseFloat(weight.kg);
    } else {
      const ft = parseFloat(height.ft) || 0;
      const inches = parseFloat(height.in) || 0;
      const totalInches = ft * 12 + inches;
      heightCm = totalInches * 2.54;
      weightKg = parseFloat(weight.lb) * 0.453592;
    }

    const isMale = gender === "male";

    const boer = isMale
      ? 0.407 * weightKg + 0.267 * heightCm - 19.2
      : 0.252 * weightKg + 0.473 * heightCm - 48.3;

    const james = isMale
      ? 1.1 * weightKg - 128 * ((weightKg ** 2) / (heightCm ** 2))
      : 1.07 * weightKg - 148 * ((weightKg ** 2) / (heightCm ** 2));

    const hume = isMale
      ? 0.32810 * weightKg + 0.33929 * heightCm - 29.5336
      : 0.29569 * weightKg + 0.41813 * heightCm - 43.2933;

    const avgLeanMass = (boer + james + hume) / 3;
    const bodyFatMass = weightKg - avgLeanMass;
    const bodyFatPercentage = (bodyFatMass / weightKg) * 100;

    setResult({
      boer: boer.toFixed(1),
      james: james.toFixed(1),
      hume: hume.toFixed(1),
      bodyWeight: weightKg.toFixed(1),
      bodyFatPercentage: bodyFatPercentage.toFixed(1),
    });
  };

  const tabClass = (name) => `px-4 py-2 rounded ${unitTab === name ? "bg-blue-500 text-white" : "bg-gray-200"}`;

  const handleUnitConvert = () => {
    let result = null;
    if (activeTab === "Temperature") {
      result = convertTemperature(parseFloat(convInput), convFrom, convTo);
    } else {
      const factorFrom = unitConversions[activeTab][convFrom];
      const factorTo = unitConversions[activeTab][convTo];
      result = (parseFloat(convInput) * factorFrom) / factorTo;
    }
    setConvResult(result.toFixed(4));
  };

  return (
    <HealthLayout>
      <div className="flex -ml-12">
        <div className="max-w-xl text-black w-80 bg-white mx-auto p-4">
          <h2 className="text-lg font-bold mb-4">Lean Body Mass Calculator</h2>
          <div className="flex space-x-2 mb-2">
            <button className={tabClass("metric")} onClick={() => setUnit("metric")}>Metric Units</button>
            <button className={tabClass("us")} onClick={() => setUnit("us")}>US Units</button>
            <button className={tabClass("other")} onClick={() => setUnitTab("other")}>Other Units</button>
          </div>

          <div className="mb-2">
            <label className="mr-4">Gender:</label>
            <label className="mr-2"><input type="radio" checked={gender === "male"} onChange={() => setGender("male")} /> Male</label>
            <label><input type="radio" checked={gender === "female"} onChange={() => setGender("female")} /> Female</label>
          </div>

          {unit === "metric" ? (
            <>
              <div className="mb-2">
                <label className="block">Height (cm):</label>
                <input type="text" value={height.cm} onChange={(e) => setHeight({ ...height, cm: e.target.value })} className="border p-1 w-full" />
              </div>
              <div className="mb-2">
                <label className="block">Weight (kg):</label>
                <input type="text" value={weight.kg} onChange={(e) => setWeight({ ...weight, kg: e.target.value })} className="border p-1 w-full" />
              </div>
            </>
          ) : (
            <>
              <div className="mb-2">
                <label className="block">Height:</label>
                <div className="flex space-x-2">
                  <input type="text" placeholder="ft" value={height.ft} onChange={(e) => setHeight({ ...height, ft: e.target.value })} className="border p-1 w-1/2" />
                  <input type="text" placeholder="in" value={height.in} onChange={(e) => setHeight({ ...height, in: e.target.value })} className="border p-1 w-1/2" />
                </div>
              </div>
              <div className="mb-2">
                <label className="block">Weight (lb):</label>
                <input type="text" value={weight.lb} onChange={(e) => setWeight({ ...weight, lb: e.target.value })} className="border p-1 w-full" />
              </div>
            </>
          )}

          <div className="flex space-x-2 mt-4">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded" onClick={calculate}>Calculate</button>
            <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={clear}>Clear</button>
          </div>

          {result && (
            <div className="bg-green-100 p-4 rounded mt-4">
              <h2 className="font-bold mb-2">Results</h2>
              <p>Boer: {result.boer} kg</p>
              <p>James: {result.james} kg</p>
              <p>Hume: {result.hume} kg</p>
              <p>Total Body Weight: {result.bodyWeight} kg</p>
              <p>Estimated Body Fat Percentage: {result.bodyFatPercentage}%</p>
            </div>
          )}

          {unitTab === 'other' && (
            <div className="p-6 space-y-4 bg-blue-50 mt-4">
              <h2 className="text-lg font-semibold text-blue-800">Unit Converter</h2>
              <p className="text-sm text-gray-700">Use this converter to convert to the unit accepted by the calculator.</p>

              <div className="flex flex-wrap gap-2">
                {Object.keys(unitOptions).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 text-sm border rounded ${activeTab === tab ? 'bg-blue-700 text-white' : 'bg-white'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="bg-white p-4 rounded shadow">
                <div>
                  <label>Value:</label>
                  <input type="number" value={convInput} onChange={(e) => setConvInput(e.target.value)} className="border px-2 py-1 w-full mt-1" />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <div>
                    <label>From:</label>
                    <select className="border px-2 py-1 w-36" value={convFrom} onChange={(e) => setConvFrom(e.target.value)}>
                      {unitOptions[activeTab].map((unit) => (
                        <option key={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label>To:</label>
                    <select className="border px-2 py-1 w-36" value={convTo} onChange={(e) => setConvTo(e.target.value)}>
                      {unitOptions[activeTab].map((unit) => (
                        <option key={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-x-4 mt-4">
                  <button onClick={handleUnitConvert} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button onClick={() => setConvResult(null)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Clear</button>
                </div>
                {convResult && <p className="mt-2 text-green-700 font-semibold">Converted Result: {convResult}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </HealthLayout>
  );
}
