'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import FinancialLayout from '@/components/FinancialLayout';

export default function InterestCalculator() {
  const [activeTab, setActiveTab] = useState('Balance');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null);

  const [inputs, setInputs] = useState({
    principal: '',
    rate: '',
    rateType: 'per year',
    term: '',
    termType: 'years',
    endBalance: ''
  });

  const handleChange = (name, value) => {
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCalculate = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/simple-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...inputs, calculate: activeTab })
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      alert('Calculation error: ' + error.message);
    }
  };

  const tabs = ['Balance', 'Principal', 'Term', 'Rate'];

  return (
    <FinancialLayout>
      <div className='flex-1 -ml-12'>
        <div className="max-w-sm w-80 text-black shadow p-4 bg-white rounded">
          <h2 className="text-lg ml-1 font-semibold flex items-center">
            Simple Interest Calculator
            <button onClick={() => setIsModalOpen(true)} className="ml-2">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>

          <div className="flex space-x-2 mb-4 -ml-4 mt-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`px-3 py-1 font-semibold border-b-2 ${activeTab === tab ? 'border-blue-500 text-black' : 'border-transparent text-gray-500'}`}
                onClick={() => {
                  setActiveTab(tab);
                  setResult(null);
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <form className="space-y-3">
            {(activeTab === 'Balance' || activeTab === 'Rate' || activeTab === 'Term') && (
              <div>
                <label className="block mb-1 font-medium">Principal</label>
                <input
                  type="number"
                  value={inputs.principal}
                  onChange={(e) => handleChange('principal', e.target.value)}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
            )}

            {(activeTab !== 'Principal') && (
              <div>
                <label className="block mb-1 font-medium">Interest rate</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={inputs.rate}
                    onChange={(e) => handleChange('rate', e.target.value)}
                    className="w-1/2 border px-2 py-1 rounded"
                  />
                  <select
                    value={inputs.rateType}
                    onChange={(e) => handleChange('rateType', e.target.value)}
                    className="w-1/2 border px-2 py-1 rounded"
                  >
                    <option>per year</option>
                    <option>per month</option>
                  </select>
                </div>
              </div>
            )}

            {(activeTab !== 'Term') && (
              <div>
                <label className="block mb-1 font-medium">Term</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={inputs.term}
                    onChange={(e) => handleChange('term', e.target.value)}
                    className="w-1/2 border px-2 py-1 rounded"
                  />
                  <select
                    value={inputs.termType}
                    onChange={(e) => handleChange('termType', e.target.value)}
                    className="w-1/2 border px-2 py-1 rounded"
                  >
                    <option>years</option>
                    <option>months</option>
                  </select>
                </div>
              </div>
            )}

            {(activeTab === 'Principal' || activeTab === 'Term' || activeTab === 'Rate') && (
              <div>
                <label className="block mb-1 font-medium">End balance</label>
                <input
                  type="number"
                  value={inputs.endBalance}
                  onChange={(e) => handleChange('endBalance', e.target.value)}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
            )}

            <div className="flex space-x-2 pt-3">
              <button
                type="button"
                onClick={handleCalculate}
                className="bg-green-600 text-white font-bold py-1 px-4 rounded"
              >
                Calculate
              </button>
              <button
                type="reset"
                onClick={() => {
                  setInputs({
                    principal: '',
                    rate: '',
                    rateType: 'per year',
                    term: '',
                    termType: 'years',
                    endBalance: ''
                  });
                  setResult(null);
                }}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-4 rounded"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="text-blue-600 text-sm px-4 py-2 rounded"
              >
                Print
              </button>
            </div>

            {result && (
              <div className="mt-3 text-sm font-semibold">
                Result: {result}
              </div>
            )}
          </form>

          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
                <Dialog.Title className="text-lg font-semibold mb-2">
                  How to Use the Simple Interest Calculator
                </Dialog.Title>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Select a tab to calculate the missing value.</li>
                  <li>Fill in the known values.</li>
                  <li>Click "Calculate" to find the result.</li>
                  <li>The "End balance" is Principal + Interest.</li>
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
      </div>
    </FinancialLayout>
  );
}
