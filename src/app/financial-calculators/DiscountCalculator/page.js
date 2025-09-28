'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
export default function DiscountCalculator() {
  const [price, setPrice] = useState('59.99');
  const [discount, setDiscount] = useState('15');
  const [discountType, setDiscountType] = useState('percent');
  const [finalPrice, setFinalPrice] = useState('');
  const [amountSaved, setAmountSaved] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
 const calculateDiscount = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/discount', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        price: parseFloat(price),
        discount: parseFloat(discount),
        discountType
      })
    });

    if (!response.ok) {
      throw new Error('Failed to calculate discount');
    }

    const data = await response.json();
    setFinalPrice(data.finalPrice.toFixed(2));
    setAmountSaved(data.amountSaved.toFixed(2));
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to calculate discount. Please try again.');
  }
};

  const clearFields = () => {
    setPrice('');
    setDiscount('');
    setFinalPrice('');
    setAmountSaved('');
  };

  return (
    <FinancialLayout>
    <div className="flex-1 -ml-96">
    <div className="max-w-md mx-auto bg-white text-black w-80  p-4  rounded shadow-md text-sm font-sans">
     <h2 className="text-lg font-semibold mb-4">Discount Calculator
     <button
                    onClick={() => setIsModalOpen(true)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <Info className="w-5 h-5" />
                  </button>
     </h2>

      <div className="grid gap-3">
        <label className="block">
          Price before discount
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border p-1 w-full mt-1"
            placeholder="$"
          />
        </label>

        <label className="block">
          Discount
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="border p-1 w-full mt-1"
            placeholder={discountType === 'percent' ? '%' : '$'}
          />
        </label>

        <label className="block">
          Price after discount
          <input
            type="text"
            value={finalPrice ? `$${finalPrice}` : ''}
            readOnly
            className="border p-1 w-full mt-1 bg-gray-100"
          />
        </label>

        <label className="block">
          You saved
          <input
            type="text"
            value={amountSaved ? `$${amountSaved}` : ''}
            readOnly
            className="border p-1 w-full mt-1 bg-gray-100"
          />
        </label>

        <div className="mt-2">
          <p className="mb-1">Discount type</p>
          <label className="mr-4">
            <input
              type="radio"
              name="discountType"
              value="percent"
              checked={discountType === 'percent'}
              onChange={() => setDiscountType('percent')}
              className="mr-1"
            />
            Percent off
          </label>
          <label>
            <input
              type="radio"
              name="discountType"
              value="fixed"
              checked={discountType === 'fixed'}
              onChange={() => setDiscountType('fixed')}
              className="mr-1"
            />
            Fixed amount off
          </label>
        </div>

        <div className="flex mt-3 gap-2">
          <button
            onClick={calculateDiscount}
            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
          >
            Calculate
          </button>
          <button
            onClick={clearFields}
            className="bg-gray-400 text-white px-4 py-1 rounded hover:bg-gray-500"
          >
            Clear
          </button>
        </div>
        {finalPrice && amountSaved && (
        <div className="mb-3">
          <p>
            With original price <strong>${parseFloat(price).toFixed(2)}</strong> and{' '}
            {discountType === 'percent' ? `${discount}%` : `$${discount}`} discount,
          </p>
          <p className="text-green-700 font-bold">
            Price after discount: ${finalPrice}
          </p>
          <p className="text-green-600 font-bold">You saved: ${amountSaved}</p>
        </div>
      )}
      </div>
      </div>
    </div>
    <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
              <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
              <div className="fixed inset-0 flex items-center justify-center p-4">
                <Dialog.Panel className="bg-white text-black rounded-lg p-6 max-w-sm w-full">
                  <Dialog.Title className="text-lg font-semibold mb-2">How to Use Exponent Calculator</Dialog.Title>
                  <ul className="list-disc pl-5 space-y-2 text-sm">
        <li>Enter the original price of the product or service.</li>
        <li>Choose the discount type: "Percent off" or "Fixed amount off".</li>
        <li>Enter the discount value:
          <ul className="list-disc pl-5 mt-1">
            <li>If "Percent off" is selected, input a percentage (e.g., 15).</li>
            <li>If "Fixed amount off" is selected, input the amount in dollars (e.g., 10).</li>
          </ul>
        </li>
        <li>Click "Calculate" to see the discounted price and amount saved.</li>
        <li>Use the "Clear" button to reset all fields.</li>
      </ul>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
                  >
                    Close
                  </button>
                </Dialog.Panel>
              </div>
            </Dialog>
    </FinancialLayout>
  );
}