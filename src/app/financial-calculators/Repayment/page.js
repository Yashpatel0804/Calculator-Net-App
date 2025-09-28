'use client';
import { useState } from "react";
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
export default function LoanCalculator() {
  const [balance, setBalance] = useState(10000);
  const [rate, setRate] = useState(10);
  const [compound, setCompound] = useState("monthly");
  const [repayType, setRepayType] = useState("time");
  const [years, setYears] = useState(5);
  const [months, setMonths] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [termMonths, setTermMonths] = useState(0);
  const [installment, setInstallment] = useState(200);

  const [monthlyPayment, setMonthlyPayment] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [numPayments, setNumPayments] = useState(null);
  const calculate = async () => {
  const response = await fetch("http://localhost:5000/api/loan-calculate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      balance,
      rate,
      compound,
      repayType,
      years,
      months,
      termMonths,
      installment
    }),
  });

  const data = await response.json();
  setMonthlyPayment(data.monthlyPayment);
  setTotalPayment(data.totalPayment);
  setTotalInterest(data.totalInterest);
  setNumPayments(data.numPayments);
};


  const clear = () => {
    setBalance(0);
    setRate(0);
    setCompound("monthly");
    setRepayType("time");
    setYears(0);
    setMonths(0);
    setInstallment(0);
    setTermMonths(0);
    setMonthlyPayment(null);
    setTotalPayment(null);
    setTotalInterest(null);
    setNumPayments(0);
  };

  return (
    <FinancialLayout>
   <div className="flex-1 -ml-96">
      <div className="max-w-xl bg-white w-80 text-black mx-auto p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          Repayment Calculator
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-2 text-red-500 hover:text-red-700"
          >
            <Info className="w-5 h-5" />
          </button>
        </h2>

        <div className="space-y-3">
          <label className="block">
            Loan balance
            <input
              type="number"
              value={balance}
              onChange={(e) => setBalance(Number(e.target.value))}
              className="border p-2 w-full rounded"
            />
          </label>

          <label className="block">
            Interest rate (%)
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="border p-2 w-full rounded"
            />
          </label>

          <label className="block">
            Compound
            <select
              value={compound}
              onChange={(e) => setCompound(e.target.value)}
              className="border p-2 w-full rounded"
            >
              <option value="monthly">monthly (APR)</option>
              <option value="daily">daily</option>
              <option value="quarterly">quarterly</option>
            </select>
          </label>

          <label className="block">
            Pay back
            <select className="border p-2 w-full rounded">
              <option>every month</option>
              <option>every 2 weeks</option>
              <option>every week</option>
            </select>
          </label>

          <div>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={repayType === "time"}
                onChange={() => setRepayType("time")}
              />
              Repay within a fixed time
            </label>
            {repayType === "time" && (
              <div className="flex gap-2 mt-2">
                <input
                  type="number"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="border p-2 w-full rounded"
                  placeholder="Years"
                />
                <input
                  type="number"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="border p-2 w-full rounded"
                  placeholder="Months"
                />
              </div>
            )}

            <label className="flex items-center gap-2 mt-4">
              <input
                type="radio"
                checked={repayType === "installment"}
                onChange={() => setRepayType("installment")}
              />
              Repay with a fixed installment
            </label>
            {repayType === "installment" && (
              <div className="flex gap-2 mt-2">
                <input
                  type="number"
                  value={installment}
                  onChange={(e) => setInstallment(Number(e.target.value))}
                  className="border p-2 w-full rounded"
                  placeholder="$ amount"
                />
                <input
                  type="number"
                  value={termMonths}
                  onChange={(e) => setTermMonths(Number(e.target.value))}
                  className="border p-2 w-full rounded"
                  placeholder="Months"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={calculate}
            className="bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="bg-red-500 text-white hover:bg-red-600 px-4 py-2 rounded"
          >
            Clear
          </button>
        </div>

        {monthlyPayment !== null && (
          <div className="mt-4 border-t pt-4">
            <h3 className="text-lg font-semibold">Result</h3>
            <p>Pay back every month: <strong>${monthlyPayment.toFixed(2)}</strong></p>
            <p>Total of {numPayments} loan payments: <strong>${totalPayment?.toFixed(2)}</strong></p>
            <p>Interest: <strong>${totalInterest?.toFixed(2)}</strong></p>
          </div>
        )}
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">How to Use Loan Calculator</Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
  <li>Enter your total loan or credit card balance (e.g., $10,000).</li>
  <li>Input the annual interest rate (e.g., 18% APR).</li>
  <li>Provide your monthly payment amount (e.g., $300/month).</li>
  <li>Click "Calculate" to estimate time to repay and total interest paid.</li>
  <li>Use the "Clear" button to reset and try different scenarios.</li>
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
    </FinancialLayout>
  );
}