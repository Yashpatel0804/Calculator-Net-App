'use client';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import { useState } from "react";
import FinancialLayout from '@/components/FinancialLayout';

export default function RentVsBuyCalculator() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    home_price: 500000,
    down_payment_pct: 20,
    interest_rate: 6.622,
    loan_term: 30,
    property_tax_pct: 1.5,
    maintenance_pct: 1.5,
    appreciation_pct: 3,
    insurance: 2500,
    rent: 3000,
    rent_increase: 3,
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: parseFloat(e.target.value) });
  };

  const handleCalculate = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/rent-vs-buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Calculation error:", error);
    }
  };

  const handleClear = () => {
    setForm({
      home_price: '',
      down_payment_pct: '',
      interest_rate: '',
      loan_term: '',
      property_tax_pct: '',
      maintenance_pct: '',
      appreciation_pct: '',
      insurance: '',
      rent: '',
      rent_increase: '',
    });
    setResult(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const InputField = ({ label, name, suffix, placeholder }) => (
    <div>
      <label className="block text-sm font-medium">{label}</label>
      <div className="flex items-center">
        <input
          type="number"
          name={name}
          placeholder={placeholder}
          value={form[name]}
          onChange={handleChange}
          className="w-full p-2 border rounded text-sm"
        />
        <span className="ml-2 text-sm font-medium">{suffix}</span>
      </div>
    </div>
  );

  return (
    <FinancialLayout>
      <div className="flex flex-col md:flex-row -ml-12">
        <div className="max-w-md mx-auto mb-8 bg-white rounded shadow p-4 space-y-6 text-black">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Rent vs. Buy Calculator
              <button onClick={() => setIsModalOpen(true)}>
                <Info className="w-5 h-5 text-red-500 ml-1" />
              </button>
            </h2>
          </div>

          {/* Home Purchase */}
          <div>
            <div className="bg-blue-900 text-white text-sm font-bold px-3 py-1 rounded-t">Home Purchase</div>
            <div className="space-y-3 bg-gray-100 p-4 rounded-b">
              <InputField label="Home price" name="home_price" suffix="$" placeholder="500000" />
              <InputField label="Down payment" name="down_payment_pct" suffix="%" placeholder="20" />
              <InputField label="Interest rate" name="interest_rate" suffix="%" placeholder="6.622" />
              <InputField label="Loan term" name="loan_term" suffix="years" placeholder="30" />
              <InputField label="Property tax" name="property_tax_pct" suffix="% / year" placeholder="1.5" />
              <InputField label="Maintenance cost" name="maintenance_pct" suffix="% / year" placeholder="1.5" />
              <InputField label="Home value appreciation" name="appreciation_pct" suffix="% / year" placeholder="3" />
              <InputField label="Home insurance" name="insurance" suffix="$ / year" placeholder="2500" />
            </div>
          </div>

          {/* Home Rent */}
          <div>
            <div className="bg-blue-900 text-white text-sm font-bold px-3 py-1 rounded-t">Home Rent</div>
            <div className="space-y-3 bg-gray-100 p-4 rounded-b">
              <InputField label="Monthly rental fee" name="rent" suffix="$" placeholder="3000" />
              <InputField label="Rental fee increase" name="rent_increase" suffix="% / year" placeholder="3" />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button onClick={handleCalculate} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
              Calculate
            </button>
            <button onClick={handleClear} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
              Clear
            </button>
            <button onClick={handlePrint} className="text-blue-600 text-sm px-4 py-2 rounded">
              Print
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="bg-green-100 p-4 rounded">
              <p><strong>Total Buying Cost:</strong> ${result.total_buy_cost}</p>
              <p><strong>Total Renting Cost:</strong> ${result.total_rent_cost}</p>
              <p><strong>Recommended Option:</strong> {result.recommendation}</p>
            </div>
          )}
        </div>

        {/* Modal Dialog */}
        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-md w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">
                How to Use the Rent vs. Buy Calculator
              </Dialog.Title>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Enter your home price and rent details.</li>
                <li>Fill in your mortgage, tax, insurance, and maintenance info.</li>
                <li>Click "Calculate" to compare total costs over 5 years.</li>
              </ul>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </FinancialLayout>
  );
}
