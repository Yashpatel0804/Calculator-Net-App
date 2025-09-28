'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import axios from 'axios';

export default function AutoLoanCalculator() {
  const [autoPrice, setAutoPrice] = useState(50000);
  const [loanTerm, setLoanTerm] = useState(60);
  const [interestRate, setInterestRate] = useState(5);
  const [cashIncentives, setCashIncentives] = useState(0);
  const [downPayment, setDownPayment] = useState(10000);
  const [tradeInValue, setTradeInValue] = useState(0);
  const [amountOwed, setAmountOwed] = useState(0);
  const [salesTax, setSalesTax] = useState(7);
  const [fees, setFees] = useState(2000);
  const [includeTaxes, setIncludeTaxes] = useState(false);
  
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalLoanAmount, setTotalLoanAmount] = useState(0);
  const [saleTaxAmount, setSaleTaxAmount] = useState(0);
  const [upfrontPayment, setUpfrontPayment] = useState(0);
  const [totalPayments, setTotalPayments] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [resultsCalculated, setResultsCalculated] = useState(false); // New state to track if results are calculated

  const calculateLoan = async () => {
    try {
      const res = await axios.post('http://localhost:5000/calculate_auto_loan', {
        autoPrice,
        loanTerm,
        interestRate,
        cashIncentives,
        downPayment,
        tradeInValue,
        amountOwed,
        salesTax,
        fees,
        includeTaxes
      });
      
      setSaleTaxAmount(res.data.saleTaxAmount);
      setUpfrontPayment(res.data.upfrontPayment);
      setTotalLoanAmount(res.data.totalLoanAmount);
      setMonthlyPayment(res.data.monthlyPayment);
      setTotalPayments(res.data.totalPayments);
      setTotalInterest(res.data.totalInterest);
      setTotalCost(res.data.totalCost);
      setResultsCalculated(true); // Set to true when results are calculated
    } catch (error) {
      console.error('Error calculating loan:', error);
    }
  };

  const clearFields = () => {
    setAutoPrice(50000);
    setLoanTerm(60);
    setInterestRate(5);
    setCashIncentives(0);
    setDownPayment(10000);
    setTradeInValue(0);
    setAmountOwed(0);
    setSalesTax(7);
    setFees(2000);
    setIncludeTaxes(false);
    
    // Reset results
    setMonthlyPayment(0);
    setTotalLoanAmount(0);
    setSaleTaxAmount(0);
    setUpfrontPayment(0);
    setTotalPayments(0);
    setTotalInterest(0);
    setTotalCost(0);
    setResultsCalculated(false); // Reset results calculated state
  };

  return (
    <FinancialLayout>
      <div className='flex-1 -ml-96'>
     <div className="max-w-xl bg-white w-72 mx-auto p-4 text-black space-y-3">
  <h1 className="text-base font-bold">Auto Loan Calculator</h1>
  <div className="space-y-4">
    <div>
      <label className="block text-sm font-medium mb-1">Auto Price</label>
      <input type="number" value={autoPrice} onChange={e => setAutoPrice(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Loan Term (months)</label>
      <input type="number" value={loanTerm} onChange={e => setLoanTerm(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Interest Rate (%)</label>
      <input type="number" value={interestRate} onChange={e => setInterest(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Cash Incentives</label>
      <input type="number" value={cashIncentives} onChange={e => setCashIncentives(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Down Payment</label>
      <input type="number" value={downPayment} onChange={e => setDownPayment(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Trade-in Value</label>
      <input type="number" value={tradeInValue} onChange={e => setTradeInValue(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Amount Owed on Trade-in</label>
      <input type="number" value={amountOwed} onChange={e => setAmountOwed(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Sales Tax (%)</label>
      <input type="number" value={salesTax} onChange={e => setSalesTax(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Title, Registration and Other Fees</label>
      <input type="number" value={fees} onChange={e => setFees(+e.target.value)} className="w-full border border-gray-300 rounded p-2" />
    </div>
    <div className="flex items-center gap-2 mt-2">
      <input type="checkbox" checked={includeTaxes} onChange={e => setIncludeTaxes(e.target.checked)} />
      <label className="text-sm">Include taxes and fees in loan</label>
    </div>

    <div className="flex gap-2">
      <button onClick={calculateLoan} className="bg-blue-500 text-white p-2 rounded w-full hover:bg-blue-600">Calculate</button>
      <button onClick={clearFields} className="bg-red-500 text-white p-2 rounded w-full hover:bg-red-600">Clear</button>
    </div>
  </div>
</div>
</div>
    </FinancialLayout>
  );
}