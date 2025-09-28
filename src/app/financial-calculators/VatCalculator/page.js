'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

const VatCalculator = () => {
  const [vatRate, setVatRate] = useState('8');
  const [netPrice, setNetPrice] = useState('1200');
  const [grossPrice, setGrossPrice] = useState('');
  const [taxAmount, setTaxAmount] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCalculate = async () => {
    const response = await fetch('http://localhost:5000/api/vat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vatRate,
        netPrice,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      setGrossPrice(data.grossPrice.toFixed(2));
      setTaxAmount(data.taxAmount.toFixed(2));
    } else {
      alert('Invalid input. Please check your values.');
    }
  };

  const handleClear = () => {
    setVatRate('');
    setNetPrice('');
    setGrossPrice('');
    setTaxAmount('');
  };

  return (
    <FinancialLayout>
      <div className='flex -ml-12'>
        <div className="max-w-md mx-auto w-80 p-6 bg-white shadow-md rounded-lg text-black">
          <h2 className="text-xl font-bold mb-4 text-black border-b pb-2">
            Vat Calculator
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="p-4 border rounded bg-gray-50 space-y-3">
            <div className="flex items-center gap-2">
              <label className="w-24">VAT rate</label>
              <input
                type="number"
                className="border p-1 w-full"
                value={vatRate}
                onChange={(e) => setVatRate(e.target.value)}
              />
              <span>%</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="w-24">Net price</label>
              <input
                type="number"
                className="border p-1 w-full"
                value={netPrice}
                onChange={(e) => setNetPrice(e.target.value)}
              />
              <span>$</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="w-24">Gross price</label>
              <input
                type="text"
                className="border p-1 w-full bg-gray-100"
                value={grossPrice}
                readOnly
              />
              <span>$</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="w-24">Tax amount</label>
              <input
                type="text"
                className="border p-1 w-full bg-gray-100"
                value={taxAmount}
                readOnly
              />
              <span>$</span>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={handleCalculate}
                className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Calculate
              </button>
              <button
                onClick={handleClear}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Clear
              </button>
            </div>

            <div className="text-lg mb-4">
              <p>Gross price: <strong>${grossPrice || '—'}</strong></p>
              <p>Tax amount: <strong>${taxAmount || '—'}</strong></p>
            </div>
          </div>
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use VAT Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Enter the net price (before tax) of the product or service.</li>
                <li>Input the applicable VAT rate as a percentage (e.g., 8%).</li>
                <li>Click "Calculate" to get the tax amount and gross price.</li>
                <li>Gross price is the total amount including VAT.</li>
                <li>Use the "Clear" button to reset all fields.</li>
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
      </div>
    </FinancialLayout>
  );
};

export default VatCalculator;
