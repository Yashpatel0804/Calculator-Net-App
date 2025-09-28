'use client';

import { useState } from 'react';
import axios from 'axios';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function TaxForm() {
  const [inputs, setInputs] = useState({
    fileStatus: 'Single',
    youngDependents: 0,
    otherDependents: 0,
    taxYear: '2024',
    wages: 0,
    federalWithheld: 0,
    stateWithheld: 0,
    localWithheld: 0,
    businessIncome: false,
    interestIncome: 0,
    ordinaryDividends: 0,
    qualifiedDividends: 0,
    passiveIncome: 0,
    shortCapitalGain: 0,
    longCapitalGain: 0,
    otherIncome: 0,
    taxRate: 0,
    ira: 0,
    realEstate: 0,
    mortgage: 0,
    charity: 0,
    studentLoan: 0,
    dependentCare: 0,
    college1: 0,
    college2: 0,
    college3: 0,
    college4: 0,
    otherDeductibles: 0,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value === '' ? '' : Number(value),
    }));
  };

  const handleClear = () => {
    setInputs({
      fileStatus: 'Single',
      youngDependents: 0,
      otherDependents: 0,
      taxYear: '2024',
      wages: 0,
      federalWithheld: 0,
      stateWithheld: 0,
      localWithheld: 0,
      businessIncome: false,
      interestIncome: 0,
      ordinaryDividends: 0,
      qualifiedDividends: 0,
      passiveIncome: 0,
      shortCapitalGain: 0,
      longCapitalGain: 0,
      otherIncome: 0,
      taxRate: 0,
      ira: 0,
      realEstate: 0,
      mortgage: 0,
      charity: 0,
      studentLoan: 0,
      dependentCare: 0,
      college1: 0,
      college2: 0,
      college3: 0,
      college4: 0,
      otherDeductibles: 0,
    });
    setResult(null);
  };

  const handleCalculate = async () => {
    setLoading(true);
    setResult(null);
    try {
      const response = await axios.post('http://localhost:5000/calculate-tax', inputs);
      setResult(response.data);
    } catch (error) {
      alert('Failed to calculate tax. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="mx-auto max-w-xl w-80 p-6 mb-7 bg-white text-black">
          <h1 className="text-lg font-bold mb-6 border-b pb-2">
            Income Tax
            <button onClick={() => setIsModalOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h1>

          {/* File Status Section */}
          <div className="mb-6">
            <label className="block mb-2 font-semibold">File Status</label>
            <select
              name="fileStatus"
              value={inputs.fileStatus}
              onChange={handleChange}
              className="border rounded w-full p-2 mb-4"
            >
              <option>Single</option>
              <option>Married Filing Jointly</option>
              <option>Married Filing Separately</option>
              <option>Head of Household</option>
            </select>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label>No. of Young Dependents (Age 0–16)</label>
                <input
                  type="number"
                  name="youngDependents"
                  value={inputs.youngDependents}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  min={0}
                />
              </div>
              <div>
                <label>No. of Other Dependents (17+)</label>
                <input
                  type="number"
                  name="otherDependents"
                  value={inputs.otherDependents}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  min={0}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block mb-2">Tax Year</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="taxYear"
                    value="2024"
                    checked={inputs.taxYear === '2024'}
                    onChange={handleChange}
                  />
                  2024 (return filed in 2025)
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="taxYear"
                    value="2025"
                    checked={inputs.taxYear === '2025'}
                    onChange={handleChange}
                  />
                  2025 (return filed in 2026)
                </label>
              </div>
            </div>
          </div>

          {/* Income Section */}
          <h2 className="text-lg font-semibold mb-2 border-t pt-4">Income</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {[
              { name: 'wages', label: 'Wages, Tips, Other Compensation (W-2 box 1)' },
              { name: 'federalWithheld', label: 'Federal Income Tax Withheld (W-2 box 2)' },
              { name: 'stateWithheld', label: 'State Income Tax Withheld (W-2 box 17)' },
              { name: 'localWithheld', label: 'Local Income Tax Withheld (W-2 box 19)' },
            ].map((field) => (
              <div key={field.name}>
                <label>{field.label}</label>
                <input
                  type="number"
                  name={field.name}
                  value={inputs[field.name]}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  min={0}
                />
              </div>
            ))}

            <div className="col-span-2 mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="businessIncome"
                  checked={inputs.businessIncome}
                  onChange={handleChange}
                />
                Has Business or Self Employment Income?
              </label>
            </div>

            {[
              'interestIncome',
              'ordinaryDividends',
              'qualifiedDividends',
              'passiveIncome',
              'shortCapitalGain',
              'longCapitalGain',
              'otherIncome',
              'taxRate',
            ].map((name) => (
              <div key={name}>
                <label className="capitalize">{name.replace(/([A-Z])/g, ' $1')}</label>
                <input
                  type="number"
                  name={name}
                  value={inputs[name]}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  min={0}
                  step={name === 'taxRate' ? 0.01 : 1}
                  max={name === 'taxRate' ? 1 : undefined}
                />
              </div>
            ))}
          </div>

          {/* Deductions Section */}
          <h2 className="text-lg font-semibold mb-2 border-t pt-4">Deductions & Credits</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { name: 'ira', label: 'IRA Contributions' },
              { name: 'realEstate', label: 'Real Estate Tax' },
              { name: 'mortgage', label: 'Mortgage Interest' },
              { name: 'charity', label: 'Charitable Donations' },
              { name: 'studentLoan', label: 'Student Loan Interest (Max $2,500/Person)' },
              { name: 'dependentCare', label: 'Child & Dependent Care' },
              { name: 'college1', label: 'College Credit (1)' },
              { name: 'college2', label: 'College Credit (2)' },
              { name: 'college3', label: 'College Credit (3)' },
              { name: 'college4', label: 'College Credit (4)' },
              { name: 'otherDeductibles', label: 'Other Deductibles' },
            ].map((field) => (
              <div key={field.name}>
                <label>{field.label}</label>
                <input
                  type="number"
                  name={field.name}
                  value={inputs[field.name]}
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                  min={0}
                />
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex justify-between">
            <button
              onClick={handleClear}
              className="bg-gray-300 text-black py-2 px-4 rounded hover:bg-gray-400"
              type="button"
            >
              Clear
            </button>
            <button
              onClick={handleCalculate}
              disabled={loading}
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
              type="button"
            >
              {loading ? 'Calculating...' : 'Calculate'}
            </button>
          </div>

          {/* Result Section */}
          {result && (
            <div className="mt-6 p-4 bg-green-100 text-green-800 rounded">
              <h3 className="font-semibold mb-2">Calculation Results</h3>
              <pre className="whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>

      {/* Info Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-sm rounded bg-white p-4">
            <Dialog.Title className="mb-2 text-lg font-bold">Instructions</Dialog.Title>
            <Dialog.Description className="mb-4">
              This tax calculator is for estimation only. Please consult a tax professional for official filing.
            </Dialog.Description>
            <button
              onClick={() => setIsModalOpen(false)}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Close
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </FinancialLayout>
  );
}
