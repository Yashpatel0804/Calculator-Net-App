'use client';
import { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import MathLayout from '@/components/MathLayout';

export default function StatisticsCalculator() {
  const [input, setInput] = useState('');
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    setError('');
    try {
      const res = await fetch('http://localhost:5000/statistics-calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ numbers: input }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStats(null);
        setError(data.error || 'An error occurred');
        return;
      }

      setStats(data);
    } catch (err) {
      setError('Server error. Make sure the backend is running.');
      setStats(null);
    }
  };

  const handleClear = () => {
    setInput('');
    setStats(null);
  };

  return (
    <MathLayout>
      <div className='flex-1 -ml-12'>
    <div className="max-w-2xl bg-white rounded text-black w-80 mx-auto p-4 space-y-4">
      <h2 className="text-2xl font-bold mb-4">Statistics Calculator</h2>
     
        <textarea
          className="w-full border p-1 rounded"
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter numbers separated by commas"
        />
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <button onClick={handleCalculate} className="bg-blue-600 hover:bg-blue-700 flex-1 text-white py-1 px-3 rounded">Calculate</button>
          <button className="hover:bg-red-700 bg-red-500 flex-1 text-white py-1 px-3 rounded" variant="secondary" onClick={handleClear}>Clear</button>
        </div>
        {stats && (
          <div className="mt-4 text-sm">
            <table className="w-full text-left border mt-4">
              <tbody>
                {Object.entries(stats).map(([key, value]) => (
                  <tr key={key} className="border-b">
                    <td className="p-1 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</td>
                    <td className="p-1">{Array.isArray(value) ? value.join(', ') : value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>

    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
      <h2 className='font-bold'>What is Statistics calculator?</h2>
      <p>A Statistics Calculator is a tool used to compute various statistical measures from a set of numbers. </p>
      <p> It helps analyze data and summarize it with meaningful information. These calculators are especially useful in math, science, business, and social sciences.</p>
      <p className='font-bold'>Common statistics calculated include:</p>
      <li>Mean (Average):The sum of all values divided by the number of values.</li>
      <li>Median:The middle value when the numbers are arranged in order.</li>
      <li>Mode:The number(s) that appear most frequently.</li>
      <li>Range:The difference between the highest and lowest values.</li>
      <li>Standard Deviation:A measure of how spread out the numbers are from the mean.</li>
      <li>Variance:The square of the standard deviation.</li>
      <li>Sum:The total of all the values.</li>
      <li>Count:he number of values in the dataset.</li>
      <li>Min and Max:The smallest and largest values.</li>
      <h2 className='font-bold'>What is Geometric calculator?</h2>
      <p>The Geometric Mean of a set of n positive numbers is the n-th root of the product of all the numbers.</p>
      <p className='font-bold'>When to use:</p>
      <li>Average growth rate (like compound interest)</li>
      <li>Multiplicative data (like ratios or proportions)</li>
      <li>When no value should dominate the average too much </li>
    </div>
    </MathLayout>
  );
}