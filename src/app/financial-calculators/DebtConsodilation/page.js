'use client';
import React, { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function DebtConsolidationCalculator() {
  const [showAllFields, setShowAllFields] = useState(false);
  const defaultDebts = Array.from({ length: 20 }, () => ({
    name: '',
    balance: '',
    payment: '',
    rate: ''
  }));
  const [debts, setDebts] = useState(defaultDebts);
  const [loan, setLoan] = useState({
    amount: '',
    rate: '',
    termYears: '',
    termMonths: '',
    fee: ''
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [results, setResults] = useState(null);

  const handleDebtChange = (index, field, value) => {
    const updated = [...debts];
    updated[index][field] = value;
    setDebts(updated);
  };

  const handleLoanChange = (field, value) => {
    setLoan({ ...loan, [field]: value });
  };

  const clearAll = () => {
    setDebts(defaultDebts);
    setLoan({ amount: '', rate: '', termYears: '', termMonths: '', fee: '' });
    setResults(null);
  };

  const handleCalculate = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/debt-consolidation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ debts, loan }),
      });

      const data = await response.json();
      if (response.ok) {
        setResults(data);
      } else {
        alert("Calculation error: " + data.error);
      }
    } catch (error) {
      alert("Network error: " + error.message);
    }
  };

  const visibleDebts = showAllFields ? debts : debts.slice(0, 6);

  return (
    <FinancialLayout>
      <div className='flex -ml-12'>
        <div className="p-6 max-w-xl w-80 bg-white mx-auto text-sm text-black space-y-4">
          <h2 className="text-lg font-bold border-b pb-2">
            Debt Consolidation Calculator
            <button onClick={() => setIsModalOpen(true)} className="ml-2 text-red-500 hover:text-red-700">
              <Info className="w-5 h-5" />
            </button>
          </h2>

          <div className="grid grid-cols-4 gap-2 font-medium text-gray-700">
            <span>Debt name</span>
            <span>Remaining balance</span>
            <span>Monthly or min. payment</span>
            <span>Interest rate (%)</span>
          </div>

          {visibleDebts.map((debt, i) => (
            <div key={i} className="grid grid-cols-4 gap-2 items-center">
              <input
                className="p-2 border rounded"
                placeholder={`Debt ${i + 1}`}
                value={debt.name}
                onChange={(e) => handleDebtChange(i, 'name', e.target.value)}
              />
              <input
                type="number"
                className="p-2 border rounded"
                placeholder="$"
                value={debt.balance}
                onChange={(e) => handleDebtChange(i, 'balance', e.target.value)}
              />
              <input
                type="number"
                className="p-2 border rounded"
                placeholder="$"
                value={debt.payment}
                onChange={(e) => handleDebtChange(i, 'payment', e.target.value)}
              />
              <input
                type="number"
                className="p-2 border rounded"
                placeholder="%"
                value={debt.rate}
                onChange={(e) => handleDebtChange(i, 'rate', e.target.value)}
              />
            </div>
          ))}

          {!showAllFields && (
            <div>
              <a
                className="text-blue-600 underline cursor-pointer"
                onClick={() => setShowAllFields(true)}
              >
                Show more input fields
              </a>
            </div>
          )}

          <h3 className="text-md font-semibold mt-6">Consolidation loan</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <input
              className="p-2 border rounded"
              type="number"
              placeholder="Loan amount $"
              value={loan.amount}
              onChange={(e) => handleLoanChange('amount', e.target.value)}
            />
            <input
              className="p-2 border rounded"
              type="number"
              placeholder="Interest rate %"
              value={loan.rate}
              onChange={(e) => handleLoanChange('rate', e.target.value)}
            />
            <input
              className="p-2 border rounded"
              type="number"
              placeholder="Loan term (years)"
              value={loan.termYears}
              onChange={(e) => handleLoanChange('termYears', e.target.value)}
            />
            <input
              className="p-2 border rounded"
              type="number"
              placeholder="Term (months)"
              value={loan.termMonths}
              onChange={(e) => handleLoanChange('termMonths', e.target.value)}
            />
            <input
              className="p-2 border rounded"
              type="number"
              placeholder="Loan fee/points %"
              value={loan.fee}
              onChange={(e) => handleLoanChange('fee', e.target.value)}
            />
          </div>

          <div className="flex gap-4 mt-6">
            <button
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
              onClick={handleCalculate}
            >
              Calculate
            </button>
            <button
              className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500"
              onClick={clearAll}
            >
              Clear
            </button>
          </div>

          {results && (
            <div className="mt-6 p-4 bg-gray-100 rounded text-black">
              <h4 className="font-semibold mb-2">Results:</h4>
              <p>Total Debt Balance: ${results.totalDebtBalance}</p>
              <p>Total Monthly Debt Payments: ${results.totalDebtPayment}</p>
              <p>Estimated Total Interest (current debts): ${results.totalDebtInterest}</p>
              <p>Monthly Consolidation Loan Payment: ${results.loanMonthlyPayment}</p>
              <p>Loan Fee: ${results.loanFee}</p>
              <p>Total Loan Cost (including fees): ${results.totalLoanCost}</p>
            </div>
          )}
        </div>

        {/* Modal */}
        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Debt Consolidation Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Enter the name, balance, payment, and interest rate of each of your debts.</li>
                <li>Input the details for your new consolidation loan including amount, rate, term, and fees.</li>
                <li>Click "Calculate" to see your estimated new monthly payment and compare with your existing debts.</li>
                <li>Use "Clear" to reset the form.</li>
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
    </FinancialLayout>
  );
}
