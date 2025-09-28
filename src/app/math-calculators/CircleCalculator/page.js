"use client";
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

const CircleCalculator = () => {
    const [radius, setRadius] = useState('');
    const [diameter, setDiameter] = useState('');
    const [circumference, setCircumference] = useState('');
    const [area, setArea] = useState('');
    const [result, setResult] = useState({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

  const handleCalculate = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/circle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        radius: radius || null,
        diameter: diameter || null,
        circumference: circumference || null,
        area: area || null,
      })
    });

    const data = await res.json();

    if (res.ok) {
      setResult(data);
    } else {
      setResult({ error: data.error || "Something went wrong." });
    }

  } catch (err) {
    setResult({ error: "Server error or network issue." });
  }
};



    const clearFields = () => {
        setRadius('');
        setDiameter('');
        setCircumference('');
        setArea('');
        setResult({});
    };

    return (
        <MathLayout>
            <div className="w-full max-w-sm mr-60 bg-white rounded-lg shadow-md p-3 sm:p-4">
                <div className="flex items-center justify-between mb-2">
                    <h1 className="text-base sm:text-lg font-bold text-gray-800">Circle Calculator</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="text-red-500 hover:text-red-400"
                    >
                        <Info className="w-4 h-4" />
                    </button>
                </div>
                <p className="mb-2 text-gray-600 text-xs">Calculate area, circumference, and other properties of a circle.</p>
                <div className="space-y-4">
                    <div className="mb-4">
                        <label className="block mb-2 font-medium text-gray-700">Radius (R)</label>
                        <input 
                            type="number" 
                            value={radius} 
                            onChange={(e) => setRadius(e.target.value)}
                            className="w-full p-3 border rounded-lg outline-none ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 text-base" 
                            placeholder="Enter radius" 
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block mb-2 font-medium text-gray-700">Diameter (D)</label>
                        <input 
                            type="number" 
                            value={diameter} 
                            onChange={(e) => setDiameter(e.target.value)}
                            className="w-full p-3 border rounded-lg outline-none ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 text-base" 
                            placeholder="Enter diameter" 
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block mb-2 font-medium text-gray-700">Circumference (C)</label>
                        <input 
                            type="number" 
                            value={circumference} 
                            onChange={(e) => setCircumference(e.target.value)}
                            className="w-full p-3 border rounded-lg outline-none ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 text-base" 
                            placeholder="Enter circumference" 
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block mb-2 font-medium text-gray-700">Area (A)</label>
                        <input 
                            type="number" 
                            value={area} 
                            onChange={(e) => setArea(e.target.value)}
                            className="w-full p-3 border rounded-lg outline-none ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 text-base" 
                            placeholder="Enter area" 
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={handleCalculate} 
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                        >
                            Calculate
                        </button>
                        <button 
                            onClick={clearFields} 
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                        >
                            Clear
                        </button>
                    </div>
                </div>

                                {result.error ? (
                <div className="mt-6 text-red-600 bg-red-100 p-3 rounded">
                    {result.error}
                </div>
                ) : Object.keys(result).length > 0 && (
                <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold">Results:</h3>
                    <ul className="space-y-2 text-gray-700">
                    {result.radius && <li>Radius: {result.radius}</li>}
                    {result.diameter && <li>Diameter: {result.diameter}</li>}
                    {result.circumference && <li>Circumference: {result.circumference}</li>}
                    {result.area && <li>Area: {result.area}</li>}
                    </ul>
                </div>
                )}

            </div>

            <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="fixed inset-0 bg-black/30" />
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
                        <Dialog.Title className="text-xl font-bold">Circle Calculator Help</Dialog.Title>
                        <Dialog.Description className="mt-4 text-gray-600">
                            This calculator helps you find different measurements of a circle. You can enter any one value:
                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                <li>Radius (R)</li>
                                <li>Diameter (D = 2R)</li>
                                <li>Circumference (C = 2πR)</li>
                                <li>Area (A = πR²)</li>
                            </ul>
                            The calculator will automatically compute the other values.
                        </Dialog.Description>
                        <div className="mt-6">
                            <button 
                                onClick={() => setIsModalOpen(false)} 
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            >
                                Close
                            </button>
                        </div>
                    </Dialog.Panel>
                </div>
            </Dialog>
        </MathLayout>
    );
};

export default CircleCalculator;
