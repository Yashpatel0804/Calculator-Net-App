'use client';
import FinancialLayout from "@/components/FinancialLayout";
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import React, { useState } from 'react';

export default function InvestmentCalculator() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialInvestment, setInitialInvestment] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [annualInterestRate, setAnnualInterestRate] = useState("");
  const [years, setYears] = useState("");
  const [futureValue, setFutureValue] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  const handleCalculate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/investment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          initialInvestment: parseFloat(initialInvestment),
          monthlyContribution: parseFloat(monthlyContribution),
          annualInterestRate: parseFloat(annualInterestRate),
          years: parseInt(years),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setFutureValue(data.futureValue);
      } else {
        console.error("Error:", response.statusText);
        alert("Error calculating investment value.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error: Failed to fetch data from the server.");
    }
  };

  const handleClear = () => {
    setInitialInvestment("");
    setMonthlyContribution("");
    setAnnualInterestRate("");
    setYears("");
    setFutureValue(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-12">
        <div className="max-w-xl w-72 text-black mx-auto p-4 bg-white rounded space-y-3">
          <h1 className="text-base font-bold flex">
            Investment Calculator
            <button onClick={() => setIsModalOpen(true)} className="ml-2">
              <Info className="w-5 h-5 text-red-500 hover:text-red-400" />
            </button>
          </h1>

          <form className="space-y-2" onSubmit={handleCalculate}>
            <div>
              <label className="block text-sm font-medium">Initial Investment ($)</label>
              <input
                type="number"
                name="initial"
                className="w-full p-2 border rounded-md"
                placeholder="10000"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Monthly Contribution ($)</label>
              <input
                type="number"
                name="monthly"
                className="w-full p-2 border rounded-md"
                placeholder="200"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Annual Interest Rate (%)</label>
              <input
                type="number"
                name="rate"
                className="w-full p-2 border rounded-md"
                placeholder="5"
                value={annualInterestRate}
                onChange={(e) => setAnnualInterestRate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Years</label>
              <input
                type="number"
                name="years"
                className="w-full p-2 border rounded-md"
                placeholder="20"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="px-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Calculate
              </button>
              <button
                type="button"
                className="px-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={handleClear}
              >
                Clear
              </button>
              <button
                onClick={handlePrint}
                className="text-blue-500 rounded-md px-2 py-1 text-sm"
              >
                Print
              </button>
            </div>
          </form>

          {futureValue !== null && (
            <div className="mt-6 bg-gray-100 p-4 rounded-lg text-center">
              <p className="text-lg font-semibold">
                Future Value: ${futureValue}
              </p>
            </div>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
            <Dialog className="text-lg font-semibold mb-2">
              How to Use the Investment Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Enter the initial investment amount.</li>
              <li>Add your expected monthly contribution.</li>
              <li>Specify the annual interest rate.</li>
              <li>Set the investment duration in years.</li>
              <li>Click "Calculate" to see the projection.</li>
              <li>Use "Print" to save or share the results.</li>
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

      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 ml-4 mb-10 mx-auto max-w-xl">
        <h1 className="font-bold text-base">How to Calculate the Interest?</h1>
      </div>
    </FinancialLayout>
  );
}
