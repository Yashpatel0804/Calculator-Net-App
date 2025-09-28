'use client';
import React, { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function PercentCalculator() {
  const [observed, setObserved] = useState("");
  const [trueValue, setTrueValue] = useState("");
  const [percentError, setPercentError] = useState(null);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const calculateError = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/percent-error', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          observed: observed,
          true_value: trueValue,
        }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }
  
      setPercentError(data.percent_error);
      setIsErrorModalOpen(false);
    } catch (err) {
      setErrorMessage(err.message);
      setIsErrorModalOpen(true);
    }
  };
  

  const clearFields = () => {
    setObserved("");
    setTrueValue("");
    setPercentError(null);
    setIsErrorModalOpen(false); // Close the modal if it's open
  };

  return (
    <MathLayout>
      <div className="flex-1 -ml-1 ">
        <div className="max-w-md p-6 text-black w-80 -ml-12 bg-white rounded-2xl shadow-xl space-y-6">
          <h1 className="text-2xl font-bold text-center">
            Percentage Error
            <button
              onClick={() => setIsErrorModalOpen(true)}
              className="text-red-500 hover:text-red-700 ml-1 mb-2"
            >
              <Info className="w-5 h-5" />
            </button>
          </h1>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Observed Value
          </label>
          <input
            type="number"
            className="w-full border rounded-md p-2"
            placeholder="Observed Value"
            value={observed}
            onChange={(e) => setObserved(e.target.value)}
          />
          <label className="block text-sm font-medium text-gray-700 mb-1">
            True Value
          </label>
          <input
            type="number"
            className="w-full border rounded-md p-2"
            placeholder="True Value"
            value={trueValue}
            onChange={(e) => setTrueValue(e.target.value)}
          />

          <div className="flex gap-4">
            <button
              onClick={calculateError}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Calculate
            </button>
            <button
              onClick={clearFields}
              className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
            >
              Clear
            </button>
          </div>

          {percentError !== null && (
            <div className="text-center text-xl font-semibold">
              Percentage Error: {percentError}%
            </div>
          )}
        </div>
      </div>

      <Dialog open={isErrorModalOpen} onClose={() => setIsErrorModalOpen(false)} className="relative z-50">
  <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
  <div className="fixed inset-0 flex items-center justify-center p-4">
    <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
      <Dialog.Title className="text-xl font-bold text-black">
        Error
      </Dialog.Title>
      <Dialog.Description className="mt-4 text-gray-600">
        {errorMessage} {/* Display the error message here */}
        This calculator helps you find the percentage error between an observed value and a true value.
        <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Enter the observed value.</li>
                <li>Enter the true value (must not be zero).</li>
                <li>Click "Calculate" to find the percentage error.</li>
                <li>Use "Clear" to reset the fields and result.</li>
              </ul>
      </Dialog.Description>
      <div className="mt-6">
        <button
          onClick={() => setIsErrorModalOpen(false)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    </Dialog.Panel>
  </div>
</Dialog>

             {/* Content add in PercentageError */}
      <div className="bg-white p-6 rounded-lg text-gray-800 shadow-lg w-80 max-w-xl">
        <h2 className='font-bold'>Definition of Percentage Error:</h2>
      <p>
      Percentage error is a measure of how much a calculated or observed value deviates from a true or accepted value, expressed as a percentage. It provides a way to quantify the accuracy of a measurement or estimate.
      </p>
      <br />
      <h3 className='font-bold'>Formula:</h3>
      <p>
      This formula calculates the difference between the observed value and the true value, divides it by the true value, and then multiplies by 100 to convert it into a percentage.
      </p>
      <br />
      <h3 className='font-bold'>Interpretation of Results::</h3>
      <h5 className='font-bold'>Science and Engineering:</h5>
      <p>
      Percentage error is commonly used to assess the accuracy of experimental results. For example, in physics experiments, researchers compare their measured values to theoretical predictions.
      </p>
      <br />
      
    </div>
    </MathLayout>
  );
}