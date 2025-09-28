'use client';
import { useState } from "react";
import HealthLayout from '@/components/HealthLayout';

export default function BodyFatCalculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [waistFeet, setWaistFeet] = useState("");
  const [waistInches, setWaistInches] = useState("");
  const [result, setResult] = useState(null);

  const calculate = async () => {
    const res = await fetch("http://localhost:5000/calculate_body_fat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gender,
        age,
        weight,
        waistFeet,
        waistInches,
      }),
    });
    const data = await res.json();
    setResult(data);
  };

  const clear = () => {
    setGender("male");
    setAge("");
    setWeight("");
    setWaistFeet("");
    setWaistInches("");
    setResult(null);
  };

  return (
    <HealthLayout>
      <div className="flex-1 -ml-96">
        <div className="max-w-xl text-black bg-white w-72 mx-auto p-6 rounded-md shadow">
          <h1 className="text-lg font-bold mb-4">Body Fat Calculator</h1>

          {result && (
            <div className="p-4 bg-gray-100 border rounded">
              <p className="text-green-700 font-bold text-lg">
                Body Fat = {result.bodyFat}%
              </p>
              {result.compliant ? (
                <p className="text-green-700 mt-2">
                  You are in compliance with the maximum allowable body fat percentage standard.
                </p>
              ) : (
                <>
                  <p className="text-red-700 mt-2">
                    You are not in compliance with the maximum allowable body fat percentage standard,
                    which is {result.allowedFat}% for your age.
                  </p>
                  <p className="mt-2">
                    You need to reduce your body fat by {result.overPercent.replace("-", "")}% to meet the standard.
                    This reduction is equivalent to losing {result.fatToLose} pounds of body fat for your weight.
                  </p>
                </>
              )}
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label>Gender</label>
              <label><input type="radio" value="male" checked={gender === "male"} onChange={() => setGender("male")} /> Male</label>
              <label><input type="radio" value="female" checked={gender === "female"} onChange={() => setGender("female")} /> Female</label>
            </div>

            <div>
              <label className="block">Age</label>
              <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="border p-1 w-full rounded" />
            </div>

            <div>
              <label className="block">Weight (pounds)</label>
              <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="border p-1 w-full rounded" />
            </div>

            <div>
              <label className="block">Waist</label>
              <div className="flex gap-2">
                <input type="number" placeholder="feet" value={waistFeet} onChange={(e) => setWaistFeet(e.target.value)} className="border p-2 w-1/2 rounded" />
                <input type="number" placeholder="inches" value={waistInches} onChange={(e) => setWaistInches(e.target.value)} className="border p-2 w-1/2 rounded" />
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              <button onClick={calculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
              <button onClick={clear} className="bg-gray-400 text-white px-4 py-2 rounded">Clear</button>
            </div>
          </div>
        </div>
      </div>
    </HealthLayout>
  );
}
