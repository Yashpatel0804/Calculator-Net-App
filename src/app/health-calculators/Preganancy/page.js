'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';   
export default function PregnancyConceptionCalculator() {
  const [dueDate, setDueDate] = useState('');
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const due = new Date(dueDate);
    if (isNaN(due)) return;

    const MS_PER_DAY = 1000 * 60 * 60 * 24;
    const mostProbableConception = new Date(due.getTime() - 266 * MS_PER_DAY);
    const intercourseStart = new Date(mostProbableConception.getTime() - 3 * MS_PER_DAY);
    const intercourseEnd = new Date(mostProbableConception.getTime() + 1 * MS_PER_DAY);

    const possibleConceptionStart = new Date(due.getTime() - 268 * MS_PER_DAY);
    const possibleConceptionEnd = new Date(due.getTime() - 258 * MS_PER_DAY);
    const possibleIntercourseStart = new Date(possibleConceptionStart.getTime() - 3 * MS_PER_DAY);
    const possibleIntercourseEnd = new Date(possibleConceptionEnd.getTime() + 1 * MS_PER_DAY);

    setResult({
      mostProbableConception: formatRange(mostProbableConception, mostProbableConception),
      mostProbableIntercourse: formatRange(intercourseStart, intercourseEnd),
      possibleConception: formatRange(possibleConceptionStart, possibleConceptionEnd),
      possibleIntercourse: formatRange(possibleIntercourseStart, possibleIntercourseEnd),
    });
  };

  const handleClear = () => {
    setDueDate('');
    setResult(null);
  };

  const formatRange = (start, end) => {
    return `${formatDate(start)} - ${formatDate(end)}`;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <HealthLayout>
      <div className="flex-1 -ml-12"> 
    <div className="max-w-xl w-72 text-black mx-auto p-4  rounded bg-white shadow">
      <h2 className="text-lg font-semibold mb-4">Pregnancy Calculator</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Calculate Based On:</label>
        <select className="border px-2 py-1 rounded">
          <option>Due Date</option>
          <option>Last Period</option>
          <option>Ultrasound</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Your Due Date:</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </div>

      <div className="flex space-x-2">
        <button
          onClick={handleCalculate}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Calculate
        </button>
        <button
          onClick={handleClear}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Clear
        </button>
      </div>

      {result && (
        <div className="mt-6 bg-green-50 p-4 rounded border border-green-300">
          <p><strong>Most probable conception dates:</strong> {result.mostProbableConception}</p>
          <p><strong>Most probable dates of sexual intercourse that led to the pregnancy:</strong> {result.mostProbableIntercourse}</p>
          <p className="mt-2"><strong>Possible conception dates:</strong> {result.possibleConception}</p>
          <p><strong>Possible dates of sexual intercourse that led to the pregnancy:</strong> {result.possibleIntercourse}</p>
        </div>
      )}
    </div>
    </div>

    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-full ml-4   mx-auto max-w-xl">
        <h2 className="font-bold">What is Preganancy Calculator?</h2>
    </div>
    </HealthLayout>
  );
}