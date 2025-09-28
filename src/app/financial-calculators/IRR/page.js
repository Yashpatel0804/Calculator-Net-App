'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

function formatCurrency(value) {
  return `$${parseFloat(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function IrrFixedCashFlow() {
  const [initialInvestment, setInitialInvestment] = useState(10000);
  const [years, setYears] = useState(2);
  const [months, setMonths] = useState(6);
  const [endingBalance, setEndingBalance] = useState(15000);
  const [recurringAmount, setRecurringAmount] = useState(100);
  const [recurringType, setRecurringType] = useState('monthly');
  const [withdrawType, setWithdrawType] = useState('Withdraw');
  const [irrResult, setIrrResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calculateIRR = async () => {
    const payload = {
      initialInvestment,
      years,
      months,
      endingBalance,
      recurringAmount,
      recurringType,
      withdrawType,
    };

    try {
      const res = await fetch('http://localhost:5000/calculate-irr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      setIrrResult({
        irr: data.irr,
        cumulative: data.cumulative,
        totalReturn: data.totalReturn,
        grossReturn: data.grossReturn,
      });
    } catch (error) {
      setIrrResult({ irr: 'Error calculating IRR' });
    }
  };

  const printPage = () => {
    window.print();
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="w-80 mx-auto p-4 bg-white shadow-md rounded-lg text-black space-y-4">
          <h1 className="text-base font-bold">
            IRR Based on Fixed Cash Flow
            <button onClick={() => setIsModalOpen(true)} className="mb-2 ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h1>

          <div className="flex flex-col space-y-2">
            <label>
              Initial Investment ($):
              <input
                type="number"
                value={initialInvestment}
                className="border w-full px-2 py-1 mt-1"
                onChange={e => setInitialInvestment(+e.target.value)}
              />
            </label>

            <label>
              Holding Period:
              <div className="flex gap-2 mt-1">
                <input
                  type="number"
                  value={years}
                  onChange={e => setYears(+e.target.value)}
                  className="border w-1/2 px-2 py-1"
                  placeholder="Years"
                />
                <input
                  type="number"
                  value={months}
                  onChange={e => setMonths(+e.target.value)}
                  className="border w-1/2 px-2 py-1"
                  placeholder="Months"
                />
              </div>
            </label>

            <label>
              Ending Balance ($):
              <input
                type="number"
                value={endingBalance}
                className="border w-full px-2 py-1 mt-1"
                onChange={e => setEndingBalance(+e.target.value)}
              />
            </label>

            <label>
              Recurring:
              <div className="flex items-center gap-2 mt-1">
                <select
                  value={withdrawType}
                  onChange={e => setWithdrawType(e.target.value)}
                  className="border px-2 py-1"
                >
                  <option>Withdraw</option>
                  <option>Deposit</option>
                </select>
                <input
                  type="number"
                  value={recurringAmount}
                  onChange={e => setRecurringAmount(+e.target.value)}
                  className="border w-16 px-2 py-1"
                />
                <select
                  value={recurringType}
                  onChange={e => setRecurringType(e.target.value)}
                  className="border px-2 py-1"
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
            </label>

            <div>
              <button
                onClick={calculateIRR}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mt-2 w-24"
              >
                Calculate
              </button>
              <button
                onClick={() => setIrrResult(null)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mt-2 ml-2 w-24"
              >
                Clear
              </button>
              <button
                onClick={printPage}
                className="px-3 py-2 rounded text-blue-500 mt-2 ml-2"
              >
                Print
              </button>
            </div>
          </div>

          {irrResult && (
            <div className="mt-4 space-y-1 text-sm border-t pt-3">
              <div><strong>IRR:</strong> {irrResult.irr} per year</div>
              <div><strong>Cumulative {withdrawType}s:</strong> {irrResult.cumulative}</div>
              <div><strong>Total Return:</strong> {irrResult.totalReturn}</div>
              <div><strong>Gross Return:</strong> {irrResult.grossReturn}</div>
            </div>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use the IRR Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Enter the initial investment amount as a positive number.</li>
              <li>Specify the holding period in years and months.</li>
              <li>Enter the ending balance you expect to have at the end of the holding period.</li>
              <li>Choose whether the recurring cash flow is a deposit or a withdrawal.</li>
              <li>Enter the recurring amount and select if it happens monthly or yearly.</li>
              <li>Click "Calculate" to see the Internal Rate of Return (IRR) based on these cash flows.</li>
              <li>Use "Clear" to reset the form and "Print" to print the results.</li>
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
