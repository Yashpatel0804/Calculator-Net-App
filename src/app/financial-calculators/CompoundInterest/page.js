"use client";

import React, { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";
import { Dialog } from "@headlessui/react";
import { Info } from "lucide-react";
import axios from "axios";

const CompoundInterestConverter = () => {
  const [interestRate, setInterestRate] = useState("6");
  const [principal, setPrincipal] = useState("1000"); // Dynamic principal input
  const [inputCompound, setInputCompound] = useState("monthly");
  const [outputCompound, setOutputCompound] = useState("annually");
  const [result, setResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Calculate the compound interest via Flask API
  const handleCalculate = async () => {
    try {
      const response = await axios.post("http://localhost:5000/calculate_compound_interest", {
        principal: principal,  // Now it's dynamic
        interestRate: interestRate,
        time: 5,  // This should come from user input (e.g., time in years)
        inputCompound: inputCompound,
        outputCompound: outputCompound,
      });

      // Check if the response contains the expected result field
      console.log("API response:", response.data);

      // Assuming the result is in response.data.result, update state
      if (response.data.result) {
        setResult(response.data.result);
      } else {
        alert("Invalid response from server.");
      }
    } catch (error) {
      console.error("Error calculating compound interest:", error);
      alert("Failed to calculate compound interest. Check inputs and try again.");
    }
  };

  // Clear input fields
  const handleClear = () => {
    setPrincipal("1000");  // Reset to default 1000
    setInterestRate("6");
    setInputCompound("monthly");
    setOutputCompound("annually");
    setResult(null);
  };

  // Print the result
  const handlePrint = () => {
    window.print();
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-12">
        <div className="max-w-sm text-black w-80 bg-white rounded p-4 shadow text-sm space-y-3">
          <h1 className="text-base font-bold">
            Compound Interest Calculator
            <button onClick={() => setIsModalOpen(true)}>
              <Info className="w-5 h-5 text-red-500 ml-2 hover:text-red-600" />
            </button>
          </h1>

          <div className="bg-blue-600 text-white p-2 px-4 rounded-t-md text-sm font-medium">
            Enter the values and click Calculate
          </div>

          {/* Principal Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">Principal Amount (USD)</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="mt-1 w-40 px-3 py-2 border rounded-md"
              placeholder="e.g. 1000"
            />
          </div>

          {/* Interest Rate Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">Input Interest (%)</label>
            <input
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              className="mt-1 w-40 px-3 py-2 border rounded-md"
              placeholder="e.g. 6"
            />
          </div>

          {/* From Compound Frequency */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">From Compounding</label>
            <select
              value={inputCompound}
              onChange={(e) => setInputCompound(e.target.value)}
              className="mt-1 w-40 px-3 py-2 border rounded-md"
            >
              <option value="daily">Daily (APR)</option>
              <option value="monthly">Monthly (APR)</option>
              <option value="quarterly">Quarterly (APR)</option>
              <option value="annually">Annually (APR)</option>
            </select>
          </div>

          {/* To Compound Frequency */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">To Compounding</label>
            <select
              value={outputCompound}
              onChange={(e) => setOutputCompound(e.target.value)}
              className="mt-1 w-40 px-3 py-2 border rounded-md"
            >
              <option value="daily">Daily (APY)</option>
              <option value="monthly">Monthly (APY)</option>
              <option value="quarterly">Quarterly (APY)</option>
              <option value="annually">Annually (APY)</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleCalculate}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 text-sm"
            >
              Calculate
            </button>
            <button
              onClick={handleClear}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 text-sm"
            >
              Clear
            </button>
            <button
              onClick={handlePrint}
              className="text-blue-600 px-4 py-2 rounded-md text-sm"
            >
              Print
            </button>
          </div>

          {/* Result Display */}
          <div className="mt-4 text-lg font-semibold text-green-700">
            Result: {result !== null ? `${result.toFixed(2)} USD` : "-"}
          </div>
        </div>

        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 ml-4 mb-10 mx-auto max-w-xl">
          <h1 className="font-bold text-base">How to Calculate Compound Interest?</h1>
          <p className="text-sm">
            Compound interest is calculated using the formula:
            <code>A = P(1 + r/n)^(nt)</code>, where:
            <ul className="list-disc pl-5 text-xs">
              <li><strong>P:</strong> Principal amount</li>
              <li><strong>r:</strong> Interest rate</li>
              <li><strong>n:</strong> Number of times interest is compounded</li>
              <li><strong>t:</strong> Time (in years)</li>
            </ul>
          </p>
        </div>

        {/* Modal with instructions */}
        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">
                How to Use the Compound Interest Calculator
              </Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Enter the interest rate (as a percentage).</li>
                <li>Choose the compounding frequency (daily, monthly, etc.).</li>
                <li>Click "Calculate" to compute the compound interest.</li>
                <li>Click "Clear" to reset the inputs.</li>
              </ul>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </FinancialLayout>
  );
};

export default CompoundInterestConverter;
