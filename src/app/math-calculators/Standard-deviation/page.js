'use client';
import { useState } from "react";
import MathLayout from '@/components/MathLayout';
export default function StandardDeviationCalculator() {
  const [numbers, setNumbers] = useState("");
  const [stdDev, setStdDev] = useState(null);
  const [method, setMethod] = useState("population");

  async function calculateStandardDeviation() {
    const payload = {
      numbers,
      method
    };
  
    try {
      const res = await fetch('http://localhost:5000/calculate-stddev', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
  
      const data = await res.json();
  
      if (!res.ok) {
        alert(data.error || 'Something went wrong.');
        return;
      }
  
      setStdDev(data.standardDeviation.toFixed(4));
    } catch (err) {
      console.error('API Error:', err);
      alert('Could not connect to backend.');
    }
  }
  
  const StandardClear = () => {
    setNumbers("");
    setStdDev(null);
  }

  return (
    <MathLayout>
      <div className="mr-3  text-black ">
  <div className="w-80 min-w-[300px]  bg-white p-6 rounded-lg shadow-md">
    <h2 className="text-xl font-bold mb-4">Standard Deviation Calculator</h2>
    <input
      type="text"
      className="w-full p-2 border rounded"
      placeholder="Enter numbers, e.g. 10, 20, 30"
      value={numbers}
      onChange={(e) => setNumbers(e.target.value)}
    />
    <div className="mt-4">
      <span className="mr-2">It is a </span>
      <label className="mr-2">
        <input
          type="radio"
          value="population"
          checked={method === "population"}
          onChange={() => setMethod("population")}
        />
        Population 
      </label>
      <label className="ml-4">
        <input
          type="radio"
          value="sample"
          checked={method === "sample"}
          onChange={() => setMethod("sample")}
        />
        Sample 
      </label>
    </div>
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-700"
        onClick={calculateStandardDeviation}
      >
        Calculate
      </button>
      <button
        className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-700"
        onClick={StandardClear}
      >
        Clear
      </button>
    </div>
    {stdDev !== null && (
      <div className="mt-4 p-2 bg-gray-100 rounded">
        <p><strong>Standard Deviation:</strong> {stdDev}</p>
      </div>
    )}
  </div>
</div>

<div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-96  mb-20 max-w-xl">
  <h3 className='font-bold'>Standard Deviation Calculator</h3>

  <h3 className='font-bold'>1. Input Numbers</h3>
  <p>✅ **Sign:** Enter a list of numbers separated by commas (e.g., 10, 20, 30).<br />
    🔹 **Cause:** Incorrect formatting can lead to errors in calculation.<br />
    💡 **Solution:** Ensure numbers are separated by commas and there are no extra spaces.</p>

  <h3 className='font-bold'>2. Population vs. Sample</h3>
  <p>✅ **Sign:** Choose between population and sample standard deviation.<br />
    🔹 **Cause:** Using the wrong method can lead to inaccurate results.<br />
    💡 **Solution:** Use population standard deviation for entire data sets and sample standard deviation for subsets.</p>

  <h3 className='font-bold'>3. Calculation Process</h3>
  <p>✅ **Sign:** Click "Calculate" to get the standard deviation.<br />
    🔹 **Cause:** If no valid numbers are entered, the calculator will return an error.<br />
    💡 **Solution:** Ensure valid numbers are inputted before clicking calculate.</p>

  <h3 className='font-bold'>4. Result Interpretation</h3>
  <p>✅ **Sign:** The result will display the standard deviation rounded to four decimal places.<br />
    🔹 **Cause:** A high standard deviation indicates a wide spread of values, while a low standard deviation indicates values are close to the mean.<br />
    💡 **Solution:** Use the result to assess the variability in your data set.</p>
</div>
    </MathLayout>
  );
}