'use client';
import React, { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function FutureValueCalculator() {
  const [formData, setFormData] = useState({
    periods: '',
    startingAmount: '',
    interestRate: '',
    periodicDeposit: '',
    paymentTiming: 'end',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCalculate = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/future-value', {  // Ensure the URL matches Flask backend
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();
      setResult(data.futureValue);  // Set result to the response data
    } catch (error) {
      console.error('Error fetching data:', error);
      setResult(null);  // Reset result in case of an error
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <FinancialLayout>
      <div className='flex -ml-12'>
        <div className="max-w-md mx-auto text-black w-80 bg-white p-6 border border-gray-300 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">Future Value Calculator
            <button onClick={() => setIsModalOpen(true)} className="ml-2">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Number of Periods (N)</label>
              <input
                type="number"
                name="periods"
                value={formData.periods}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Starting Amount (PV)</label>
              <input
                type="text"
                name="startingAmount"
                value={formData.startingAmount}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
                placeholder="$"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Interest Rate (I/Y)</label>
              <div className="flex items-center">
                <input
                  type="number"
                  name="interestRate"
                  value={formData.interestRate}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                  placeholder="%"
                />
                <span className="ml-2">%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Periodic Deposit (PMT)</label>
              <div className="flex items-center">
                <input
                  type="text"
                  name="periodicDeposit"
                  value={formData.periodicDeposit}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                  placeholder="$ /period"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">PMT made at the</label>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentTiming"
                    value="beginning"
                    checked={formData.paymentTiming === 'beginning'}
                    onChange={handleChange}
                  />
                  <span className="ml-2">beginning</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentTiming"
                    value="end"
                    checked={formData.paymentTiming === 'end'}
                    onChange={handleChange}
                  />
                  <span className="ml-2">end</span>
                </label>
              </div>
              <p className="text-sm block mt-1">of each compound period</p>
            </div>

            <div className="flex items-center space-x-4 mt-4">
              <button onClick={handleCalculate} className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                Calculate
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded">
                Clear
              </button>
              <button
                onClick={handlePrint}
                className="text-blue-600 text-sm px-4 py-2 rounded">
                Print
              </button>
            </div>

            {result && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Result</h3>
                <p><strong>Future Value: </strong>${result}</p>
              </div>
            )}
          </div>

          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
                <Dialog.Title className="text-lg font-semibold mb-2">
                  How to Use the Simple Interest Calculator
                </Dialog.Title>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Enter the initial amount you invested (e.g., $1,000).</li>
                  <li>Enter the total amount you received back or the value of your investment at the end (e.g., $2,000).</li>
                  <li>Choose how to define the investment period: use specific start and end dates or enter the length in months or years.</li>
                  <li>Click "Calculate" to view your ROI, which shows how much profit or loss was made relative to your investment.</li>
                  <li>The result may include basic ROI and annualized ROI if time is specified.</li>
                  <li>Use "Clear" to reset the fields and enter new values.</li>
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
