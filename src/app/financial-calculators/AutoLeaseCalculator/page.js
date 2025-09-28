'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import axios from 'axios';

export default function LeaseVsBuyCalculator() {
    const [inputs, setInputs] = useState({
      autoPrice: 50000,
      leaseTerm: 36,
      moneyFactor: 0.00208,
      downPayment: 10000,
      tradeIn: 0,
      salesTax: 7,
      residualValue: 24000,
    });
  
    const [results, setResults] = useState(null);
  
    const handleChange = (e) => {
      setInputs({
        ...inputs,
        [e.target.name]: parseFloat(e.target.value.replace(/[^0-9.]/g, '')) || 0,
      });
    };
  
    const calculate = async () => {
      try {
        const res = await axios.post('http://localhost:5000/calculate_lease_vs_buy', inputs);
        setResults(res.data);
      } catch (error) {
        console.error('Error calculating lease vs buy:', error);
      }
    };
  

  return (
  <FinancialLayout>
  <div className="flex -ml-12">
    <div className="flex gap-8 text-black bg-white text-sm">
      <div className="space-y-4 w-72  p-4  rounded">    

    <h1 className="text-lg font-bold mb-4">Auto Lease Calculator</h1>
    <div className="space-y-3">
      {[
        ['Auto Price', 'autoPrice'],
        ['Lease Term (months)', 'leaseTerm'],
        ['Money Factor', 'moneyFactor'],
        ['Down Payment', 'downPayment'],
        ['Trade-in Value', 'tradeIn'],
        ['Sales Tax (%)', 'salesTax'],
        ['Residual Value', 'residualValue'],
      ].map(([label, name]) => (
        <div key={name}>
          <label className="block text-sm font-medium mb-1">{label}</label>
          <input
            name={name}
            value={inputs[name]}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      ))}
    </div>

    <div className="flex justify-between mt-6 gap-2">
      <button
        onClick={calculate}
        className="bg-blue-500 flex-1 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Calculate
      </button>
      <button
        onClick={() => setResults(null)}
        className="bg-red-500 text-white px-4 py-2 flex-1 hover:bg-red-600 rounded"
      >
        Clear
      </button>
    </div>
    </div>


      {results && (
        <div className="mt-6 bg-white p-4 shadow rounded space-y-4">
          <h2 className="text-lg font-bold">Monthly Lease Payment: ${results.lease.monthlyPayment}</h2>
          <div className="grid grid-cols-2 mb-4 gap-4 text-sm">
            <div>
              <h3 className="font-semibold mb-1">Lease Details</h3>
              <p>Monthly Depreciation: ${results.lease.depreciation}</p>
              <p>Monthly Interest: ${results.lease.interest}</p>
              <p>Monthly Tax: ${results.lease.tax}</p>
              <p>Money Factor Equivalent APR: {results.lease.apr}%</p>
              <p>Down Payment: ${inputs.downPayment.toFixed(2)}</p>
              <p>Upfront Tax: ${results.lease.upfrontTax}</p>
              <p>Total {inputs.leaseTerm} Lease Payments: ${results.lease.totalLeasePayments}</p>
              <p>Total Cost to Own After Lease Ends: ${results.lease.totalCost}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Buy Details</h3>
              <p>Monthly Payment: ${results.buy.monthlyPayment}</p>
              <p>Sales Tax: ${results.buy.salesTax}</p>
              <p>Upfront Payment: ${results.buy.upfrontPayment}</p>
              <p>Total Loan Amount: ${results.buy.loanAmount}</p>
              <p>Total of {inputs.leaseTerm} Loan Payments: ${results.buy.totalLoanPayments}</p>
              <p>Total Loan Interest: ${results.buy.loanInterest}</p>
              <p>Total Cost to Own: ${results.buy.totalCost}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
    </FinancialLayout>
  );
}