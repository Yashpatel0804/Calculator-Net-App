'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';

export default function HouseAffordabilityCalculator() {
  const [income, setIncome] = useState(120000);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.681);
  const [monthlyDebtPayback, setMonthlyDebtPayback] = useState(0);
  const [downPayment, setDownPayment] = useState(20);
  const [propertyTax, setPropertyTax] = useState(1.5);
  const [hoaFee, setHoaFee] = useState(0);
  const [insurance, setInsurance] = useState(0.5);
  const [dtiRatio, setDtiRatio] = useState('Conventional loan (28/36 rule)');
  const [result, setResult] = useState(null);

  const calculateAffordability = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/affordability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          income,
          loanTerm,
          interestRate,
          monthlyDebtPayback,
          downPayment,
          propertyTax,
          hoaFee,
          insurance,
          dtiRatio,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('API error: ' + error.message);
      console.error(error);
    }
  };

  return (
    <FinancialLayout>
    <div className="p-6 max-w-3xl mx-auto text-black">
      <h1 className="text-2xl font-bold mb-4">House Affordability Calculator</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          calculateAffordability();
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div>
          <label>Annual Household Income ($):</label>
          <input type="number" value={income} onChange={(e) => setIncome(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>Loan Term (years):</label>
          <input type="number" value={loanTerm} onChange={(e) => setLoanTerm(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>Interest Rate (%):</label>
          <input type="number" step="0.01" value={interestRate} onChange={(e) => setInterestRate(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>Monthly Debt Payback ($):</label>
          <input type="number" value={monthlyDebtPayback} onChange={(e) => setMonthlyDebtPayback(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>Down Payment (%):</label>
          <input type="number" value={downPayment} onChange={(e) => setDownPayment(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>Property Tax (%):</label>
          <input type="number" value={propertyTax} onChange={(e) => setPropertyTax(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>HOA Fee (%):</label>
          <input type="number" value={hoaFee} onChange={(e) => setHoaFee(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label>Home Insurance (%):</label>
          <input type="number" value={insurance} onChange={(e) => setInsurance(+e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div className="md:col-span-2">
          <label>DTI Rule:</label>
          <select value={dtiRatio} onChange={(e) => setDtiRatio(e.target.value)} className="w-full p-2 border rounded">
            <option>Conventional loan (28/36 rule)</option>
            <option>FHA loan (31/43 rule)</option>
            <option>VA loan (41 rule)</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button type="submit" className="bg-blue-600 text-white p-3 rounded w-full">Calculate</button>
        </div>
      </form>

      {result && (
        <div className="mt-6 bg-gray-100 p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Results</h2>
          <p><strong>House Price:</strong> ${result.housePrice}</p>
          <p><strong>Loan Amount:</strong> ${result.loanAmount}</p>
          <p><strong>Down Payment:</strong> ${result.downPaymentAmount}</p>
          <p><strong>Closing Cost:</strong> ${result.closingCost}</p>
          <p><strong>Total One-time Payment:</strong> ${result.totalOneTimePayment}</p>
          <p><strong>Monthly Mortgage:</strong> ${result.monthlyMortgage}</p>
          <p><strong>Property Tax (Annual):</strong> ${result.propertyTaxAnnual}</p>
          <p><strong>HOA Fee (Annual):</strong> ${result.hoaAnnual}</p>
          <p><strong>Insurance (Annual):</strong> ${result.insuranceAnnual}</p>
          <p><strong>Maintenance (Annual):</strong> ${result.maintenanceAnnual}</p>
          <p><strong>Total Monthly Cost:</strong> ${result.totalMonthlyCost}</p>
        </div>
      )}
    </div>
    </FinancialLayout>
  );
}
