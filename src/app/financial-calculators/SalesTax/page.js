'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function TaxCalculator() {
  const [beforeTax, setBeforeTax] = useState(100);
  const [taxRate, setTaxRate] = useState(6.5);
  const [afterTax, setAfterTax] = useState(null);
  const [taxAmount, setTaxAmount] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calculate = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/calculate-tax', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ beforeTax, taxRate }),
      });
      const data = await response.json();
      if (response.ok) {
        setTaxAmount(data.taxAmount.toFixed(2));
        setAfterTax(data.afterTax.toFixed(2));
      } else {
        alert(data.error || 'Failed to calculate.');
      }
    } catch (err) {
      alert('Error connecting to server.');
    }
  };

  const clear = () => {
    setBeforeTax(0);
    setTaxRate(0);
    setAfterTax(null);
    setTaxAmount(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 space-y-4 -ml-96">
        <div className="w-80 space-x-3 rounded-lg shadow-lg text-black max-w-md mx-auto bg-white p-6 border border-gray-300">
          <h1 className="text-lg font-bold">Sales Tax Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <Info className="w-5 h-5" />
            </button>
          </h1>
          <div className="w-full space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Before Tax Price:</label>
              <input
                type="number"
                value={beforeTax}
                onChange={(e) => setBeforeTax(parseFloat(e.target.value))}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Sales Tax Rate (%):</label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(parseFloat(e.target.value))}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">After Tax Price:</label>
              <input
                type="text"
                value={afterTax !== null ? `$${afterTax}` : ''}
                disabled
                className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100 text-gray-700"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={calculate}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Calculate
              </button>
              <button
                onClick={clear}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Clear
              </button>
            </div>

            {afterTax !== null && (
              <div className="mt-4 space-y-2 text-sm">
                <p>Before Tax Price: <strong>${beforeTax.toFixed(2)}</strong></p>
                <p>Sales Tax: <strong>{taxRate.toFixed(2)}%</strong> or <strong>${taxAmount}</strong></p>
                <p>After Tax Price: <strong>${afterTax}</strong></p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">How to Use Sales Tax Calculator</Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Enter the price before tax in the "Before Tax Price" field.</li>
              <li>Enter the applicable tax rate (e.g., 6.5).</li>
              <li>Click "Calculate" to get the total and tax amount.</li>
              <li>Use "Clear" to reset all fields.</li>
            </ul>
            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
            >
              Close
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </FinancialLayout>
  );
}
