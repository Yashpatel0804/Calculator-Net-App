"use client";
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

const API_BASE = 'http://localhost:5009/'; // adjust if hosted elsewhere

export default function RootCalculator() {
  const [squareInput, setSquareInput] = useState('');
  const [cubeInput, setCubeInput] = useState('');
  const [generalInput, setGeneralInput] = useState('');
  const [generalDegree, setGeneralDegree] = useState('');
  const [squareRoot, setSquareRoot] = useState('?');
  const [cubeRoot, setCubeRoot] = useState('?');
  const [generalRoot, setGeneralRoot] = useState('?');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const fetchResult = async (endpoint, body, setResult) => {
    try {
      const res = await fetch(`${API_BASE}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.result !== undefined) {
        setResult(data.result);
      } else {
        setResult('Error');
      }
    } catch {
      setResult('Error');
    }
  };

  const calculateSquareRoot = () => {
    fetchResult('square-root', { number: squareInput }, setSquareRoot);
  };

  const calculateCubeRoot = () => {
    fetchResult('cube-root', { number: cubeInput }, setCubeRoot);
  };

  const calculateGeneralRoot = () => {
    fetchResult('general-root', { number: generalInput, degree: generalDegree }, setGeneralRoot);
  };

  const clearInputs = () => {
    setSquareInput('');
    setCubeInput('');
    setGeneralInput('');
    setGeneralDegree('');
    setSquareRoot('?');
    setCubeRoot('?');
    setGeneralRoot('?');
  };

  const openModal = (message) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  return (
    <MathLayout>
      <div className="flex flex-col items-center space-y-8">
        {/* Square Root */}
        <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-6">
          <h1 className="text-lg font-bold text-gray-800">Square Root Calculator
          <button onClick={() => openModal('Calculates the square root of a number.')} className="text-red-500 hover:text-red-400">
            <Info className="w-4 ml-9 h-4" />
          </button>
          </h1>
          
          <input type="number" value={squareInput} onChange={(e) => setSquareInput(e.target.value)} className="w-full p-2 mb-2 border rounded" placeholder="Enter number" />
          <div className="flex gap-2">
            <button onClick={calculateSquareRoot} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">Calculate</button>
            <button onClick={clearInputs} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded">Clear</button>
          </div>
          {squareRoot !== '?' && <p className="mt-4">Result: <strong>{squareRoot}</strong></p>}
        </div>
  
        {/* Cube Root */}
        <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800">Cube Root Calculator
          <button onClick={() => openModal('Calculates the cube root of a number.')} className="text-red-500 hover:text-red-400">
            <Info className="w-4 ml-9 h-4" />
          </button>
          </h2>
          
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-2xl">³√</span>
            <input type="number" value={cubeInput} onChange={(e) => setCubeInput(e.target.value)} className="border p-2 rounded w-full" placeholder="Enter number" />
          </div>
          <div className="flex space-x-2">
            <button onClick={calculateCubeRoot} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">Calculate</button>
            <button onClick={clearInputs} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded">Clear</button>
          </div>
          <p className="mt-4">Result: <strong>{cubeRoot}</strong></p>
        </div>
  
        {/* General Root */}
        <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800">General Root Calculator
          <button onClick={() => openModal('Specify the degree to calculate any nth root.')} className="text-red-500 hover:text-red-400">
            <Info className="w-4 ml-9 h-4" />
          </button>
          </h2>
          
          <div className="flex items-center space-x-2 mb-4">
            <input type="number" value={generalDegree} onChange={(e) => setGeneralDegree(e.target.value)} className="border p-2 rounded w-32" placeholder="Degree" />
            <span className="text-2xl">√</span>
            <input type="number" value={generalInput} onChange={(e) => setGeneralInput(e.target.value)} className="border p-2 rounded w-32" placeholder="Number" />
          </div>
          <div className="flex space-x-2">
            <button onClick={calculateGeneralRoot} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">Calculate</button>
            <button onClick={clearInputs} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded">Clear</button>
          </div>
          <p className="mt-4">Result: <strong>{generalRoot}</strong></p>
        </div>
      </div>
    </MathLayout>
  );
} 