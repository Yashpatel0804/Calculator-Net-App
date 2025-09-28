'use client';
import React, { useState } from "react";
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

const CollegeCostCalculator = () => {
  const [inputs, setInputs] = useState({
    costToday: "",
    increaseRate: "",
    duration: "",
    savingsPercent: "",
    savingsBalance: "",
    returnRate: "",
    taxRate: "",
    collegeStart: ""
  });
  const [result, setResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch('http://localhost:5000/api/calculate-college-cost', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inputs),
      });
      if (!response.ok) throw new Error('Failed to fetch calculation');
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Error occurred');
    }
    setLoading(false);
  };

  const handleClear = () => {
    setInputs({
      costToday: "",
      increaseRate: "",
      duration: "",
      savingsPercent: "",
      savingsBalance: "",
      returnRate: "",
      taxRate: "",
      collegeStart: ""
    });
    setResult(null);
    setError(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96">
        <div className="p-6 max-w-xl mx-auto bg-white shadow-lg rounded-xl text-black w-80">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">College Cost Estimator</h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-red-500 hover:text-red-700 mr-12"
              aria-label="Open info modal"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">Today's annual college cost</label>
                <input
                  name="costToday"
                  type="number"
                  value={inputs.costToday}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">College cost increase rate</label>
                <div className="flex items-center gap-2">
                  <input
                    name="increaseRate"
                    type="number"
                    step="0.01"
                    value={inputs.increaseRate}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">College attendance duration</label>
                <div className="flex items-center gap-2">
                  <input
                    name="duration"
                    type="number"
                    value={inputs.duration}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                  <span className="text-sm text-gray-600">years</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Percent of costs from savings</label>
                <div className="flex items-center gap-2">
                  <input
                    name="savingsPercent"
                    type="number"
                    step="0.01"
                    value={inputs.savingsPercent}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Current savings balance</label>
                <input
                  name="savingsBalance"
                  type="number"
                  value={inputs.savingsBalance}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Investment return rate</label>
                <div className="flex items-center gap-2">
                  <input
                    name="returnRate"
                    type="number"
                    step="0.01"
                    value={inputs.returnRate}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Tax rate on returns</label>
                <div className="flex items-center gap-2">
                  <input
                    name="taxRate"
                    type="number"
                    step="0.01"
                    value={inputs.taxRate}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">College will start in</label>
                <div className="flex items-center gap-2">
                  <input
                    name="collegeStart"
                    type="number"
                    value={inputs.collegeStart}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                  <span className="text-sm text-gray-600">years</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md"
              >
                {loading ? 'Calculating...' : 'Calculate'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-md"
              >
                Clear
              </button>
            </div>
          </form>

          {error && <p className="mt-4 text-red-600">{error}</p>}

          {result && (
            <div className="mt-6 p-4 bg-gray-100 rounded text-black">
              <h3 className="text-lg font-semibold mb-2">Estimated Costs</h3>
              <p><strong>Future annual college cost at start:</strong> ${result.futureAnnualCost}</p>
              <p><strong>Total cost for duration:</strong> ${result.totalCollegeCost}</p>
              <p><strong>Total savings needed:</strong> ${result.totalSavingsNeeded}</p>
              <p><strong>Projected savings balance at college start:</strong> ${result.projectedSavingsBalance}</p>
              <p><strong>Additional amount needed:</strong> ${result.additionalAmountNeeded}</p>
            </div>
          )}

          {/* Modal */}
          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
                <Dialog.Title className="text-lg font-semibold mb-2">How to Use College Cost Calculator</Dialog.Title>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Enter the expected annual college cost today.</li>
                  <li>Adjust the inflation, savings rate, and tax rate as needed.</li>
                  <li>Provide how many years until college starts and how long it lasts.</li>
                  <li>Click "Calculate" to estimate total costs and savings needs.</li>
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
      </div>
    </FinancialLayout>
  );
};

export default CollegeCostCalculator;
