'use client';
import { useState } from "react";
import axios from "axios";
import HealthLayout from '@/components/HealthLayout';

const GymActivityCalculator = () => {
  const [activity, setActivity] = useState("Aerobics, Step: high impact");
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("30");
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("pounds");
  const [result, setResult] = useState(null);

  const calculate = async () => {
    try {
      const res = await axios.post("http://localhost:5000/calculate-gym-activity", {
        activity,
        hours,
        minutes,
        weight,
        unit,
      });
      setResult(res.data.calories_burned);
    } catch (error) {
      alert("Error calculating: " + error.response?.data?.error || error.message);
    }
  };

  const clear = () => {
    setActivity("Aerobics, Step: high impact");
    setHours("0");
    setMinutes("30");
    setWeight("");
    setUnit("pounds");
    setResult(null);
  };

  return (
    <HealthLayout>
    <div className="p-4 border text-black rounded max-w-xl mx-auto space-y-4 bg-white">
      <h2 className="text-lg font-bold">Gym Activity Calculator</h2>

      <div>
        <label className="block font-semibold mb-1">Select Activity:</label>
        <select className="w-full border px-2 py-1" value={activity} onChange={(e) => setActivity(e.target.value)}>
          {Object.keys({
            "Aerobics, Step: high impact": 1,
            "Aerobics, Step: low impact": 1,
            "Aerobics: high impact": 1,
            "Aerobics: low impact": 1,
            "Aerobics: water": 1,
            "Cycling, Stationary: moderate": 1,
            "Cycling, Stationary: vigorous": 1,
            "Calisthenics: moderate": 1,
            "Calisthenics: vigorous": 1,
            "Circuit Training: general": 1,
            "Elliptical Trainer: general": 1,
            "Rowing, Stationary: moderate": 1,
            "Rowing, Stationary: vigorous": 1,
            "Ski Machine: general": 1,
            "Stair Step Machine: general": 1,
            "Stretching, Hatha Yoga": 1,
            "Weight Lifting: general": 1,
            "Weight Lifting: vigorous": 1
          }).map((key) => (
            <option key={key}>{key}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Duration (Hours):</label>
          <select className="w-full border px-2 py-1" value={hours} onChange={(e) => setHours(e.target.value)}>
            {Array.from({ length: 6 }, (_, i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Minutes:</label>
          <select className="w-full border px-2 py-1" value={minutes} onChange={(e) => setMinutes(e.target.value)}>
            {Array.from({ length: 60 }, (_, i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Body Weight:</label>
          <input className="w-full border px-2 py-1" placeholder="150" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Unit:</label>
          <select className="w-full border px-2 py-1" value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option>pounds</option>
            <option>kgs</option>
          </select>
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <button className="bg-green-700 text-white px-4 py-2 rounded" onClick={calculate}>Calculate</button>
        <button className="bg-gray-300 text-black px-4 py-2 rounded" onClick={clear}>Clear</button>
      </div>

      {result !== null && (
        <div className="mt-4 bg-gray-100 p-4 border rounded text-green-700 font-semibold">
          Estimated Calories Burned: {result} kcal
        </div>
      )}
    </div>
    </HealthLayout>
  );
};

export default GymActivityCalculator;
