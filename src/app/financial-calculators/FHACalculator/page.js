'use client';
import { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";

export default function FhaLoanCalculator() {
  const [homePrice, setHomePrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(3.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.743);
  const [upfrontMip, setUpfrontMip] = useState(1.75);
  const [annualMip, setAnnualMip] = useState(0.55);
  const [propertyTaxRate, setPropertyTaxRate] = useState(1.2);
  const [homeInsurance, setHomeInsurance] = useState(2500);
  const [hoaFee, setHoaFee] = useState(0);
  const [otherCosts, setOtherCosts] = useState(5000);
  const [startDate, setStartDate] = useState("2025-04");
  const [showMore, setShowMore] = useState(false);
  const [extraMonthlyPay, setExtraMonthlyPay] = useState(0);
  const [extraYearlyPay, setExtraYearlyPay] = useState(0);
  const [extraOneTimePay, setExtraOneTimePay] = useState(0);
  const [results, setResults] = useState(null);

  const calculate = async () => {
    const payload = {
      homePrice,
      downPayment,
      loanTerm,
      interestRate,
      upfrontMip,
      annualMip,
      propertyTaxRate,
      homeInsurance,
      hoaFee,
      otherCosts,
      startDate
    };

    try {
      const res = await fetch("http://localhost:5000/api/fha-loan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Network response was not ok: ' + res.statusText);
      }

      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Error during calculation:", error);
    }
  };

  const clear = () => {
    setHomePrice(500000);
    setDownPayment(3.5);
    setLoanTerm(30);
    setInterestRate(6.743);
    setUpfrontMip(1.75);
    setAnnualMip(0.55);
    setPropertyTaxRate(1.2);
    setHomeInsurance(2500);
    setHoaFee(0);
    setOtherCosts(5000);
    setStartDate("2025-04");
    setExtraMonthlyPay(0);
    setExtraYearlyPay(0);
    setExtraOneTimePay(0);
    setResults(null);
  };

  return (
    <FinancialLayout>
      <div className="p-6 max-w-xl text-black mx-auto space-y-6">
        <h1 className="text-2xl font-bold">FHA Loan Calculator</h1>
        <div className="grid grid-cols-2 gap-4">
          <label>Home Price: <input type="number" value={homePrice} onChange={e => setHomePrice(+e.target.value)} className="border p-1" /></label>
          <label>Down Payment: <input type="number" value={downPayment} onChange={e => setDownPayment(+e.target.value)} className="border p-1" /> %</label>
          <label>Loan Term: <input type="number" value={loanTerm} onChange={e => setLoanTerm(+e.target.value)} className="border p-1" /> years</label>
          <label>Interest Rate: <input type="number" step="0.001" value={interestRate} onChange={e => setInterestRate(+e.target.value)} className="border p-1" /> %</label>
          <label>Upfront FHA MIP: <input type="number" value={upfrontMip} onChange={e => setUpfrontMip(+e.target.value)} className="border p-1" /> %</label>
          <label>Annual FHA MIP: <input type="number" value={annualMip} onChange={e => setAnnualMip(+e.target.value)} className="border p-1" /> %</label>
          <label>Property Taxes: <input type="number" value={propertyTaxRate} onChange={e => setPropertyTaxRate(+e.target.value)} className="border p-1" /> %</label>
          <label>Home Insurance: <input type="number" value={homeInsurance} onChange={e => setHomeInsurance(+e.target.value)} className="border p-1" /> /year</label>
          <label>HOA Fee: <input type="number" value={hoaFee} onChange={e => setHoaFee(+e.target.value)} className="border p-1" /> /year</label>
          <label>Other Costs: <input type="number" value={otherCosts} onChange={e => setOtherCosts(+e.target.value)} className="border p-1" /> /year</label>
          <label>Start Date: <input type="month" value={startDate} onChange={e => setStartDate(e.target.value)} className="border p-1" /></label>
        </div>

        <button onClick={() => setShowMore(!showMore)} className="text-blue-600 underline">
          {showMore ? "– Fewer Options" : "+ More Options"}
        </button>

        {showMore && (
          <div className="grid grid-cols-2 gap-4 p-4">
            <h2 className="col-span-2 font-semibold">Annual Tax & Cost Increase</h2>
            <label>Property Taxes Increase: <input type="number" className="border p-1 w-full" defaultValue={0} /> %</label>
            <label>Home Insurance Increase: <input type="number" className="border p-1 w-full" defaultValue={0} /> %</label>
            <label>HOA Fee Increase: <input type="number" className="border p-1 w-full" defaultValue={0} /> %</label>
            <label>Other Costs Increase: <input type="number" className="border p-1 w-full" defaultValue={0} /> %</label>

            <h2 className="col-span-2 font-semibold mt-4">Extra Payments</h2>
            <label>Extra Monthly Pay: <input type="number" value={extraMonthlyPay} onChange={e => setExtraMonthlyPay(+e.target.value)} className="border p-1 w-32" /></label>
            <label>Extra Yearly Pay: <input type="number" value={extraYearlyPay} onChange={e => setExtraYearlyPay(+e.target.value)} className="border p-1 w-32" /></label>
            <label>Extra One-time Pay: <input type="number" value={extraOneTimePay} onChange={e => setExtraOneTimePay(+e.target.value)} className="border p-1 w-32" /></label>
          </div>
        )}

        <div className="space-x-4">
          <button onClick={calculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
          <button onClick={clear} className="bg-gray-400 text-white px-4 py-2 rounded">Clear</button>
        </div>

        {results && (
          <div className="mt-6 space-y-2">
            <h2 className="text-xl font-semibold">Results</h2>
            <p><strong>Monthly Mortgage Payment:</strong> ${results.monthlyPayment}</p>
            <p><strong>Total Mortgage Payments:</strong> ${results.totalMortgage}</p>
            <p><strong>Monthly Property Tax:</strong> ${results.propertyTax} | Total: ${results.propertyTaxTotal}</p>
            <p><strong>Monthly Insurance:</strong> ${results.insurance} | Total: ${results.insuranceTotal}</p>
            <p><strong>Monthly Annual MIP:</strong> ${results.annualMIP} | Total: ${results.annualMIPTotal}</p>
            <p><strong>Monthly HOA Fee:</strong> ${results.hoaFee} | Total: ${results.hoaFeeTotal}</p>
            <p><strong>Monthly Other Costs:</strong> ${results.otherCosts} | Total: ${results.otherCostsTotal}</p>
            <p><strong>Total Monthly Out-of-Pocket:</strong> ${results.totalOutOfPocket} | Total: ${results.totalOutOfPocketAll}</p>
            <h3 className="mt-4 font-bold">House Summary</h3>
            <p><strong>Loan Amount (Base + Upfront MIP):</strong> ${results.loanAmount}</p>
            <p><strong>Base Loan Amount:</strong> ${results.baseLoanAmount}</p>
            <p><strong>Down Payment:</strong> ${results.downPayment}</p>
            <p><strong>Upfront MIP:</strong> ${results.upfrontMip}</p>
            <p><strong>Total Interest Paid:</strong> ${results.totalInterest}</p>
            <p><strong>Mortgage Payoff Date:</strong> {results.payoffDate}</p>
          </div>
        )}
      </div>
    </FinancialLayout>
  );
}
