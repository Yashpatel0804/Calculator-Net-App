'use client';
import React, { useState } from "react";
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function CashFlowCalculators() {
  const [fixedFormData, setFixedFormData] = useState({
    initialInvestment: "100000",
    cashFlow: "30000",
    growthType: "Increase",
    growthRate: "5",
    years: "5",
    discountRate: "10",
  });

  const [irregularFormData, setIrregularFormData] = useState({
    initialInvestment: "100000",
    discountRate: "10",
    cashFlows: Array(8).fill("")
  });

  const [fixedResult, setFixedResult] = useState(null);
  const [irregularResult, setIrregularResult] = useState(null);

  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalCashOpen, setIsModalCashOpen] = useState(false);

  // Handlers for form inputs
  const handleFixedChange = (e) => {
    const { name, value } = e.target;
    setFixedFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleIrregularChange = (e, index = null) => {
    const { name, value } = e.target;
    if (name === "cashFlow" && index !== null) {
      const updatedCashFlows = [...irregularFormData.cashFlows];
      updatedCashFlows[index] = value;
      setIrregularFormData((prev) => ({ ...prev, cashFlows: updatedCashFlows }));
    } else {
      setIrregularFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFixedClear = () => {
    setFixedFormData({
      initialInvestment: "",
      cashFlow: "",
      growthType: "Increase",
      growthRate: "",
      years: "",
      discountRate: "",
    });
    setFixedResult(null);
  };

  const handleIrregularClear = () => {
    setIrregularFormData({
      initialInvestment: "",
      discountRate: "",
      cashFlows: Array(8).fill("")
    });
    setShowAll(false);
    setIrregularResult(null);
  };

  const ensureCashFlowsLength = (length) => {
    if (irregularFormData.cashFlows.length < length) {
      setIrregularFormData((prev) => ({
        ...prev,
        cashFlows: [...prev.cashFlows, ...Array(length - prev.cashFlows.length).fill("")]
      }));
    }
  };

  const toggleShowAll = () => {
    const newShowAll = !showAll;
    setShowAll(newShowAll);
    if (newShowAll) ensureCashFlowsLength(100);
  };

  const printPage = () => {
    window.print();
  };

  // Submit handlers with fetch API calls to Flask backend
  const handleFixedSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/fixed-cash-flow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fixedFormData),
      });
      const data = await response.json();
      setFixedResult(data);
    } catch (error) {
      alert("Error calculating fixed cash flow");
      console.error(error);
    }
  };

  const handleIrregularSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/irregular-cash-flow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(irregularFormData),
      });
      const data = await response.json();
      setIrregularResult(data);
    } catch (error) {
      alert("Error calculating irregular cash flow");
      console.error(error);
    }
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96 flex-col space-y-3 md:flex-row gap-4">
        {/* Fixed Cash Flow Calculator */}
        <div className="max-w-sm text-black mx-auto w-80 p-4 shadow-md rounded-lg bg-white">
          <h2 className="text-lg font-bold mb-4">Fixed Cash Flow
            <button onClick={() => setIsModalOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>
          <form className="space-y-4" onSubmit={handleFixedSubmit}>
            <div>
              <label className="block">Initial Investment</label>
              <input type="text" name="initialInvestment" value={fixedFormData.initialInvestment} onChange={handleFixedChange} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block">Cash Flow</label>
              <input type="text" name="cashFlow" value={fixedFormData.cashFlow} onChange={handleFixedChange} className="w-full border p-2 rounded" />
            </div>
            <div className="flex items-center space-x-2">
              <select name="growthType" value={fixedFormData.growthType} onChange={handleFixedChange} className="border p-2 rounded">
                <option value="Increase">Increase</option>
                <option value="Decrease">Decrease</option>
              </select>
              <input type="text" name="growthRate" value={fixedFormData.growthRate} onChange={handleFixedChange} className="w-20 border p-2 rounded" />
              <span>% /Year</span>
            </div>
            <div>
              <label className="block">Number of Years</label>
              <input type="text" name="years" value={fixedFormData.years} onChange={handleFixedChange} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block">Discount Rate</label>
              <input type="text" name="discountRate" value={fixedFormData.discountRate} onChange={handleFixedChange} className="w-full border p-2 rounded" />
            </div>
            <div className="">
              <input type="submit" value="Calculate" className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded cursor-pointer" />
              <input type="button" value="Clear" onClick={handleFixedClear} className="bg-red-500 ml-5 hover:bg-red-600 text-white py-2 px-4 rounded cursor-pointer" />
              <button type="button" onClick={printPage} className="px-3 py-2 rounded ml-3 text-blue-500">Print</button>
            </div>
          </form>

          {fixedResult && (
            <div className="mt-4 bg-gray-100 p-3 rounded text-black">
              <h3 className="font-semibold mb-2">Result:</h3>
              <p>Present Value of Cash Flows: <strong>${fixedResult.present_value.toFixed(2)}</strong></p>
              <p>Total Value (including initial investment): <strong>${fixedResult.total_value.toFixed(2)}</strong></p>
            </div>
          )}
        </div>

        {/* Fixed Cash Flow Modal */}
        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">
                How to Use the Fixed Cash Flow Calculator
              </Dialog.Title>
              <ul className="list-disc pl-5 mt-6 text-sm text-gray-700">
                <li>Enter the initial investment amount you plan to put into the project or asset.</li>
                <li>Input the expected annual cash flow from the investment.</li>
                <li>Select whether the cash flow will increase or decrease each year.</li>
                <li>Enter the annual rate of growth or decline in cash flow (as a percentage).</li>
                <li>Specify the number of years you plan to receive the cash flows.</li>
                <li>Enter the discount rate (required rate of return) to evaluate the investment’s present value.</li>
                <li>Click "Calculate" to estimate the value of future cash flows.</li>
                <li>The results will help assess whether the investment is worthwhile compared to your initial outlay.</li>
                <li>Use "Clear" to reset all input fields and start fresh.</li>
              </ul>
              <button onClick={() => setIsModalOpen(false)} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>

        {/* Irregular Cash Flow Calculator */}
        <div className="max-w-sm mx-auto text-black p-4 shadow-md rounded-lg w-80 bg-white">
          <h2 className="text-base font-bold mb-4">Irregular Cash Flow Each Year
            <button onClick={() => setIsModalCashOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>
          <form className="space-y-4" onSubmit={handleIrregularSubmit}>
            <div>
              <label className="block">Initial Investment</label>
              <input type="text" name="initialInvestment" value={irregularFormData.initialInvestment} onChange={handleIrregularChange} className="w-full border p-1 rounded" />
            </div>
            <div>
              <label className="block">Discount Rate</label>
              <div className="flex items-center space-x-2">
                <input type="text" name="discountRate" value={irregularFormData.discountRate} onChange={handleIrregularChange} className="w-full border p-1 rounded" />
                <span>%</span>
              </div>
            </div>
            <div>
              <label className="block font-semibold">Cash Flow</label>
              {irregularFormData.cashFlows.slice(0, showAll ? 100 : irregularFormData.cashFlows.length).map((value, index) => (
                <div key={index} className="mb-2">
                  <label>Year {index + 1}.</label>
                  <input type="text" name="cashFlow" value={value} onChange={(e) => handleIrregularChange(e, index)} className="w-full border p-1 rounded" />
                </div>
              ))}
              <button type="button" onClick={toggleShowAll} className="text-blue-600 underline text-sm mt-2">
                {showAll ? "Hide Fields Below" : "Show More Input Fields"}
              </button>
            </div>
            <div className="flex ">
              <input type="submit" value="Calculate" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded cursor-pointer" />
              <input type="button" value="Clear" onClick={handleIrregularClear} className="bg-red-500 ml-3 hover:bg-red-600 text-white py-2 px-4 rounded cursor-pointer" />
              <button type="button" onClick={printPage} className="px-3 py-2 rounded ml-3 text-blue-500">Print</button>
            </div>
          </form>

          {irregularResult && (
            <div className="mt-4 bg-gray-100 p-3 rounded text-black">
              <h3 className="font-semibold mb-2">Result:</h3>
              <p>Present Value of Cash Flows: <strong>${irregularResult.present_value.toFixed(2)}</strong></p>
              <p>Total Value (including initial investment): <strong>${irregularResult.total_value.toFixed(2)}</strong></p>
            </div>
          )}
        </div>

        {/* Irregular Cash Flow Modal */}
        <Dialog open={isModalCashOpen} onClose={() => setIsModalCashOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">
                How to Use the Irregular Cash Flow Calculator
              </Dialog.Title>
              <ul className="list-disc pl-5 mt-6 text-sm text-gray-700">
                <li>Enter the initial investment amount.</li>
                <li>Input the discount rate (required rate of return).</li>
                <li>Fill in the cash flows for each year individually (cash flow amounts can vary by year).</li>
                <li>Click "Calculate" to get the present value and total value of the irregular cash flows.</li>
                <li>You can add more fields by clicking "Show More Input Fields" (up to 100 years).</li>
                <li>Use "Clear" to reset all fields.</li>
              </ul>
              <button onClick={() => setIsModalCashOpen(false)} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </FinancialLayout>
  );
}
