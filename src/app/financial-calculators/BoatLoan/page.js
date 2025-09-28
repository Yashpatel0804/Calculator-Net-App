'use client';
import { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function BoatLoanCalculator() {
  const [tab, setTab] = useState("total");
  const [boatPrice, setBoatPrice] = useState("35000");
  const [monthlyPayment, setMonthlyPayment] = useState("350");
  const [loanTerm, setLoanTerm] = useState("10");
  const [interestRate, setInterestRate] = useState("7");
  const [downPayment, setDownPayment] = useState("7000");
  const [tradeIn, setTradeIn] = useState("0");
  const [salesTax, setSalesTax] = useState("4");
  const [fees, setFees] = useState("2200");
  const [includeFees, setIncludeFees] = useState(false);
  const [results, setResults] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

 const calculateTotal = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/boat-loan-total", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          boatPrice: parseFloat(boatPrice) || 0,
          loanTerm: parseInt(loanTerm),
          interestRate: parseFloat(interestRate) || 0,
          downPayment: parseFloat(downPayment) || 0,
          tradeIn: parseFloat(tradeIn) || 0,
          salesTax: parseFloat(salesTax) || 0,
          fees: parseFloat(fees) || 0,
          includeFees,
        }),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error calculating total:", error);
    }
  };

  const calculatePayment = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/boat-loan-monthly", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          monthlyPayment: parseFloat(monthlyPayment) || 0,
          loanTerm: parseInt(loanTerm),
          interestRate: parseFloat(interestRate) || 0,
          downPayment: parseFloat(downPayment) || 0,
          tradeIn: parseFloat(tradeIn) || 0,
          salesTax: parseFloat(salesTax) || 0,
          fees: parseFloat(fees) || 0,
          includeFees,
        }),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error calculating payment:", error);
    }
  };


  const clear = () => {
    setBoatPrice("35000");
    setMonthlyPayment("350");
    setLoanTerm("10");
    setInterestRate("7");
    setDownPayment("7000");
    setTradeIn("0");
    setSalesTax("4");
    setFees("2200");
    setIncludeFees(false);
    setResults(null);
  };

   return (
    <FinancialLayout>
    <div className="flex-1 space-y-3 -ml-96">
      <div className="max-w-xl w-80 bg-white text-black mx-auto p-6 rounded shadow-md">
        <h2 className="text-lg font-bold mb-4">
          Boat Loan Calculator
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-2 text-red-500 hover:text-red-700"
          >
            ℹ️
          </button>
        </h2>

        <div className="flex space-x-2 mb-4">
          <button
            onClick={() => setTab("total")}
            className={`px-4 py-1 rounded ${
              tab === "total" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            Total Price
          </button>
          <button
            onClick={() => setTab("monthly")}
            className={`px-4 py-1 rounded ${
              tab === "monthly" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            Monthly Payment
          </button>
        </div>

        <div className="gap-4">
          <div className="space-y-3">
            {tab === "total" ? (
              <div>
                <label>Boat Price</label>
                <input
                  type="number"
                  value={boatPrice}
                  onChange={(e) => setBoatPrice(e.target.value)}
                  className="w-full border p-1"
                />
              </div>
            ) : (
              <div>
                <label>Monthly Payment</label>
                <input
                  type="number"
                  value={monthlyPayment}
                  onChange={(e) => setMonthlyPayment(e.target.value)}
                  className="w-full border p-1"
                />
              </div>
            )}

            <div>
              <label>Loan Term (years)</label>
              <select
                value={loanTerm}
                onChange={(e) => setLoanTerm(e.target.value)}
                className="w-full border p-1"
              >
                {[...Array(30).keys()].map((n) => (
                  <option key={n + 1} value={n + 1}>
                    {n + 1}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Interest Rate (%)</label>
              <input
                type="number"
                step="0.01"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                className="w-full border p-1"
              />
            </div>

            <div>
              <label>Down Payment ($)</label>
              <input
                type="number"
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
                className="w-full border p-1"
              />
            </div>

            <div>
              <label>Trade-in Value ($)</label>
              <input
                type="number"
                value={tradeIn}
                onChange={(e) => setTradeIn(e.target.value)}
                className="w-full border p-1"
              />
            </div>

            <div>
              <label>Sales Tax (%)</label>
              <input
                type="number"
                step="0.01"
                value={salesTax}
                onChange={(e) => setSalesTax(e.target.value)}
                className="w-full border p-1"
              />
            </div>

            <div>
              <label>Fees ($)</label>
              <input
                type="number"
                value={fees}
                onChange={(e) => setFees(e.target.value)}
                className="w-full border p-1"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                checked={includeFees}
                onChange={(e) => setIncludeFees(e.target.checked)}
                className="mr-2"
              />
              <label>Include all fees in loan</label>
            </div>

            <div className="space-x-2">
              <button
                onClick={tab === "total" ? calculateTotal : calculatePayment}
                className="bg-blue-500 text-white px-4 hover:bg-blue-600 py-2 rounded"
              >
                Calculate
              </button>
              <button
                onClick={clear}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {results && (
          <div className="bg-gray-100 w-72 rounded p-4 mt-4 -ml-2">
            <div className="text-xl font-semibold bg-green-700 text-white p-2 rounded">
              {results.heading}
            </div>
            <div>Total Loan Amount: ${results.loanAmount.toFixed(2)}</div>
            <div>Sales Tax: ${results.tax.toFixed(2)}</div>
            <div>Upfront Payment: ${results.upfront.toFixed(2)}</div>
            <div>
              Total of {loanTerm * 12} Loan Payments: $
              {results.totalPayments.toFixed(2)}
            </div>
            <div>Total Loan Interest: ${results.interest.toFixed(2)}</div>
            <div>
              Total Cost (price, interest, tax, fees): ${results.totalCost.toFixed(2)}
            </div>
          </div>
        )}
      </div>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
            <Dialog.Title className="text-lg font-semibold mb-2">
              How to Use Boat Loan Calculator
            </Dialog.Title>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>
                Select a mode:
                <ul className="list-disc pl-5 mt-1">
                  <li>
                    <strong>Total Price</strong>: Estimate monthly payment based on boat
                    price.
                  </li>
                  <li>
                    <strong>Monthly Payment</strong>: Find how much boat you can afford.
                  </li>
                </ul>
              </li>
              <li>
                Enter the loan details:
                <ul className="list-disc pl-5 mt-1">
                  <li>Loan Term (in years)</li>
                  <li>Interest Rate (annual %)</li>
                  <li>Down Payment and Trade-in Value</li>
                  <li>Sales Tax Rate (%) and Additional Fees</li>
                  <li>Optionally check "Include fees in loan"</li>
                </ul>
              </li>
              <li>
                Click <strong>"Calculate"</strong> to see your results.
              </li>
              <li>
                Click <strong>"Clear"</strong> to reset all fields.
              </li>
              <li>Results include monthly payment, total loan, interest, and full cost breakdown.</li>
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
