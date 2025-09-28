'use client';
import { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import FinancialLayout from '@/components/FinancialLayout';

export default function InterestCalculator() {
  const [form, setForm] = useState({
    deposit: '',
    interestRate: '',
    compound: 'annually',
    years: '',
    months: '',
    taxRate: '',
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null); // <-- New state for output

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const clearForm = () => {
    setForm({
      deposit: '',
      interestRate: '',
      compound: 'annually',
      years: '',
      months: '',
      taxRate: '',
    });
    setResult(null); // Clear result too
  };

  const printPage = () => {
    window.print();
  };

  const handleCalculate = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/calculate-cd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data); // Set result to display on page
      } else {
        setResult({ error: data.error || 'Unknown error' });
      }
    } catch (err) {
      setResult({ error: 'Failed to calculate. Please check your input or server.' });
    }
  };

  return (
    <FinancialLayout>
      <div className='flex-1 -ml-12'>
        <div className="max-w-sm w-72 text-black shadow p-4 bg-white rounded">
          <div className="bg-white space-y-2">
            <h1 className='text-lg font-semibold'>
              CD Calculator
              <button onClick={() => setIsModalOpen(true)} className="ml-2">
                <Info className="w-5 h-5 text-red-500" />
              </button>
            </h1>

            <div>
              <label className="block text-sm font-medium">Initial deposit</label>
              <input
                name="deposit"
                type="text"
                value={form.deposit}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
                placeholder="$10,000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Interest rate</label>
              <div className="flex items-center gap-2">
                <input
                  name="interestRate"
                  type="number"
                  value={form.interestRate}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                  placeholder="5"
                />
                <span>%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Compound</label>
              <select
                name="compound"
                value={form.compound}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              >
                <option value="annually">annually (APY)</option>
                <option value="semiannually">semiannually</option>
                <option value="quarterly">quarterly</option>
                <option value="monthly">monthly</option>
                <option value="daily">daily</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Deposit length</label>
              <div className="flex gap-2">
                <input
                  name="years"
                  type="number"
                  value={form.years}
                  onChange={handleChange}
                  className="w-1/2 border px-2 py-1 rounded"
                  placeholder="3"
                />
                <span className="self-center">years</span>
                <input
                  name="months"
                  type="number"
                  value={form.months}
                  onChange={handleChange}
                  className="w-1/2 border px-2 py-1 rounded"
                  placeholder="0"
                />
                <span className="self-center">months</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">
                Marginal tax rate <span className="text-blue-600 cursor-pointer">?</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  name="taxRate"
                  type="number"
                  value={form.taxRate}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                  placeholder="0"
                />
                <span>%</span>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={handleCalculate}
                className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-1"
              >
                <span>Calculate</span>
              </button>
              <button onClick={clearForm} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
                Clear
              </button>
              <button
                onClick={printPage}
                className="px-3 py-2 rounded text-blue-500"
              >
                Print
              </button>
            </div>

            {/* Result Section */}
            {result && (
              <div className="mt-4 bg-gray-100 border p-3 rounded text-sm">
                {result.error ? (
                  <p className="text-red-600 font-medium">{result.error}</p>
                ) : (
                  <ul className="space-y-1">
                    <li><strong>Final Amount:</strong> ${result.finalAmount}</li>
                    <li><strong>Interest Earned:</strong> ${result.interestEarned}</li>
                    <li><strong>After-Tax Interest:</strong> ${result.afterTaxInterest}</li>
                    <li><strong>Final After-Tax Balance:</strong> ${result.afterTaxAmount}</li>
                  </ul>
                )}
              </div>
            )}
          </div>

          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
                <Dialog.Title className="text-lg font-semibold mb-2">
                  How to Use the CD Calculator
                </Dialog.Title>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Enter the initial deposit amount you plan to invest in the CD.</li>
                  <li>Input the interest rate offered by the bank (usually annual percentage yield - APY).</li>
                  <li>Choose the term length of the CD (in months or years).</li>
                  <li>Select the interest compounding frequency.</li>
                  <li>Click "Calculate" to determine the future value.</li>
                  <li>The result will show total interest earned and the final balance.</li>
                  <li>Use "Clear" to reset all input fields.</li>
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
