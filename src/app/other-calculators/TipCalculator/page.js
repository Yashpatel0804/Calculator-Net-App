"use client";

import { useState } from "react";
import Otherlayout from '@/components/OtherLayout';

export default function TipCalculator() {
  const [bill, setBill] = useState("");
  const [tipPercentage, setTipPercentage] = useState(15);
  const [numPeople, setNumPeople] = useState(1);
  const [tipAmount, setTipAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [amountPerPerson, setAmountPerPerson] = useState(0);
  const [error, setError] = useState("");

  const calculateTip = async () => {
    setError("");
    const billAmount = parseFloat(bill);

    if (!billAmount || billAmount <= 0 || numPeople <= 0) {
      setError("Please enter valid values.");
      setTipAmount(0);
      setTotalAmount(0);
      setAmountPerPerson(0);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/calculate-tip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bill: billAmount,
          tipPercentage,
          numPeople
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setTipAmount(data.tipAmount);
        setTotalAmount(data.totalAmount);
        setAmountPerPerson(data.amountPerPerson);
      } else {
        setError(data.error || "Failed to calculate tip");
      }
    } catch (err) {
      setError("API connection error.");
    }
  };

  const clearInputs = () => {
    setBill("");
    setTipPercentage(15);
    setTipAmount(0);
    setTotalAmount(0);
    setNumPeople(1);
    setAmountPerPerson(0);
  };

  return (
    <Otherlayout>
      <div className="flex-1 ml-10">
      <div className="max-w-md w-72  mx-auto p-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-xl font-bold mb-4">Tip Calculator</h2>
        
        {/* Input Fields */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-gray-700">Bill Amount ($)</label>
            <input
              type="number"
              className="w-full p-2 border rounded-lg"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700">Tip Percentage</label>
            <select
              className="w-full p-2 border rounded-lg"
              value={tipPercentage}
              onChange={(e) => setTipPercentage(Number(e.target.value))}
            >
              {[5, 10, 12, 14, 15, 20, 25, 30, 50].map((percent) => (
                <option key={percent} value={percent}>{percent}%</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-700">Number of People</label>
            <input
              type="number"
              className="w-full p-2 border rounded-lg"
              value={numPeople}
              min="1"
              onChange={(e) => setNumPeople(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2 mt-4">
          <button
            onClick={calculateTip}
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={clearInputs}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
          >
            Clear
          </button>
        </div>

        {/* Results */}
        {tipAmount > 0 && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <p><strong>Tip Amount:</strong> ${tipAmount}</p>
            <p><strong>Total Bill:</strong> ${totalAmount}</p>
            <p><strong>Amount Per Person:</strong> ${amountPerPerson}</p>
          </div>
        )}
      </div>

     
        
      {/* Shared Bill Tip Calculator */}
      <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg mt-6">
        <h2 className="text-xl font-bold mb-4">Shared Bill Tip Calculator</h2>
        
        {/* Input Fields */}
        <div className=" grid grid-cols-1 gap-4">
          <div>
            <label className="block text-gray-700">Bill Amount ($)</label>
            <input
              type="number"
              className="w-full p-2 border rounded-lg"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700">Tip Percentage</label>
            <select
              className="w-full p-2 border rounded-lg"
              value={tipPercentage}
              onChange={(e) => setTipPercentage(Number(e.target.value))}
            >
              {[5, 10, 12, 14, 15, 20, 25, 30, 50].map((percent) => (
                <option key={percent} value={percent}>{percent}%</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-700">Number of People</label>
            <input
              type="number"
              className="w-full p-2 border rounded-lg"
              value={numPeople}
              min="1"
              onChange={(e) => setNumPeople(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2 mt-4">
          <button
            onClick={calculateTip}
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={clearInputs}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
          >
            Clear
          </button>
        </div>

        {/* Results */}
        {tipAmount > 0 && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <p><strong>Tip Amount:</strong> ${tipAmount}</p>
            <p><strong>Total Bill:</strong> ${totalAmount}</p>
            <p><strong>Amount Per Person:</strong> ${amountPerPerson}</p>
          </div>
        )}
      </div>
      </div>

       {/* Content of tip calculator */}
       <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96 ml-4 mb-10 mx-auto max-w-xl">
  <h3 className='font-bold'>Tip Calculator</h3>
  <p>✅ **Purpose:** The Tip Calculator helps you calculate the tip amount based on your bill and the percentage you wish to tip.<br />
    🔹 **Use Case:** Ideal for dining out, group outings, or any situation where tipping is customary.<br />
    💡 **Application:** Enter the bill amount, select the tip percentage, and specify the number of people sharing the bill.</p>

  <h3 className='font-bold'>1. Input Fields</h3>
  <p>✅ **Bill Amount ($):** Enter the total amount of your bill.<br />
    🔹 **Cause:** This is the base amount on which the tip will be calculated.<br />
    💡 **Solution:** Ensure the amount is entered correctly to get an accurate tip calculation.</p>
  
  <p>✅ **Tip Percentage:** Select the percentage of the bill you wish to tip.<br />
    🔹 **Cause:** Different establishments may have different tipping norms.<br />
    💡 **Solution:** Choose a percentage that reflects your satisfaction with the service.</p>
  
  <p>✅ **Number of People:** Enter how many people will share the bill.<br />
    🔹 **Cause:** This affects how much each person will pay.<br />
    💡 **Solution:** Make sure to enter the correct number of people to split the total bill accurately.</p>

  <h3 className='font-bold'>2. Calculation Process</h3>
  <p>✅ **Calculate Button:** Click this button to compute the tip amount, total bill, and amount per person.<br />
    🔹 **Cause:** The calculator will process the inputs and provide the results.<br />
    💡 **Solution:** Ensure all fields are filled out correctly before clicking calculate.</p>

  <h3 className='font-bold'>3. Results</h3>
  <p>✅ **Tip Amount:** Displays the calculated tip based on the bill and selected percentage.<br />
    🔹 **Cause:** This is the amount you should leave as a tip.<br />
    💡 **Solution:** Use this amount to determine how much cash or card to leave for the service.</p>
  
  <p>✅ **Total Bill:** Shows the total amount including the tip.<br />
    🔹 **Cause:** This is the final amount you will pay.<br />
    💡 **Solution:** Check this amount to ensure it matches your expectations.</p>
  
  <p>✅ **Amount Per Person:** Displays how much each person needs to pay if the bill is shared.<br />
    🔹 **Cause:** This helps in splitting the bill fairly among all diners.<br />
    💡 **Solution:** Use this amount to collect payments from each person.</p>
</div>
    </Otherlayout>
  );
}