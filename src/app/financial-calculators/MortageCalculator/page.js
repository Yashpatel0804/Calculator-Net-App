'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';

export default function MortgageCalculator() {
  const [inputs, setInputs] = useState({
    homePrice: 400000,
    downPayment: 20,
    downPaymentUnit: '%',
    loanTerm: 30,
    interestRate: 6.681,
    propertyTax: 1.2,
    propertyTaxUnit: '%',
    homeInsurance: 1500,
    homeInsuranceUnit: '$',
    pmiInsurance: 0,
    pmiInsuranceUnit: '$',
    hoaFee: 0,
    hoaFeeUnit: '$',
    otherCosts: 4000,
    otherCostsUnit: '$',
  });

  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: name.includes('Unit') ? value : parseFloat(value.replace(/[^0-9.]/g, '')) || 0,
    }));
  };

  const handleCalculate = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/mortgage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inputs),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch results');
      }

      const data = await response.json();
      setResults(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Error connecting to server. Please ensure Flask backend is running.');
      setResults(null);
    }
  };

  const handleClear = () => {
    setInputs({
      homePrice: 400000,
      downPayment: 20,
      downPaymentUnit: '%',
      loanTerm: 30,
      interestRate: 6.681,
      propertyTax: 1.2,
      propertyTaxUnit: '%',
      homeInsurance: 1500,
      homeInsuranceUnit: '$',
      pmiInsurance: 0,
      pmiInsuranceUnit: '$',
      hoaFee: 0,
      hoaFeeUnit: '$',
      otherCosts: 4000,
      otherCostsUnit: '$',
    });
    setResults(null);
    setError('');
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="max-w-md mx-auto text-sm bg-white text-black space-y-4 p-4 sm:p-6 mb-8">
          <h1 className="text-lg font-bold">Mortgage Calculator</h1>
          <div className="space-y-3">
            {/* Inputs */}
            <div className="flex flex-col">
              <label className="font-medium mb-1">Home Price</label>
              <input name="homePrice" value={inputs.homePrice} onChange={handleChange} className="w-full px-2 py-1 border border-gray-300 rounded" />
            </div>

            {/* Down Payment */}
            <div className="flex flex-col">
              <label className="font-medium mb-1">Down Payment</label>
              <div className="flex">
                <input name="downPayment" value={inputs.downPayment} onChange={handleChange} className="w-full px-2 py-1 border rounded-l" />
                <select name="downPaymentUnit" value={inputs.downPaymentUnit} onChange={handleChange} className="px-2 py-1 border border-l-0 rounded-r">
                  <option value="%">%</option>
                  <option value="$">$</option>
                </select>
              </div>
            </div>

            {/* Loan Term */}
            <div className="flex flex-col">
              <label className="font-medium mb-1">Loan Term (years)</label>
              <input name="loanTerm" value={inputs.loanTerm} onChange={handleChange} className="w-full px-2 py-1 border border-gray-300 rounded" />
            </div>

            {/* Interest Rate */}
            <div className="flex flex-col">
              <label className="font-medium mb-1">Interest Rate (%)</label>
              <input name="interestRate" value={inputs.interestRate} onChange={handleChange} className="w-full px-2 py-1 border border-gray-300 rounded" />
            </div>

            {/* Property Tax */}
            <div className="flex flex-col">
              <label className="font-medium mb-1">Property Tax</label>
              <div className="flex">
                <input name="propertyTax" value={inputs.propertyTax} onChange={handleChange} className="w-full px-2 py-1 border rounded-l" />
                <select name="propertyTaxUnit" value={inputs.propertyTaxUnit} onChange={handleChange} className="px-2 py-1 border border-l-0 rounded-r">
                  <option value="%">%</option>
                  <option value="$">$</option>
                </select>
              </div>
            </div>

            {/* Other Fields with Units */}
            {[
              ['Home Insurance', 'homeInsurance', 'homeInsuranceUnit'],
              ['PMI Insurance', 'pmiInsurance', 'pmiInsuranceUnit'],
              ['HOA Fee', 'hoaFee', 'hoaFeeUnit'],
              ['Other Costs', 'otherCosts', 'otherCostsUnit'],
            ].map(([label, name, unit]) => (
              <div key={name} className="flex flex-col">
                <label className="block font-medium mb-1">{label}</label>
                <div className="flex">
                  <input name={name} value={inputs[name]} onChange={handleChange} className="w-full px-2 py-1 border rounded-l" />
                  <select name={unit} value={inputs[unit]} onChange={handleChange} className="px-2 py-1 border border-l-0 rounded-r">
                    <option value="%">%</option>
                    <option value="$">$</option>
                  </select>
                </div>
              </div>
            ))}

            {/* Buttons */}
            <div className="flex gap-2">
              <button onClick={handleCalculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
              <button onClick={handleClear} className="bg-gray-400 text-white px-4 py-2 rounded">Clear</button>
            </div>

            {/* Error Message */}
            {error && <div className="text-red-600 text-sm">{error}</div>}
          </div>

          {/* Results */}
          {results && (
            <div className="pt-4 border-t border-gray-300">
              <h2 className="text-lg font-semibold mb-2">Monthly Pay: ${results.monthlyMortgagePayment}</h2>
              <div className="space-y-2">
                <div>
                  <h3 className="font-medium mb-1">Monthly</h3>
                  <p>Mortgage Payment: ${results.monthlyMortgagePayment}</p>
                  <p>Property Tax: ${results.monthlyPropertyTax}</p>
                  <p>Home Insurance: ${results.monthlyInsurance}</p>
                  <p>PMI Insurance: ${results.monthlyPMI}</p>
                  <p>HOA Fee: ${results.monthlyHOA}</p>
                  <p>Other Costs: ${results.monthlyOtherCosts}</p>
                  <p>Total Out-of-Pocket: ${results.totalMonthlyOut}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-1">Total</h3>
                  <p>Mortgage Payment: ${results.totalMortgagePayment}</p>
                  <p>Property Tax: ${(parseFloat(results.monthlyPropertyTax) * results.totalPayments).toFixed(2)}</p>
                  <p>Home Insurance: ${(parseFloat(results.monthlyInsurance) * results.totalPayments).toFixed(2)}</p>
                  <p>PMI Insurance: ${(parseFloat(results.monthlyPMI) * results.totalPayments).toFixed(2)}</p>
                  <p>HOA Fee: ${(parseFloat(results.monthlyHOA) * results.totalPayments).toFixed(2)}</p>
                  <p>Other Costs: ${(parseFloat(results.monthlyOtherCosts) * results.totalPayments).toFixed(2)}</p>
                  <p>Total Out-of-Pocket: ${results.totalOutPocket}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-1">House Price</h3>
                  <p>Loan Amount: ${results.loanAmount}</p>
                  <p>Down Payment: ${results.downPayment}</p>
                  <p>Total of {results.totalPayments} Mortgage Payments: ${results.totalMortgagePayment}</p>
                  <p>Total Interest: ${results.totalInterest}</p>
                  <p>Mortgage Payoff Date: {results.payoffDate}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
