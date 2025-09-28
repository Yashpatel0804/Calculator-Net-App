'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function ROICalculator() {
  const [form, setForm] = useState({
    invested: '',
    returned: '',
    fromDate: '',
    toDate: '',
    useDates: true,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roiResult, setRoiResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handlePrint = () => {
    window.print();
  };

  const clearForm = () => {
    setForm({
      invested: '',
      returned: '',
      fromDate: '',
      toDate: '',
      useDates: true,
    });
    setRoiResult(null);
  };

  const handleCalculate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/roi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          invested: form.invested,
          returned: form.returned,
          fromDate: form.fromDate,
          toDate: form.toDate,
          useDates: form.useDates,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setRoiResult(data);
      } else {
        console.error("Error:", response.statusText);
        alert("Error calculating ROI.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error: Failed to fetch data from the server.");
    }
  };

  return (
    <FinancialLayout>
      <div className='flex-1 -ml-96'>
        <div className="max-w-sm mx-auto p-4 w-80 text-black bg-white shadow  rounded space-y-4">
          <h1 className="text-lg font-semibold ">
            Return on Investment (ROI)
            <button onClick={() => setIsModalOpen(true)} className="ml-2">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h1>

          <div>
            <label className="block text-sm font-medium">Amount Invested</label>
            <input
              type="text"
              name="invested"
              value={form.invested}
              onChange={handleChange}
              className="w-full border rounded px-2 py-1"
              placeholder="$1,000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Amount Returned</label>
            <input
              type="text"
              name="returned"
              value={form.returned}
              onChange={handleChange}
              className="w-full border rounded px-2 py-1"
              placeholder="$2,000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Investment Time:</label>
            <div className="flex items-center gap-4 mb-2">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="useDates"
                  checked={form.useDates}
                  onChange={() => setForm({ ...form, useDates: true })}
                />
                Use Dates
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="useDates"
                  checked={!form.useDates}
                  onChange={() => setForm({ ...form, useDates: false })}
                />
                Use Length
              </label>
            </div>

            {form.useDates && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <label className="w-12 text-sm">From</label>
                  <input
                    type="date"
                    name="fromDate"
                    value={form.fromDate}
                    onChange={handleChange}
                    className="w-full border px-2 py-1 rounded"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="w-12 text-sm">To</label>
                  <input
                    type="date"
                    name="toDate"
                    value={form.toDate}
                    onChange={handleChange}
                    className="w-full border px-2 py-1 rounded"
                  />
                </div>
              </div>
            )}

            {!form.useDates && (
              <div className="text-sm text-gray-500">Length input section (not implemented)</div>
            )}
          </div>

          <div className="flex gap-2 mt-4">
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-1"
              onClick={handleCalculate}
            >
              Calculate
            </button>
            <button
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded flex items-center gap-1"
              onClick={clearForm}
            >
              Clear
            </button>
            <button
              onClick={handlePrint}
              className="text-blue-600 text-sm px-4 py-2 rounded"
            >
              Print
            </button>
          </div>

          {roiResult && (
            <div className="mt-6 bg-gray-100 p-4 rounded-lg text-center">
              <p className="text-lg font-semibold">ROI: {roiResult.roi}%</p>
              {roiResult.annualizedROI && (
                <p className="text-lg font-semibold">Annualized ROI: {roiResult.annualizedROI}%</p>
              )}
            </div>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use the Return on Investment (ROI) Calculator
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
    </FinancialLayout>
  );
}
