'use client';
import React, { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function MarriageTaxCalculator() {
  const [spouse1, setSpouse1] = useState({
    salary: '',
    interest: '',
    rentalIncome: '',
    capitalGains: '',
    filingStatus: 'Single',
    standardDeduction: 'yes',
    itemizedDeductions: '',
    selfEmployed: 'no',
  });

  const [spouse2, setSpouse2] = useState({
    salary: '',
    interest: '',
    rentalIncome: '',
    capitalGains: '',
    filingStatus: 'Single',
    standardDeduction: 'yes',
    itemizedDeductions: '',
    selfEmployed: 'no',
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const incomeFields = [
    { name: 'salary', label: 'Salary' },
    { name: 'interest', label: 'Interest Income' },
    { name: 'rentalIncome', label: 'Rental Income' },
    { name: 'capitalGains', label: 'Capital Gains' },
  ];

  const handleChange = (e, setter) => {
    const { name, value } = e.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  const renderDollarInput = (spouse, setter, name) => (
    <input
      type="text"
      name={name}
      value={spouse[name]}
      onChange={(e) => handleChange(e, setter)}
      className="border p-1 rounded text-sm"
      placeholder="$0"
    />
  );

  const handleCalculate = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/marriage-tax', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ spouse1, spouse2 }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch calculation result');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSpouse1({
      salary: '',
      interest: '',
      rentalIncome: '',
      capitalGains: '',
      filingStatus: 'Single',
      standardDeduction: 'yes',
      itemizedDeductions: '',
      selfEmployed: 'no',
    });
    setSpouse2({
      salary: '',
      interest: '',
      rentalIncome: '',
      capitalGains: '',
      filingStatus: 'Single',
      standardDeduction: 'yes',
      itemizedDeductions: '',
      selfEmployed: 'no',
    });
    setResult(null);
    setError(null);
  };

  const printPage = () => {
    window.print();
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="max-w-xl mx-auto w-80 p-6 bg-white shadow-md rounded-md text-black">
          <h2 className="text-xl font-bold mb-6">
            Marriage Tax Calculator
            <button onClick={() => setIsModalOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>

          <div className="grid grid-cols-3 gap-4 items-start text-sm">
            <div className="font-semibold">Income / Info</div>
            <div className="font-semibold text-blue-700">Spouse 1</div>
            <div className="font-semibold text-green-700">Spouse 2</div>

            {incomeFields.map((field) => (
              <React.Fragment key={field.name}>
                <label>{field.label}</label>
                {renderDollarInput(spouse1, setSpouse1, field.name)}
                {renderDollarInput(spouse2, setSpouse2, field.name)}
              </React.Fragment>
            ))}

            <label>Filing Status</label>
            <select
              name="filingStatus"
              value={spouse1.filingStatus}
              onChange={(e) => handleChange(e, setSpouse1)}
              className="border p-1 rounded bg-blue-50"
            >
              <option value="Single">Single</option>
              <option value="Head of Household">Head of Household</option>
            </select>
            <select
              name="filingStatus"
              value={spouse2.filingStatus}
              onChange={(e) => handleChange(e, setSpouse2)}
              className="border p-1 rounded bg-green-50"
            >
              <option value="Single">Single</option>
              <option value="Head of Household">Head of Household</option>
            </select>

            <div className="col-span-3 grid grid-cols-3 items-center gap-4">
              <label className="col-span-1 font-medium">Use Standard Deduction?</label>

              <div className="bg-blue-100 p-3 rounded space-y-2">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name="standardDeduction1"
                      value="yes"
                      checked={spouse1.standardDeduction === 'yes'}
                      onChange={(e) =>
                        setSpouse1((prev) => ({ ...prev, standardDeduction: e.target.value }))
                      }
                    />
                    <span>Yes</span>
                  </label>
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name="standardDeduction1"
                      value="no"
                      checked={spouse1.standardDeduction === 'no'}
                      onChange={(e) =>
                        setSpouse1((prev) => ({ ...prev, standardDeduction: e.target.value }))
                      }
                    />
                    <span>No</span>
                  </label>
                </div>

                {spouse1.standardDeduction === 'no' && (
                  <div className="mt-2">
                    <label className="block text-sm mb-1">Total Deductions:</label>
                    <input
                      type="text"
                      name="itemizedDeductions"
                      value={spouse1.itemizedDeductions || ''}
                      onChange={(e) =>
                        setSpouse1((prev) => ({ ...prev, itemizedDeductions: e.target.value }))
                      }
                      className="border px-2 py-1 w-full rounded text-sm"
                      placeholder="$0"
                    />
                  </div>
                )}
              </div>

              <div className="bg-green-100 p-3 rounded space-y-2">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name="standardDeduction2"
                      value="yes"
                      checked={spouse2.standardDeduction === 'yes'}
                      onChange={(e) =>
                        setSpouse2((prev) => ({ ...prev, standardDeduction: e.target.value }))
                      }
                    />
                    <span>Yes</span>
                  </label>
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name="standardDeduction2"
                      value="no"
                      checked={spouse2.standardDeduction === 'no'}
                      onChange={(e) =>
                        setSpouse2((prev) => ({ ...prev, standardDeduction: e.target.value }))
                      }
                    />
                    <span>No</span>
                  </label>
                </div>

                {spouse2.standardDeduction === 'no' && (
                  <div className="mt-2">
                    <label className="block text-sm mb-1">Total Deductions:</label>
                    <input
                      type="text"
                      name="itemizedDeductions"
                      value={spouse2.itemizedDeductions || ''}
                      onChange={(e) =>
                        setSpouse2((prev) => ({ ...prev, itemizedDeductions: e.target.value }))
                      }
                      className="border px-2 py-1 w-full rounded text-sm"
                      placeholder="$0"
                    />
                  </div>
                )}
              </div>
            </div>

            <label>Self-Employed?</label>
            <div className="flex gap-4 bg-blue-50 p-2 rounded">
              <label>
                <input
                  type="radio"
                  name="selfEmployed1"
                  value="yes"
                  checked={spouse1.selfEmployed === 'yes'}
                  onChange={(e) =>
                    setSpouse1((prev) => ({ ...prev, selfEmployed: e.target.value }))
                  }
                />{' '}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="selfEmployed1"
                  value="no"
                  checked={spouse1.selfEmployed === 'no'}
                  onChange={(e) =>
                    setSpouse1((prev) => ({ ...prev, selfEmployed: e.target.value }))
                  }
                />{' '}
                No
              </label>
            </div>
            <div className="flex gap-4 bg-green-50 p-2 rounded">
              <label>
                <input
                  type="radio"
                  name="selfEmployed2"
                  value="yes"
                  checked={spouse2.selfEmployed === 'yes'}
                  onChange={(e) =>
                    setSpouse2((prev) => ({ ...prev, selfEmployed: e.target.value }))
                  }
                />{' '}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="selfEmployed2"
                  value="no"
                  checked={spouse2.selfEmployed === 'no'}
                  onChange={(e) =>
                    setSpouse2((prev) => ({ ...prev, selfEmployed: e.target.value }))
                  }
                />{' '}
                No
              </label>
            </div>

            {/* Buttons */}
            <div />
            <div className="flex gap-2 -ml-26">
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleCalculate}
                disabled={loading}
              >
                {loading ? 'Calculating...' : 'Calculate'}
              </button>
              <button
                type="button"
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                onClick={handleClear}
                disabled={loading}
              >
                Clear
              </button>
              <button
                onClick={printPage}
                className="px-3 py-2 rounded ml-3 text-blue-500"
                disabled={loading}
              >
                Print
              </button>
            </div>

            {/* Result display */}
            {error && (
              <div className="col-span-3 mt-4 text-red-600 font-semibold">
                Error: {error}
              </div>
            )}

            {result && (
              <div className="col-span-3 mt-4 p-4 border rounded bg-gray-50 text-black">
                <h3 className="font-bold mb-2">Calculation Result</h3>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="font-medium">Spouse 1 Income:</span> ${result["Spouse1 Income"]}
                  </div>
                  <div>
                    <span className="font-medium">Spouse 2 Income:</span> ${result["Spouse2 Income"]}
                  </div>
                  <div>
                    <span className="font-medium">Combined Income:</span> ${result["Combined Income"]}
                  </div>
                  <div className="text-green-600">{result.Note}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Help Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center">
          <Dialog.Panel className="bg-white text-black rounded-lg p-4 max-w-md w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use Marriage Tax Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 mt-6 text-sm text-gray-700">
              <li>Enter all income sources for both spouses.</li>
              <li>Select filing status.</li>
              <li>Choose standard or itemized deduction.</li>
              <li>Indicate self-employment status.</li>
              <li>Click “Calculate” to estimate total tax and savings.</li>
            </ul>
            <button
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </FinancialLayout>
  );
}
