// components/MeanMedianModeCalculator.js
'use client';
import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';
import MathLayout from '@/components/MathLayout';

const MeanMedianModeCalculator = () => {
  const [input, setInput] = useState('');
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/stats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ numbers: input }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setStats(data);
      setError('');
    } catch (err) {
      setError(err.message);
      setStats(null);
    }
  };

  const handleClear = () => {
    setInput('');
    setStats(null);
    setError('');
  };

  return (
    <MathLayout>
      <div className='flex-1 -ml-12'>
    <div className="max-w-2xl bg-white rounded w-72 text-black mx-auto p-4 space-y-4">
      <h2 className="text-lg font-bold">Mean, Median, Mode Calculator</h2>
      <textarea
        className="w-full border p-2 rounded"
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter numbers separated by commas"
      />
      <div className="flex gap-2 mt-2">
        <button onClick={handleCalculate} className="bg-blue-500 flex-1 text-white p-2 rounded">Calculate</button>
        <button onClick={handleClear} className="bg-red-500 text-white flex-1 p-2 rounded">Clear</button>
      </div>
      {stats && (
        <div className="mt-4 text-sm">
          <table className="w-full text-left border mt-4">
            <tbody>
              {Object.entries(stats).map(([key, value]) => (
                <tr key={key} className="border-b">
                  <td className="p-1 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</td>
                  <td className="p-1">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 -ml-0   mt-4 mx-auto max-w-xl">
    <h2 className='font-bold'>Example:</h2>
    <li>Mean: (3 + 7 + 7 + 2 + 5) / 5 = 24 / 5 = 4.8</li>
    <li>Median: Ordered dataset: 2, 3, 5, 7, 7 → Median = 5</li>
    <li>Mode: The number 7 appears most frequently → Mode = 7</li>
    </div>
    </div>

    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
      <h2 className='font-bold'>What is Mean Median Mode calculator?</h2>
      <p>A Mean, Median, and Mode calculator is a tool used to find the three central tendencies of a set of numbers. These statistical measures help summarize and analyze data, providing insights into its distribution.</p>
      <h4 className='font-bold'>Mean</h4><p className=''>defination:The mean, often referred to as the average, is calculated by adding all the numbers in a dataset and then dividing by the count of those numbers.</p>
      <h4 className='font-bold'>Median</h4><p className=''>defination: The median is the middle value in a dataset when arranged in ascending or descending order. If the dataset has an even number of values, the median is the average of the two middle numbers.</p>
      <p className='font-bold'>How to Find:</p>
      <li>Arrange the numbers in ascending order.</li>
      <li>If the count of numbers (n) is odd, the median is the middle number.</li>
      <li>If n is even, the median is the average of the two middle numbers.</li>
      <h4 className='font-bold'>Mode</h4><p className=''>defination: The mode is the number that appears most frequently in a dataset. A dataset can have one mode, more than one mode, or no mode at all if all values occur with the same frequency.</p>
      <p className='font-bold'>How to Find:</p>
      <p>Count the frequency of each number in the dataset and identify the number(s) that occur most frequently.</p>
      <p className='font-bold'>How to Use a Mean, Median, Mode Calculator:</p>
      <li>1.Input Data: Enter the set of numbers you want to analyze.</li>
      <li>2.Calculate: Click the calculate button to find the mean, median, and mode.</li>
      <li>3.Results: The calculator will display the results for each measure, allowing you to understand the central tendency of your data.</li>
    </div>
    </MathLayout>
  );
};

export default MeanMedianModeCalculator;