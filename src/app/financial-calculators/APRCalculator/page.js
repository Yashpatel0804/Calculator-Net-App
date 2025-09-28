'use client';
import { useState } from 'react';
import FinancialLayout from "@/components/FinancialLayout";
import axios from 'axios';

const APRCalculator = () => {
    const [loanAmount, setLoanAmount] = useState(100000);
    const [loanTermYears, setLoanTermYears] = useState(20);
    const [loanTermMonths, setLoanTermMonths] = useState(0);
    const [interestRate, setInterestRate] = useState(6);
    const [loanedFees, setLoanedFees] = useState(0);
    const [upfrontFees, setUpfrontFees] = useState(2500);
    const [result, setResult] = useState(null);
  
    const [houseValue, setHouseValue] = useState(350000);
    const [downPaymentPercent, setDownPaymentPercent] = useState(20);
    const [mortgageLoanTermYears, setMortgageLoanTermYears] = useState(30);
    const [mortgageInterestRate, setMortgageInterestRate] = useState(6.2);
    const [loanFees, setLoanFees] = useState(3500);
    const [points, setPoints] = useState(0.5);
    const [pmiPerYear, setPmiPerYear] = useState(0);
    const [mortgageResult, setMortgageResult] = useState(null);
  
    const calculateAPR = async () => {
      try {
        const res = await axios.post('http://localhost:5000/calculate_apr', {
          loanAmount,
          loanTermYears,
          loanTermMonths,
          interestRate,
          loanedFees,
          upfrontFees
        });
        setResult(res.data);
      } catch (error) {
        console.error('Error calculating APR:', error);
      }
    };
  
    const calculateMortgageAPR = async () => {
      try {
        const res = await axios.post('http://localhost:5000/calculate_mortgage_apr', {
          houseValue,
          downPaymentPercent,
          mortgageLoanTermYears,
          mortgageInterestRate,
          loanFees,
          points,
          pmiPerYear
        });
        setMortgageResult(res.data);
      } catch (error) {
        console.error('Error calculating Mortgage APR:', error);
      }
    };

  const clearFields = () => {
    setLoanAmount(100000);
    setLoanTermYears(20);
    setLoanTermMonths(0);
    setInterestRate(6);
    setLoanedFees(0);
    setUpfrontFees(2500);
    setResult(null);
  };

  //Mortgage Clear Function
    const clearMortgageAPR = () => {
        setHouseValue(350000);
        setDownPaymentPercent(20);
        setMortgageLoanTermYears(30);
        setMortgageInterestRate(6.2);
        setLoanFees(3500);
        setPoints(0.5);
        setPmiPerYear(0);
        setMortgageResult(null);
    };
  return (
    <FinancialLayout>
        <div className='-ml-96 flex-1 '>
    <div className="bg-white p-6 mb-4 w-80 rounded-lg shadow-lg max-w-xl mx-auto text-black">
      <h1 className="text-base font-bold mb-3 ">APR Calculator</h1>

      <div className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Loan Amount</label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Loan Term (Years)</label>
            <input
              type="number"
              className="w-full p-2 border rounded"
              value={loanTermYears}
              onChange={(e) => setLoanTermYears(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Loan Term (Months)</label>
            <input
              type="number"
              className="w-full p-2 border rounded"
              value={loanTermMonths}
              onChange={(e) => setLoanTermMonths(Number(e.target.value))}
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Interest Rate (%)</label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Loaned Fees</label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={loanedFees}
            onChange={(e) => setLoanedFees(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Upfront Fees</label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={upfrontFees}
            onChange={(e) => setUpfrontFees(Number(e.target.value))}
          />
        </div>

        <div className="flex space-x-4">
          <button
            onClick={calculateAPR}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Calculate
          </button>
          <button
            onClick={clearFields}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Clear
          </button>
        </div>
      </div>
   
      {result && (
        <div className="mt-5 border-t  space-y-2">
          <p><>Real APR:</> {result.realAPR}%</p>
          <p><>Amount Financed:</> ${loanAmount.toFixed(2)}</p>
          <p><>Upfront Out-of-Pocket Fees:</> ${upfrontFees.toFixed(2)}</p>
          <p><>Payment Every Month:</> ${result.monthlyPayment}</p>
          <p><>Total of {loanTermYears * 12 + Number(loanTermMonths)} Payments:</> ${result.totalPayments}</p>
          <p><>Total Interest:</> ${result.totalInterest}</p>
          <p><>All Payments and Fees:</> ${result.totalWithFees}</p>
        </div>
      )}
    </div>
    

    {/* Mortage Calculator */}
    <div className="max-w-md mx-auto bg-white p-6 rounded mb-5 shadow w-80 space-y-4 text-black">
      <h1 className="text-base font-bold mb-4 text-center">Mortgage APR Calculator</h1>

      <div>
        <label>House Value ($)</label>
        <input type="number" className="w-full input border" value={houseValue} onChange={(e) => setHouseValue(Number(e.target.value))} />
      </div>

      <div>
        <label>Down Payment (%)</label>
        <input type="number" className="w-full input border" value={downPaymentPercent} onChange={(e) => setDownPaymentPercent(Number(e.target.value))} />
      </div>

      <div>
        <label>Loan Term (years)</label>
        <input type="number" className="w-full input border" value={loanTermYears} onChange={(e) => setLoanTermYears(Number(e.target.value))} />
      </div>

      <div>
        <label>Interest Rate (%)</label>
        <input type="number" className="w-full input border" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
      </div>

      <div>
        <label>Loan Fees ($)</label>
        <input type="number" className="w-full input border" value={loanFees} onChange={(e) => setLoanFees(Number(e.target.value))} />
      </div>

      <div>
        <label>Points (%)</label>
        <input type="number" className="w-full input border" value={points} onChange={(e) => setPoints(Number(e.target.value))} />
      </div>

      <div>
        <label>PMI Insurance (per year $)</label>
        <input type="number" className="w-full input border" value={pmiPerYear} onChange={(e) => setPmiPerYear(Number(e.target.value))} />
      </div>

        <div className="flex space-x-4">
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition" onClick={calculateMortgageAPR}>Calculate</button>
      <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition" onClick={clearMortgageAPR}>Clear</button>
      </div>

      {mortgageResult && (
  <div className="mt-5 border-t  space-y-2">
    <h2 className="text-lg font-semibold">Results</h2>
    <p>Real APR: {mortgageResult.realAPR}%</p>
    <p>Loan Amount: ${mortgageResult.loanAmount}</p>
    <p>Down Payment: ${mortgageResult.downPayment}</p>
    <p>Monthly Pay: ${mortgageResult.monthlyPayment}</p>
    <p>Total of {mortgageLoanTermYears * 12} Payments: ${mortgageResult.totalPayments}</p>
    <p>Total Interest: ${mortgageResult.totalInterest}</p>
    <p>All Payments and Fees: ${mortgageResult.allPaymentsFees}</p>
  </div>
)}
    </div>
    </div>
    </FinancialLayout>
  );
};

export default APRCalculator;