'use client';
import { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";

export default function CashBackVsLowInterestCalculator() {
  const [autoPrice, setAutoPrice] = useState(50000);
  const [loanTerm, setLoanTerm] = useState(60);
  const [downPayment, setDownPayment] = useState(10000);
  const [tradeInValue, setTradeInValue] = useState(0);
  const [salesTax, setSalesTax] = useState(7);
  const [fees, setFees] = useState(2000);
  const [includeFees, setIncludeFees] = useState(false);

  const [cashBack, setCashBack] = useState(1000);
  const [highRate, setHighRate] = useState(5);
  const [lowRate, setLowRate] = useState(2);

  const [results, setResults] = useState(null);

  const calculate = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/calculate-cashback-vs-lowrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          autoPrice,
          loanTerm,
          downPayment,
          tradeInValue,
          salesTax,
          fees,
          includeFees,
          cashBack,
          highRate,
          lowRate
        })
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      alert("Calculation failed: " + error.message);
    }
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="flex gap-8 text-black bg-white text-sm">
          <div className="space-y-4 w-72 p-4 rounded">
            <h2 className="text-lg font-bold">Cash Back Offer</h2>
            <div>
              <label>Cash Back Amount</label>
              <input type="number" value={cashBack} onChange={e => setCashBack(+e.target.value)} className="w-full border p-1" />
            </div>
            <div>
              <label>Interest Rate (High)</label>
              <input type="number" value={highRate} onChange={e => setHighRate(+e.target.value)} className="w-full border p-1" />
            </div>

            <h2 className="text-lg font-bold mt-4">Low Interest Rate Offer</h2>
            <div>
              <label>Interest Rate (Low)</label>
              <input type="number" value={lowRate} onChange={e => setLowRate(+e.target.value)} className="w-full border p-1" />
            </div>

            <h2 className="text-lg font-bold mt-4">Other Information</h2>
            <div>
              <label>Auto Price</label>
              <input type="number" value={autoPrice} onChange={e => setAutoPrice(+e.target.value)} className="w-full border p-1" />
            </div>
            <div>
              <label>Loan Term (months)</label>
              <input type="number" value={loanTerm} disabled className="w-full border p-1 bg-gray-200" />
            </div>
            <div>
              <label>Down Payment</label>
              <input type="number" value={downPayment} onChange={e => setDownPayment(+e.target.value)} className="w-full border p-1" />
            </div>
            <div>
              <label>Trade-in Value</label>
              <input type="number" value={tradeInValue} onChange={e => setTradeInValue(+e.target.value)} className="w-full border p-1" />
            </div>
            <div>
              <label>Sales Tax (%)</label>
              <input type="number" value={salesTax} onChange={e => setSalesTax(+e.target.value)} className="w-full border p-1" />
            </div>
            <div>
              <label>Title, Registration and Fees</label>
              <input type="number" value={fees} onChange={e => setFees(+e.target.value)} className="w-full border p-1" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={includeFees} onChange={e => setIncludeFees(e.target.checked)} />
              <label>Include All Fees in Loan</label>
            </div>
            <button onClick={calculate} className="bg-green-600 text-white py-2 w-full rounded mt-2">Calculate</button>
          </div>

          {results && (
            <div className="bg-gray-100 p-4 border rounded w-full max-w-xl space-y-4">
              <h2 className="text-lg font-bold text-green-800">
                {results.savings > 0
                  ? "The Low Interest Rate Offer is Better!"
                  : "The Cash Back Offer is Better!"}
              </h2>
              <p>
                The low rate will save you ${Math.abs(results.savings).toFixed(2)} in total cost compared to the other offer.
              </p>

              <div className="border-t pt-2">
                <h3 className="font-bold bg-blue-100 px-2 py-1">With Cash Back Offer</h3>
                <p>Total Loan Amount: ${results.loanAmountWithCashBack.toFixed(2)}</p>
                <p>Sale Tax: ${results.saleTaxWithCashBack.toFixed(2)}</p>
                <p>Monthly Pay: ${results.monthlyPayCashBack.toFixed(2)}</p>
                <p>Total of {loanTerm} Loan Payments: ${results.totalPaymentsCashBack.toFixed(2)}</p>
                <p>Total Loan Interest: ${results.totalInterestCashBack.toFixed(2)}</p>
                <p>Total Cost: ${results.totalCostCashBack.toFixed(2)}</p>
              </div>

              <div className="border-t pt-2">
                <h3 className="font-bold bg-blue-100 px-2 py-1">With Low Interest Rate Offer</h3>
                <p>Total Loan Amount: ${results.loanAmountWithLowRate.toFixed(2)}</p>
                <p>Sale Tax: ${results.saleTaxWithLowRate.toFixed(2)}</p>
                <p>Monthly Pay: ${results.monthlyPayLowRate.toFixed(2)}</p>
                <p>Total of {loanTerm} Loan Payments: ${results.totalPaymentsLowRate.toFixed(2)}</p>
                <p>Total Loan Interest: ${results.totalInterestLowRate.toFixed(2)}</p>
                <p>Total Cost: ${results.totalCostLowRate.toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
