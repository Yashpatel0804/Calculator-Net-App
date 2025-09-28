'use client';

import { useState } from 'react';
import { addDays, format, parseISO } from 'date-fns';
import HealthLayout from '@/components/HealthLayout';   
function calculateOvulationData(startDateStr, cycleLength) {
  const startDate = parseISO(startDateStr);
  const ovulationDay = addDays(startDate, cycleLength - 14);
  const ovulationWindowStart = addDays(ovulationDay, -2);
  const ovulationWindowEnd = addDays(ovulationDay, 2);
  const intercourseStart = addDays(ovulationWindowStart, -3);
  const testDate = addDays(startDate, cycleLength - 8);
  const nextPeriod = addDays(startDate, cycleLength);
  const dueDate = addDays(ovulationDay, 266);

  const nextCycles = Array.from({ length: 6 }).map((_, i) => {
    const cycleStart = addDays(startDate, i * cycleLength);
    const ovulationMid = addDays(cycleStart, cycleLength - 14);
    return {
      periodStart: format(cycleStart, 'MMM d, yyyy'),
      ovulationWindow: `${format(addDays(ovulationMid, -2), 'MMM d')} - ${format(addDays(ovulationMid, 2), 'MMM d')}`,
      dueDate: format(addDays(ovulationMid, 266), 'MMM d, yyyy'),
    };
  });

  return {
    ovulationWindow: `${format(ovulationWindowStart, 'MMM d')} - ${format(ovulationWindowEnd, 'MMM d')}`,
    mostProbableOvulation: format(ovulationDay, 'MMM d, yyyy'),
    intercourseWindow: `${format(intercourseStart, 'MMM d')} - ${format(ovulationWindowEnd, 'MMM d')}`,
    pregnancyTestDate: format(testDate, 'MMM d, yyyy'),
    nextPeriodStart: format(nextPeriod, 'MMM d, yyyy'),
    dueDate: format(dueDate, 'MMM d, yyyy'),
    nextCycles
  };
}

export default function OvulationCalculator() {
  const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [cycleLength, setCycleLength] = useState(28);
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const data = calculateOvulationData(startDate, Number(cycleLength));
    setResult(data);
  };

  return (
    <HealthLayout>
        <div className='flex-1 -ml-12'>
    <div className="max-w-4xl mx-auto w-72 bg-white text-black p-4 text-sm">
      <h1 className="text-xl font-bold mb-4">Ovulation Calculator</h1>

      <div className="flex flex-wrap gap-6 items-end mb-6">
        <div>
          <label className="block font-semibold mb-1">First Day of Your Last Period:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Average Length of Cycles:</label>
          <select
            value={cycleLength}
            onChange={(e) => setCycleLength(e.target.value)}
            className="border rounded px-2 py-1"
          >
            {[...Array(15)].map((_, i) => {
              const days = 22 + i;
              return <option key={days} value={days}>{days} days</option>;
            })}
          </select>
        </div>
        <button
          onClick={handleCalculate}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Calculate
        </button>
        <button
      onClick={() => {
        setStartDate(format(new Date(), 'yyyy-MM-dd'));
        setCycleLength(28);
        setResult(null);
      }}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
    >
      Clear
    </button>
      </div>

      {result && (
        <>
          <table className="w-full text-left border mb-6">
            <thead className="bg-pink-100">
              <tr>
                <th className="p-2">Ovulation Window</th>
                <th className="p-2">{result.ovulationWindow}</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2">Most Probable Ovulation Date</td><td className="p-2">{result.mostProbableOvulation}</td></tr>
              <tr><td className="p-2">Intercourse Window for Pregnancy</td><td className="p-2">{result.intercourseWindow}</td></tr>
              <tr><td className="p-2">Pregnancy Test</td><td className="p-2">{result.pregnancyTestDate}</td></tr>
              <tr><td className="p-2">Next Period Start</td><td className="p-2">{result.nextPeriodStart}</td></tr>
              <tr><td className="p-2">Due Date If Pregnant</td><td className="p-2">{result.dueDate}</td></tr>
            </tbody>
          </table>

          <h2 className="font-semibold mb-2">Important dates for the next 6 cycles:</h2>
          <table className="w-full border text-left mb-4">
            <thead className="bg-blue-200">
              <tr>
                <th className="p-2">Period Start</th>
                <th className="p-2">Ovulation Window</th>
                <th className="p-2">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {result.nextCycles.map((cycle, index) => (
                <tr key={index} className="border-t">
                  <td className="p-2">{cycle.periodStart}</td>
                  <td className="p-2">{cycle.ovulationWindow}</td>
                  <td className="p-2">{cycle.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
    </div>

    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-full ml-4   mx-auto max-w-xl">
        <h2 className="font-bold">What is Ovulation Calculator?</h2>
    </div>
    </HealthLayout>
  );
}