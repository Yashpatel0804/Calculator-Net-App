"use client";

import { useState } from "react";
import FinancialLayout from '@/components/FinancialLayout';
import { Dialog } from "@headlessui/react";
import { Info } from "lucide-react";

export default function SavingsCalculator() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [form, setForm] = useState({
    initialDeposit: "20000",
    annualContribution: "5000",
    annualIncrease: "3",
    monthlyContribution: "0",
    monthlyIncrease: "0",
    interestRate: "3",
    compound: "annually",
    years: "10",
    taxRate: "0",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCalculate = async () => {
    const response = await fetch("http://localhost:5000/api/savings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="max-w-md text-black w-80 mx-auto p-4 rounded shadow bg-white">
          <h1 className="text-base font-bold mb-2">
            Savings Calculator
            <button onClick={() => setIsModalOpen(true)}>
              <Info className="w-5 h-5 text-red-500 ml-2 hover:text-red-600" />
            </button>
          </h1>
          <p className="text-sm mb-4 text-gray-600">
            The savings calculator can be used to estimate the...
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium">Initial deposit</label>
              <input
                type="text"
                name="initialDeposit"
                value={form.initialDeposit}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Annual contribution</label>
              <input
                type="text"
                name="annualContribution"
                value={form.annualContribution}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              />
              <div className="flex items-center gap-2 mt-1">
                <label className="text-sm">increase</label>
                <input
                  type="text"
                  name="annualIncrease"
                  value={form.annualIncrease}
                  onChange={handleChange}
                  className="w-20 border px-2 py-1 rounded"
                />
                <span className="text-sm text-gray-500">% /year</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Monthly contribution</label>
              <input
                type="text"
                name="monthlyContribution"
                value={form.monthlyContribution}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              />
              <div className="flex items-center gap-2 mt-1">
                <label className="text-sm">increase</label>
                <input
                  type="text"
                  name="monthlyIncrease"
                  value={form.monthlyIncrease}
                  onChange={handleChange}
                  className="w-20 border px-2 py-1 rounded"
                />
                <span className="text-sm text-gray-500">% /year</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Interest rate</label>
              <input
                type="text"
                name="interestRate"
                value={form.interestRate}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Compound</label>
              <select
                name="compound"
                value={form.compound}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              >
                <option value="annually">annually</option>
                <option value="semiannually">semiannually</option>
                <option value="quarterly">quarterly</option>
                <option value="monthly">monthly</option>
                <option value="daily">daily</option>
                <option value="biweekly">biweekly</option>
                <option value="weekly">weekly</option>
                <option value="continuously">continuously</option>
                <option value="semimonthly">semimonthly</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Years to save</label>
              <input
                type="text"
                name="years"
                value={form.years}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Tax rate</label>
              <input
                type="text"
                name="taxRate"
                value={form.taxRate}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              />
            </div>

            <div className="flex gap-2 mt-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={handleCalculate}>
                Calculate
              </button>
              <button
                className="bg-red-500 px-4 py-2 text-white rounded hover:bg-red-600"
                onClick={() =>
                  setForm({
                    initialDeposit: "",
                    annualContribution: "",
                    annualIncrease: "",
                    monthlyContribution: "",
                    monthlyIncrease: "",
                    interestRate: "",
                    compound: "annually",
                    years: "",
                    taxRate: "",
                  })
                }
              >
                Clear
              </button>
              <button
                className="text-blue-500 px-4 py-2 rounded"
                onClick={() => window.print()}
              >
                Print
              </button>
            </div>

            {result && (
              <div className="mt-6 bg-green-100 text-black p-4 rounded">
                <h2 className="font-bold text-lg mb-2">Results</h2>
                <p>Total Savings After Tax: ₹{result.totalSavings.toLocaleString()}</p>
                <p>Final Before Tax: ₹{result.finalBeforeTax.toLocaleString()}</p>
                <p>Estimated Tax Paid: ₹{result.taxPaid.toLocaleString()}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use the Savings Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Enter your initial deposit amount to start your savings plan.</li>
              <li>Specify how much you plan to contribute annually and/or monthly.</li>
              <li>Use the increase fields to indicate if your contributions will grow over time.</li>
              <li>Input your expected annual interest rate and choose how often it compounds.</li>
              <li>Set the number of years you plan to save.</li>
              <li>If applicable, enter a tax rate to factor in post-tax savings.</li>
              <li>Click "Calculate" to see your total savings over time.</li>
              <li>Use "Clear" to reset all inputs and start fresh.</li>
              <li>Click "Print" to save or share your savings plan results.</li>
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
