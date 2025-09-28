// pages/paycheck-calculator.tsx
'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function PaycheckCalculator() {
  const [salary, setSalary] = useState(80000);
  const [payFrequency, setPayFrequency] = useState('Bi-weekly');
  const [pretax, setPretax] = useState(6000);
  const [deductions, setDeductions] = useState(0);
  const [itemized, setItemized] = useState(0);
  const [stateTaxRate, setStateTaxRate] = useState(0);
  const [cityTaxRate, setCityTaxRate] = useState(0);
  const [grossPay, setGrossPay] = useState(0);
  const [finalPay, setFinalPay] = useState(0);
  const [results, setResults] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);


  const calculate = async () => {
  const response = await fetch('http://localhost:5000/api/paycheck', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      salary,
      payFrequency,
      pretax,
      deductions,
      itemized,
      stateTaxRate,
      cityTaxRate,
    }),
  });

  const data = await response.json();
  setResults(data);
  setGrossPay(data.gross);
  setFinalPay(data.finalCheck);
};


  return (
    <FinancialLayout>
        <div className='flex -ml-12'>
    <div className="max-w-xl text-black w-80 bg-white mx-auto p-6">
      <h2 className="text-lg font-bold mb-4">2025 Paycheck Calculator
      <button onClick={() => setIsModalOpen(true)} className="ml-1">
            <Info className="w-5 h-5 text-red-500" />
         </button>
      </h2>

      <div className="space-y-4">
        <div>
          <label>Your job income (annual)</label>
          <input type="number" value={salary} onChange={e => setSalary(+e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label>Pay frequency</label>
          <select value={payFrequency} onChange={e => setPayFrequency(e.target.value)} className="w-full border p-2 rounded">
            <option value="Bi-weekly">Bi-weekly</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>

        <div>
          <label>Pretax deductions (401k, HSA, etc.)</label>
          <input type="number" value={pretax} onChange={e => setPretax(+e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label>Deductions not withheld (student loan interest, etc.)</label>
          <input type="number" value={deductions} onChange={e => setDeductions(+e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label>Itemized deductions</label>
          <input type="number" value={itemized} onChange={e => setItemized(+e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label>State income tax rate (%)</label>
          <input type="number" value={stateTaxRate} onChange={e => setStateTaxRate(+e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label>City income tax rate (%)</label>
          <input type="number" value={cityTaxRate} onChange={e => setCityTaxRate(+e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div className=" flex gap-2">
  <button onClick={calculate} className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded">
    Calculate
  </button>
  <button onClick={() => {
    setSalary(80000);
    setPayFrequency('Bi-weekly');
    setPretax(6000);
    setDeductions(0);
    setItemized(0);
    setStateTaxRate(0);
    setCityTaxRate(0);
    setResults(null);
  }} className="bg-red-500 hover:bg-red-600 text-white py-2 ml-4 px-4 rounded">
    Clear
  </button>
  
  <button onClick={() => window.print()} className="text-blue-600 ml-5 underline  self-center">
    Print
  </button>
</div>

      </div>

      {results && (
        <div className="mt-8 border-t pt-4">
          <h3 className="text-lg font-semibold mb-2">Bi-weekly Paycheck Based on ${salary}/year</h3>
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><td>Gross Pay</td><td>${results.gross.toFixed(2)}</td></tr>
              <tr><td>Federal Income Tax</td><td>${results.federalTax}</td></tr>
              <tr><td>Social Security Tax</td><td>${results.ssTax}</td></tr>
              <tr><td>Medicare Tax</td><td>${results.medicare}</td></tr>
              <tr><td>State Income Tax</td><td>${results.stateTax}</td></tr>
              <tr><td>City Income Tax</td><td>${results.cityTax}</td></tr>
              <tr><td>Deductions withheld</td><td>${results.pretaxDeduct}</td></tr>
              <tr className="font-bold"><td>Final Pay Check</td><td>${results.finalCheck}</td></tr>
            </tbody>
          </table>
          <h3 className="mt-6 font-semibold">W-4 Step 3: Claim Dependents</h3>
<table className="w-full text-sm border-collapse mb-4">
  <tbody>
    <tr>
      <td className="pr-2">Qualifying children under 17:</td>
      <td>$0</td>
    </tr>
    <tr>
      <td>Other dependents:</td>
      <td>$0</td>
    </tr>
    <tr className="font-bold">
      <td>Total:</td>
      <td>$0</td>
    </tr>
  </tbody>
</table>

<h3 className="font-semibold">W-4 Step 4: Other Adjustments</h3>
<table className="w-full text-sm border-collapse">
  <tbody>
    <tr>
      <td className="pr-2">(a) Other income (not from jobs):</td>
      <td>$0</td>
    </tr>
    <tr>
      <td>(b) Deductions:</td>
      <td>${(deductions + itemized).toFixed(2)}</td>
    </tr>
    <tr>
      <td>(c) Extra withholding per period:</td>
      <td>$0.00</td>
    </tr>
  </tbody>
</table>

<Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
                      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
                      <div className="fixed inset-0 flex items-center justify-center ">
                        <Dialog.Panel className="bg-white text-black rounded-lg p-4 max-w-md w-full">
                          <Dialog.Title className="text-lg font-semibold mb-2">
                            How to Use Present Value of Periodical Deposits
                          </Dialog.Title>
                          <Dialog.Title>How to Use the Paycheck Calculator</Dialog.Title>
<ul className="list-disc pl-5 mt-6 text-sm text-gray-700">
  <li>Enter your **gross salary or hourly wage**, along with the number of hours worked per week and pay frequency (e.g., weekly, bi-weekly, monthly).</li>
  <li>Specify your **filing status** (Single, Married, etc.) and the number of dependents you claim.</li>
  <li>Include any **pre-tax deductions** such as health insurance, retirement contributions (e.g., 401(k), IRA), or flexible spending accounts.</li>
  <li>Enter any **post-tax deductions** like wage garnishments or voluntary contributions.</li>
  <li>Select your **state** to apply the correct state income tax rates and withholdings.</li>
  <li>Click <strong>Calculate</strong> to view your estimated take-home pay after taxes and deductions.</li>
  <li>Use the <strong>Clear</strong> button to reset all fields. A confirmation message will ensure you don't lose entered data accidentally.</li>
  <li>Click <strong>Print</strong> to create a printable version of your paycheck summary for personal or HR use.</li>
</ul>


                          <button onClick={() => setIsModalOpen(false)} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                            Close
                          </button>
                        </Dialog.Panel>
                      </div>
                    </Dialog>

        </div>
      )}
    </div>
    </div>
    </FinancialLayout>
  );
}