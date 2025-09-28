'use client';
import React, { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
import { Info } from 'lucide-react';
import { Dialog } from '@headlessui/react';

export default function PresentValueCalculators() {
  const [pmtTiming, setPmtTiming] = useState('end');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [fvForm, setFvForm] = useState({ futureValue: '', periods: '', interestRate: '' });
  const [fvResult, setFvResult] = useState(null);

  const [pmtForm, setPmtForm] = useState({ periods: '', interestRate: '', deposit: '', pmtTiming: 'end' });
  const [pmtResult, setPmtResult] = useState(null);

  const handleFvChange = (e) => {
    setFvForm({ ...fvForm, [e.target.name]: e.target.value });
  };

  const handlePmtChange = (e) => {
    setPmtForm({ ...pmtForm, [e.target.name]: e.target.value });
  };

  const handleFvSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/pv_future_money', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fvForm),
    });
    const data = await res.json();
    setFvResult(data.presentValue);
  };

  const handlePmtSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/pv_periodic_deposits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...pmtForm, pmtTiming }),
    });
    const data = await res.json();
    setPmtResult(data.presentValue);
  };

  const printPage = () => {
    window.print();
  };

  return (
    <FinancialLayout>
      <div className="space-y-3 flex-1 -ml-12">

        {/* Present Value of Future Money */}
        <div className="bg-white shadow-md text-black rounded-lg p-6 w-full max-w-xs">
          <h2 className="text-black text-base font-semibold mb-4 ">
            Present Value of Future Money
            <button onClick={() => setIsModalOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>
          <form className="space-y-4" onSubmit={handleFvSubmit}>
            <div>
              <label className="block text-sm mb-1">Future Value (FV)</label>
              <input
                type="text"
                name="futureValue"
                value={fvForm.futureValue}
                onChange={handleFvChange}
                placeholder="$1,000"
                className="w-full border border-gray-300 p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Number of Periods (N)</label>
              <input
                type="text"
                name="periods"
                value={fvForm.periods}
                onChange={handleFvChange}
                placeholder="10"
                className="w-full border border-gray-300 p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Interest Rate (I/Y)</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  name="interestRate"
                  value={fvForm.interestRate}
                  onChange={handleFvChange}
                  placeholder="6"
                  className="flex-1 border border-gray-300 p-2 rounded"
                />
                <span className="text-sm text-gray-600">%</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm">
                Calculate
              </button>
              <button
                type="button"
                onClick={() => { setFvForm({ futureValue: '', periods: '', interestRate: '' }); setFvResult(null); }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
              >
                Clear
              </button>
              <button onClick={printPage} type="button" className="px-3 py-2 rounded ml-3 text-blue-500">Print</button>
            </div>
            {fvResult !== null && (
              <div className="pt-2 text-sm text-green-600">Present Value: ${fvResult}</div>
            )}
          </form>
        </div>

        {/* Present Value of Periodical Deposits */}
        <div className="bg-white shadow-md text-black rounded-lg p-6 w-full max-w-xs">
          <h2 className="text-black text-base font-semibold mb-4 ">
            Present Value of Periodical Deposits
            <button onClick={() => setIsModalOpen(true)} className="ml-1">
              <Info className="w-5 h-5 text-red-500" />
            </button>
          </h2>
          <form className="space-y-4" onSubmit={handlePmtSubmit}>
            <div>
              <label className="block text-sm mb-1">Number of Periods (N)</label>
              <input
                type="text"
                name="periods"
                value={pmtForm.periods}
                onChange={handlePmtChange}
                placeholder="10"
                className="w-full border border-gray-300 p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Interest Rate (I/Y)</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  name="interestRate"
                  value={pmtForm.interestRate}
                  onChange={handlePmtChange}
                  placeholder="6"
                  className="flex-1 border border-gray-300 p-2 rounded"
                />
                <span className="text-sm text-gray-600">%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">Periodic Deposit (PMT)</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  name="deposit"
                  value={pmtForm.deposit}
                  onChange={handlePmtChange}
                  placeholder="$100"
                  className="flex-1 border border-gray-300 p-2 rounded"
                />
                <span className="text-sm text-gray-600">/period</span>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">PMT made at the</label>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center space-x-1">
                  <input
                    type="radio"
                    name="pmtTiming"
                    value="beginning"
                    checked={pmtTiming === 'beginning'}
                    onChange={() => setPmtTiming('beginning')}
                  />
                  <span className="text-sm">beginning</span>
                </label>
                <label className="flex items-center space-x-1">
                  <input
                    type="radio"
                    name="pmtTiming"
                    value="end"
                    checked={pmtTiming === 'end'}
                    onChange={() => setPmtTiming('end')}
                  />
                  <span className="text-sm">end</span>
                </label>
              </div>
              <label>of each compound period</label>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm">
                Calculate
              </button>
              <button
                type="button"
                onClick={() => { setPmtForm({ periods: '', interestRate: '', deposit: '', pmtTiming: 'end' }); setPmtResult(null); }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
              >
                Clear
              </button>
              <button onClick={printPage} type="button" className="px-3 py-2 rounded ml-3 text-blue-500">Print</button>
            </div>
            {pmtResult !== null && (
              <div className="pt-2 text-sm text-green-600">Present Value: ${pmtResult}</div>
            )}
          </form>
        </div>
      </div>
    </FinancialLayout>
  );
}
