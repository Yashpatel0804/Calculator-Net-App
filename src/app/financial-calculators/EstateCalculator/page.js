'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function EstateCalculator() {
  // Define assets fields
  const fields = [
    { key: "realEstate", label: "Residence & Other Real Estate" },
    { key: "investments", label: "Stocks, Bonds, and Other Investments" },
    { key: "savings", label: "Savings, CDs, and Checking Account Balance" },
    { key: "vehicles", label: "Vehicles, Boats, and Other Properties" },
    { key: "retirement", label: "Retirement Plans" },
    { key: "insurance", label: "Life Insurance Benefit" },
    { key: "otherAssets", label: "Other Assets" },
  ];

  // Define liabilities fields
  const liabilities = [
    { key: "debts", label: "Debts (mortgages, loan, credit cards, etc)" },
    { key: "funeral", label: "Funeral, Administration, and Claims Expenses" },
    { key: "charity", label: "Charitable Contributions" },
    { key: "estateTaxes", label: "State Inheritance or Estate Taxes" },
  ];

  const [values, setValues] = useState({
    realEstate: 0,
    investments: 0,
    savings: 0,
    vehicles: 0,
    retirement: 0,
    insurance: 0,
    otherAssets: 0,
    debts: 0,
    funeral: 0,
    charity: 0,
    estateTaxes: 0,
    gifted: 0,
  });

  const [netEstate, setNetEstate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const handleChange = (key, value) => {
    setValues({ ...values, [key]: parseFloat(value) || 0 });
  };

const calculate = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/estate-calc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    const data = await response.json();
    setNetEstate(data.netEstateValue);
  } catch (error) {
    console.error('Error:', error);
  }
};


  const clearForm = () => {
    setValues({
      realEstate: 0,
      investments: 0,
      savings: 0,
      vehicles: 0,
      retirement: 0,
      insurance: 0,
      otherAssets: 0,
      debts: 0,
      funeral: 0,
      charity: 0,
      estateTaxes: 0,
      gifted: 0,
    });
    setNetEstate(null);
  };

  const printPage = () => {
    window.print();
  };

  return (
    <FinancialLayout>
      <div className='flex -ml-12'>
        <div className="max-w-xl mx-auto w-80 text-black p-6 font-sans bg-white shadow-md rounded-lg">
          <h2 className="text-lg font-bold mb-2 border-b pb-2">
            Assets
            <button onClick={() => setIsModalOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>
          <div className="space-y-4">
            {fields.map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium mb-1">{field.label}</label>
                <input
                  type="number"
                  value={values[field.key]}
                  onChange={e => handleChange(field.key, e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
            ))}
          </div>

          <h2 className="text-lg font-bold mt-8 mb-4 border-b pb-2">Liability, Costs, and Deductions</h2>
          <div className="space-y-4">
            {liabilities.map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium mb-1">{field.label}</label>
                <input
                  type="number"
                  value={values[field.key]}
                  onChange={e => handleChange(field.key, e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
            ))}
          </div>

          <h2 className="text-lg font-bold mt-8 mb-4 border-b pb-2">Lifetime Gifted Amount</h2>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Total amount you've gifted tax free in your lifetime</label>
            <input
              type="number"
              value={values.gifted}
              onChange={e => handleChange("gifted", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>

          <div className="flex space-x-4 mb-6">
            <button
              onClick={calculate}
              className="bg-blue-500 text-white py-2 px-4 rounded shadow hover:bg-blue-600 transition"
            >
              Calculate
            </button>
            <button
              onClick={() => {
                setShowDialog(true);
                clearForm();
              }}
              className="bg-red-500 text-white py-2 px-4 rounded shadow hover:bg-red-600 transition"
            >
              Clear
            </button>
            <button
              onClick={printPage}
              className="text-blue-600 py-2 px-4 transition"
            >
              Print
            </button>
          </div>

          {netEstate !== null && (
            <div className="text-xl font-bold mt-4">
              Net Estate Value: ${netEstate.toLocaleString()}
            </div>
          )}

          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center ">
              <Dialog.Panel className="bg-white text-black rounded-lg p-4 max-w-md w-full">
                <Dialog.Title className="text-lg font-semibold mb-2">
                  How to Use Present Value of Periodical Deposits
                </Dialog.Title>
                <ul className="list-disc pl-5 mt-6 text-sm text-gray-700">
                  <li>Enter the value of all your assets, including real estate, investments, savings, retirement accounts, and life insurance benefits.</li>
                  <li>Provide details for liabilities such as debts, funeral expenses, charitable contributions, and any applicable estate or inheritance taxes.</li>
                  <li>Include any amount you've gifted tax-free during your lifetime under the "Lifetime Gifted Amount" section.</li>
                  <li>Click <strong>Calculate</strong> to determine your net estate value after deductions.</li>
                  <li>Use the <strong>Clear</strong> button to reset all input fields. A confirmation dialog will ensure you don’t clear data accidentally.</li>
                  <li>Click <strong>Print</strong> to generate a printable version of your estate calculation for your records or consultation.</li>
                </ul>

                <button onClick={() => setIsModalOpen(false)} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                  Close
                </button>
              </Dialog.Panel>
            </div>
          </Dialog>
        </div>
      </div>
    </FinancialLayout>
  );
}
