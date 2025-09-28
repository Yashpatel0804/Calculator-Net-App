'use client';
import { useState, useEffect } from 'react';
import FinancialLayout from "@/components/FinancialLayout";

export default function VAMortgageCalculator() {
  const [homePrice, setHomePrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(0);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.743);
  const [vaFundingFeeRate, setVaFundingFeeRate] = useState(2.15);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [loanAmount, setLoanAmount] = useState(0);
  const [totalPayments, setTotalPayments] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [payoffDate, setPayoffDate] = useState('');
  const [showResults, setShowResults] = useState(false);

  const [eligibility, setEligibility] = useState('veteran');
  const [usedVALoanBefore, setUsedVALoanBefore] = useState('no');
  const [disability, setDisability] = useState('no');
  const [fundingFeeOption, setFundingFeeOption] = useState('financed');

  const calculate = async () => {
  const payload = {
    homePrice,
    downPayment,
    loanTerm,
    interestRate,
    eligibility,
    usedVALoanBefore,
    disability,
    fundingFeeOption,
  };

  try {
    const res = await fetch('http://localhost:5000/api/va-mortgage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error('Calculation failed');
    }

    const result = await res.json();
    setMonthlyPayment(result.monthlyPayment);
    setLoanAmount(result.loanAmount);
    setTotalPayments(result.totalPayments);
    setTotalInterest(result.totalInterest);
    setPayoffDate(result.payoffDate);
    setVaFundingFeeRate(result.vaFundingFeeRate);
    setShowResults(true);
  } catch (error) {
    alert(error.message);
  }
};


  const clear = () => {
    setHomePrice(500000);
    setDownPayment(0);
    setLoanTerm(30);
    setInterestRate(6.743);
    setVaFundingFeeRate(2.15);
    setMonthlyPayment(0);
    setLoanAmount(0);
    setTotalPayments(0);
    setTotalInterest(0);
    setPayoffDate('');
    setEligibility('veteran');
    setUsedVALoanBefore('no');
    setDisability('no');
    setFundingFeeOption('financed');
    setShowResults(false);
  };

  return (
    <FinancialLayout>
        <div className='flex -ml-12'>
      <div className="p-4 text-black bg-white space-y-3 w-72 max-w-xl mx-auto rounded-xl shadow-lg">
        <h1 className="text-lg font-bold mb-4">VA Mortgage Calculator</h1>
        {/* Inputs */}
        <div className="grid gap-1">
          <label className="block">
            Home Price
            <input type="number" value={homePrice} onChange={e => setHomePrice(+e.target.value)} className="block w-full border rounded px-3 py-1 mt-1" />
          </label>
          <label className="block">
            Down Payment (%)
            <input type="number" value={downPayment} onChange={e => setDownPayment(+e.target.value)} className="block w-full border rounded px-3 py-1 mt-1" />
          </label>
          <label className="block">
            Loan Term (years)
            <input type="number" value={loanTerm} onChange={e => setLoanTerm(+e.target.value)} className="block w-full border rounded px-3 py-1 mt-1" />
          </label>
          <label className="block">
            Interest Rate (%)
            <input type="number" value={interestRate} onChange={e => setInterestRate(+e.target.value)} className="block w-full border rounded px-3 py-1 mt-1" />
          </label>
        </div>

        {/* Radio Options */}
        <div className="space-y-2">
          <div>
            <p className="font-semibold">VA Eligibility:</p>
            <label><input type="radio" name="eligibility" value="veteran" checked={eligibility === 'veteran'} onChange={e => setEligibility(e.target.value)} /> Active/Veteran</label><br />
            <label><input type="radio" name="eligibility" value="guard" checked={eligibility === 'guard'} onChange={e => setEligibility(e.target.value)} /> Reservist/National Guard</label><br />
            <label><input type="radio" name="eligibility" value="spouse" checked={eligibility === 'spouse'} onChange={e => setEligibility(e.target.value)} /> Surviving Spouses</label>
          </div>

          <div>
            <p className="font-semibold">Used VA Loan Before?</p>
            <label><input type="radio" name="usedBefore" value="yes" checked={usedVALoanBefore === 'yes'} onChange={e => setUsedVALoanBefore(e.target.value)} /> Yes</label>
            <label className="ml-4"><input type="radio" name="usedBefore" value="no" checked={usedVALoanBefore === 'no'} onChange={e => setUsedVALoanBefore(e.target.value)} /> No</label>
          </div>

          <div>
            <p className="font-semibold">Service-Related Disability (10+%)?</p>
            <label><input type="radio" name="disability" value="yes" checked={disability === 'yes'} onChange={e => setDisability(e.target.value)} /> Yes</label>
            <label className="ml-4"><input type="radio" name="disability" value="no" checked={disability === 'no'} onChange={e => setDisability(e.target.value)} /> No</label>
          </div>

          <div>
            <p className="font-semibold">VA Funding Fee</p>
            <label><input type="radio" name="funding" value="financed" checked={fundingFeeOption === 'financed'} onChange={e => setFundingFeeOption(e.target.value)} /> Financed Into Loan</label>
            <label className="ml-4"><input type="radio" name="funding" value="upfront" checked={fundingFeeOption === 'upfront'} onChange={e => setFundingFeeOption(e.target.value)} /> Paid Upfront</label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
          <button onClick={calculate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Calculate</button>
          <button onClick={clear} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition">Clear</button>
        </div>

        {/* Results */}
        {showResults && (
          <div className=" mb-6 mt-4 space-y-1 ">
            <p><strong>Monthly Pay:</strong> ${monthlyPayment.toFixed(2)}</p>
            <p>House Price: ${homePrice.toLocaleString()}</p>
            <p>VA Funding Fee ({vaFundingFeeRate}%): ${((vaFundingFeeRate / 100) * (homePrice - (downPayment / 100) * homePrice)).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p>Down Payment: ${(downPayment / 100 * homePrice).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p>Loan Amount: ${loanAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p>Total of {loanTerm * 12} Mortgage Payments: ${totalPayments.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p>Total Interest: ${totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p>Mortgage Payoff Date: {payoffDate}</p>
          </div>
        )}
      </div>
      </div>
    </FinancialLayout>
  );
}