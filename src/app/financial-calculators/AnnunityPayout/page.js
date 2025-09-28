'use client';
import { useState, useRef } from "react";
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function AnnuityPayoutCalculator() {
  const [mode, setMode] = useState("fixedLength");
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(6);
  const [years, setYears] = useState(10);
  const [payment, setPayment] = useState(5000);
  const [result, setResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCalculate = async () => {
    const payload = {
      mode,
      principal,
      rate,
      years,
      payment
    };

    try {
      const response = await fetch('http://localhost:5000/calculate-annuity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.error) {
        alert(data.error);
      } else {
        setResult(data);
      }
    } catch {
      alert('Failed to connect to backend.');
    }
  };

  const handleClear = () => {
    setPrincipal(500000);
    setRate(6);
    setYears(10);
    setPayment(5000);
    setResult(null);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow && result) {
      printWindow.document.write('<html><head><title>Print</title></head><body>');
      printWindow.document.write(`<h1>Annuity Payout Result</h1>`);
      printWindow.document.write(`<p>Monthly payout: <strong>$${result.monthly.toFixed(2)}</strong></p>`);
      if (mode === "fixedPayment") {
        printWindow.document.write(`<p>Duration: ${(result.periods / 12).toFixed(2)} years</p>`);
      }
      printWindow.document.write(`<p>Total payout: <strong>$${result.total.toFixed(2)}</strong></p>`);
      printWindow.document.write(`<p>Total interest/return: <strong>$${result.interest.toFixed(2)}</strong></p>`);
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <FinancialLayout>
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6 space-y-6 text-black">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Annuity Payout Calculator</h1>
          <button onClick={() => setIsModalOpen(true)}>
            <Info className="w-5 h-5 text-red-500" />
          </button>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setMode("fixedLength")}
            className={`flex-1 py-2 rounded ${mode === "fixedLength" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            Fixed Length
          </button>
          <button
            onClick={() => setMode("fixedPayment")}
            className={`flex-1 py-2 rounded ${mode === "fixedPayment" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            Fixed Payment
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Starting Principal</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full p-2 border rounded"
            />
          </div>
          {mode === "fixedLength" ? (
            <div>
              <label className="block text-sm font-medium">Years to Payout</label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full p-2 border rounded"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium">Monthly Payout</label>
              <input
                type="number"
                value={payment}
                onChange={(e) => setPayment(Number(e.target.value))}
                className="w-full p-2 border rounded"
              />
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleCalculate}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            Calculate
          </button>
          <button
            onClick={handleClear}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded"
          >
            Clear
          </button>
        </div>

        {result && (
          <div className="p-4 border rounded bg-gray-50 space-y-2">
            <p>
              You can withdraw <strong>${result.monthly.toFixed(2)}</strong> monthly
              {mode === "fixedPayment" && (
                <> for <strong>{(result.periods / 12).toFixed(2)} years</strong></>
              )}
              .
            </p>
            <p>Total payout: <strong>${result.total.toFixed(2)}</strong></p>
            <p>Total interest/return: <strong>${result.interest.toFixed(2)}</strong></p>
            <button
              onClick={handlePrint}
              className="mt-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-3 py-1 rounded text-sm"
            >
              Print
            </button>
          </div>
        )}

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
              <Dialog.Title className="text-lg font-semibold mb-4">
                How This Works
              </Dialog.Title>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
                <li>Choose either a fixed duration or fixed payout mode.</li>
                <li>Enter your starting principal and annual return rate.</li>
                <li>If fixed length, provide the number of years; if fixed payment, enter your payout amount.</li>
                <li>Click "Calculate" to see your results.</li>
              </ul>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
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
