'use client';
import React, { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';

const years = Array.from({ length: 2025 - 1913 + 1 }, (_, i) => 1913 + i);
const months = ["January", "February", "March", "April", "May", "June", "July", "August",
  "September", "October", "November", "December"];

export default function InflationCalculators() {
  // CPI Inflation Calculator state
  const [amountCPI, setAmountCPI] = useState('');
  const [yearFrom, setYearFrom] = useState('1913');
  const [monthFrom, setMonthFrom] = useState('January');
  const [yearTo, setYearTo] = useState('2025');
  const [monthTo, setMonthTo] = useState('January');
  const [resultCPI, setResultCPI] = useState(null);
  const [errorCPI, setErrorCPI] = useState(null);

  // Forward Flat Rate Inflation Calculator state
  const [amountForward, setAmountForward] = useState('');
  const [rateForward, setRateForward] = useState('');
  const [yearsForward, setYearsForward] = useState('');
  const [resultForward, setResultForward] = useState(null);

  // Backward Flat Rate Inflation Calculator state
  const [amountBackward, setAmountBackward] = useState('');
  const [rateBackward, setRateBackward] = useState('');
  const [yearsBackward, setYearsBackward] = useState('');
  const [resultBackward, setResultBackward] = useState(null);

  // CPI Inflation Calculator handler
  const calculateCPI = async () => {
    setErrorCPI(null);
    setResultCPI(null);
    try {
      const res = await fetch('http://localhost:5000/api/inflation-calc-cpi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountCPI,
          year_from: yearFrom,
          month_from: monthFrom,
          year_to: yearTo,
          month_to: monthTo,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setResultCPI(data.equivalent);
      } else {
        setErrorCPI(data.error);
      }
    } catch (err) {
      setErrorCPI('Error connecting to server');
    }
  };

  // Forward Flat Rate Inflation Calculator handler
  const calculateForward = async () => {
    setResultForward(null);
    try {
      const res = await fetch('http://localhost:5000/api/forward-flat-rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountForward,
          inflation_rate: rateForward,
          years: yearsForward,
        }),
      });
      const data = await res.json();
      setResultForward(data.future_value);
    } catch {
      setResultForward('Error connecting to server');
    }
  };

  // Backward Flat Rate Inflation Calculator handler
  const calculateBackward = async () => {
    setResultBackward(null);
    try {
      const res = await fetch('http://localhost:5000/api/backward-flat-rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountBackward,
          inflation_rate: rateBackward,
          years_ago: yearsBackward,
        }),
      });
      const data = await res.json();
      setResultBackward(data.past_value);
    } catch {
      setResultBackward('Error connecting to server');
    }
  };

  return (
    <FinancialLayout>
      <div className="flex max-w-xl mx-auto p-4 ">
        <div className='flex -ml-16 space-x-3 rounded-lg shadow-lg  text-black max-w-md  '>
          <div>
            {/* Inflation Calculator with U.S. CPI Data */}
            <section className="max-w-xl mx-auto p-4 text-black w-80 bg-white shadow-md rounded">
              <h2 className="text-lg font-bold text-green-700 mb-2">Inflation Calculator with U.S. CPI Data</h2>
              <p className="text-sm mb-4">Calculates the equivalent value of the U.S. dollar in any month from 1913 to 2025.</p>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    placeholder="$100"
                    className="border p-2 w-24"
                    value={amountCPI}
                    onChange={(e) => setAmountCPI(e.target.value)}
                  />
                  <span>in</span>
                  <select
                    className="border p-2"
                    value={monthFrom}
                    onChange={(e) => setMonthFrom(e.target.value)}
                  >
                    <option>Average</option>
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <select
                    className="border p-2"
                    value={yearFrom}
                    onChange={(e) => setYearFrom(e.target.value)}
                  >
                    {years.map(year => <option key={year}>{year}</option>)}
                  </select>
                  <span>= ? in</span>
                  <select
                    className="border p-2"
                    value={monthTo}
                    onChange={(e) => setMonthTo(e.target.value)}
                  >
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <select
                    className="border p-2"
                    value={yearTo}
                    onChange={(e) => setYearTo(e.target.value)}
                  >
                    {years.map(year => <option key={year}>{year}</option>)}
                  </select>
                </div>
                <div className="space-x-2">
                  <button onClick={calculateCPI} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button
                    onClick={() => {
                      setAmountCPI('');
                      setYearFrom('1913');
                      setMonthFrom('January');
                      setYearTo('2025');
                      setMonthTo('January');
                      setResultCPI(null);
                      setErrorCPI(null);
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >Clear</button>
                </div>
                {resultCPI !== null && <p className="mt-2 font-semibold">Equivalent Value: ${resultCPI}</p>}
                {errorCPI && <p className="mt-2 text-red-600">{errorCPI}</p>}
              </div>
            </section>

            {/* Forward Flat Rate Inflation Calculator */}
            <section className="max-w-xl mx-auto p-4 text-black w-80 bg-white shadow-md rounded mt-6">
              <h2 className="text-lg font-bold text-green-700 mb-2">Forward Flat Rate Inflation Calculator</h2>
              <p className="text-sm mb-4">Calculates an inflation based on a certain average inflation rate <strong>after some years</strong>.</p>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    placeholder="$100"
                    className="border p-2 w-24"
                    value={amountForward}
                    onChange={(e) => setAmountForward(e.target.value)}
                  />
                  <span>with inflation rate</span>
                  <input
                    type="number"
                    placeholder="3"
                    className="border p-2 w-16"
                    value={rateForward}
                    onChange={(e) => setRateForward(e.target.value)}
                  />
                  <span>% after</span>
                  <input
                    type="number"
                    placeholder="10"
                    className="border p-2 w-16"
                    value={yearsForward}
                    onChange={(e) => setYearsForward(e.target.value)}
                  />
                  <span>years = ?</span>
                </div>
                <div className="space-x-2">
                  <button onClick={calculateForward} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button
                    onClick={() => {
                      setAmountForward('');
                      setRateForward('');
                      setYearsForward('');
                      setResultForward(null);
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >Clear</button>
                </div>
                {resultForward !== null && <p className="mt-2 font-semibold">Future Value: ${resultForward}</p>}
              </div>
            </section>

            {/* Backward Flat Rate Inflation Calculator */}
            <section className="max-w-xl mx-auto p-4 text-black w-80 bg-white shadow-md rounded mt-6">
              <h2 className="text-lg font-bold text-green-700 mb-2">Backward Flat Rate Inflation Calculator</h2>
              <p className="text-sm mb-4">Calculates the equivalent purchasing power of an amount <strong>some years ago</strong>.</p>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    placeholder="$100"
                    className="border p-2 w-24"
                    value={amountBackward}
                    onChange={(e) => setAmountBackward(e.target.value)}
                  />
                  <span>with inflation rate</span>
                  <input
                    type="number"
                    placeholder="3"
                    className="border p-2 w-16"
                    value={rateBackward}
                    onChange={(e) => setRateBackward(e.target.value)}
                  />
                  <span>% =</span>
                  <input
                    type="number"
                    placeholder="10"
                    className="border p-2 w-16"
                    value={yearsBackward}
                    onChange={(e) => setYearsBackward(e.target.value)}
                  />
                  <span>years ago</span>
                </div>
                <div className="space-x-2">
                  <button onClick={calculateBackward} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
                  <button
                    onClick={() => {
                      setAmountBackward('');
                      setRateBackward('');
                      setYearsBackward('');
                      setResultBackward(null);
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >Clear</button>
                </div>
                {resultBackward !== null && <p className="mt-2 font-semibold">Value Years Ago: ${resultBackward}</p>}
              </div>
            </section>
          </div>
        </div>

        {/* Right Column */}
        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg w-full ml-4  mx-auto max-w-xl">
          <h3 className="text-lg font-semibold mb-2">About Inflation Calculators</h3>
          <p className="text-sm text-gray-700 mb-2">
            Inflation calculators help you understand the changing value of money over time. Whether you're planning for retirement, adjusting past values, or estimating future purchasing power, these tools are essential.
          </p>
          <ul className="list-disc ml-5 text-sm text-gray-600">
            <li>U.S. CPI-based calculator is best for historical data.</li>
            <li>Flat-rate models are useful for quick what-if scenarios.</li>
            <li>Combine tools for a fuller financial picture.</li>
          </ul>
        </div>
      </div>
    </FinancialLayout>
  );
}
