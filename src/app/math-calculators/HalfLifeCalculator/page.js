'use client';
import { useState } from "react";
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import MathLayout from "@/components/MathLayout";
export default function HalfLifeCalculator() {
  const [nt, setNt] = useState("");
  const [n0, setN0] = useState("");
  const [t, setT] = useState("");
  const [t12, setT12] = useState("");
  const [result, setResult] = useState("");

  const [hl, setHl] = useState("");
  const [meanLifetime, setMeanLifetime] = useState("");
  const [decayConstant, setDecayConstant] = useState("");
  const [conversionResult, setConversionResult] = useState("");
  
  const calculate = async () => {
    const payload = { Nt: nt || null, N0: n0 || null, t: t || null, t12: t12 || null };

    const res = await fetch("http://localhost:5000/api/half-life", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (data.Nt) setNt(data.Nt);
    if (data.N0) setN0(data.N0);
    if (data.t) setT(data.t);
    if (data.t12) setT12(data.t12);
    if (data.error) {
      setResult(data.error);
    } else {
      setResult("Calculation complete.");
    }
  };

  const convert = async () => {
    const res = await fetch("http://localhost:5000/api/half-life/conversion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        t12: hl || null,
        meanLifetime: meanLifetime || null,
        decayConstant: decayConstant || null,
      }),
    });

    const data = await res.json();
    if (data.t12) setHl(data.t12);
    if (data.meanLifetime) setMeanLifetime(data.meanLifetime);
    if (data.decayConstant) setDecayConstant(data.decayConstant);
    setConversionResult(data.convertedFrom || data.error);
  };

  const clear = () => {
    setNt(""); setN0(""); setT(""); setT12(""); setResult("");
    setHl(""); setMeanLifetime(""); setDecayConstant(""); setConversionResult("");
  };

  return (
    <MathLayout>
        <div className="flex-1 -ml-12  items-center space-y-4">
    <div className="max-w-md mx-auto p-4 w-80 flex flex-col bg-white shadow-md rounded text-black space-y-4 ">
    
        <h2 className="text-xl font-bold mb-4">Half-Life Calculator</h2>
        <p className="text-sm text-gray-600 mb-4">
          Please provide any three of the following to calculate the fourth value.
        </p>
        <div className="space-y-3">
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 "
            placeholder="Quantity remains (Nt)"
            value={nt}
            onChange={(e) => setNt(e.target.value)}
            type="number"
          />
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 "
            placeholder="Initial quantity (N0)"
            value={n0}
            onChange={(e) => setN0(e.target.value)}
            type="number"
          />
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2"
            placeholder="Time (t)"
            value={t}
            onChange={(e) => setT(e.target.value)}
            type="number"
          />
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 "
            placeholder="Half-life (t½)"
            value={t12}
            onChange={(e) => setT12(e.target.value)}
            type="number"
          />
          <div className="flex gap-4">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              onClick={calculate}
            >
              Calculate
            </button>
            <button
              className="px-4 py-2 border bg-red-500 text-white rounded-md hover:bg-red-600"
              onClick={clear}
            >
              Clear
            </button>
          </div>
          {result && <p className="mt-4 text-green-700 font-medium">{result}</p>}
        </div>
      </div>


      <div className="max-w-md mx-auto p-4 w-80 bg-white shadow-md rounded text-black space-y-4 ">
        <h2 className="text-xl font-bold mb-4">Half-Life, Mean Lifetime, and Decay Constant Conversion</h2>
        <p className="text-sm text-gray-600 mb-4">
          Please provide any one of the following to get the other two.
        </p>
        <div className="space-y-3">
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Half-life (t½)"
            value={hl}
            onChange={(e) => setHl(e.target.value)}
            type="number"
          />
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Mean lifetime (τ)"
            value={meanLifetime}
            onChange={(e) => setMeanLifetime(e.target.value)}
            type="number"
          />
          <input
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Decay constant (λ)"
            value={decayConstant}
            onChange={(e) => setDecayConstant(e.target.value)}
            type="number"
          />
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            onClick={convert}
          >
            Calculate
          </button>
          <button
              className="px-4 py-2 border bg-red-500 text-white rounded-md hover:bg-red-600"
              onClick={clear}
            >
              Clear
            </button>
          {conversionResult && (
            <p className="mt-4 text-green-700 font-medium">{conversionResult}</p>
          )}
        </div>
      </div>
    </div>
  

        {/* Content of Rounding calculator */}
        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-80 ml-4  mb-10 mx-auto max-w-xl">
        <h2 className="font-bold">What is Half-life Calculator?</h2>
          <p>Half-life is the time required for half the quantity of a substance (usually a radioactive isotope) to decay or be eliminated.</p>
          <h4 className='font-bold'>What Can a Half-Life Calculator Do?</h4>
          <li>Initial amount of the substance</li>
          <li>Remaining amount after a certain time</li>
          <li>Elapsed time</li>
          <li>Half-life duration</li>
          
        </div>
    </MathLayout>
  );
}