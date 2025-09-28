"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import BasicLayout from "@/components/BasicLayout";
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function DateCalculator() {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [yearsToAdd, setYearsToAdd] = useState(0);
  const [monthsToAdd, setMonthsToAdd] = useState(0);
  const [weeksToAdd, setWeeksToAdd] = useState(0);
  const [daysToAdd, setDaysToAdd] = useState(0);
  const [includeEndDay, setIncludeEndDay] = useState(false);
  const [calculateBusinessDays, setCalculateBusinessDays] = useState(false);
  const [result, setResult] = useState(null);
  const [futureDate, setFutureDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const calculateDateDifference = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/calculate-date-diff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate: format(startDate, 'yyyy-MM-dd'),
          endDate: format(endDate, 'yyyy-MM-dd'),
          includeEndDay,
          calculateBusinessDays,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setResult(data);
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const calculateFutureDate = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/calculate-future-date", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate: format(startDate, 'yyyy-MM-dd'),
          yearsToAdd,
          monthsToAdd,
          weeksToAdd,
          daysToAdd,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setFutureDate(new Date(data.futureDate));
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const clearDateDifference = () => {
    setStartDate(new Date());
    setEndDate(new Date());
    setIncludeEndDay(false);
    setCalculateBusinessDays(false);
    setResult(null);
  };

  const clearFutureDate = () => {
    setYearsToAdd(0);
    setMonthsToAdd(0);
    setWeeksToAdd(0);
    setDaysToAdd(0);
    setFutureDate(null);
  };

  const openModal = (message) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  return (
    <BasicLayout>
      <div className="flex flex-col gap-6 ml-70 p-4">
        <div className="bg-white p-3 sm:p-4 rounded-lg shadow-lg w-full max-w-sm mr-60">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Date Difference Calculator
            <button onClick={() => openModal("Calculate the exact time between two dates, with options to include the end day and calculate only business days.")} className="ml-28 text-gray-500 hover:text-gray-700">
              <Info className="w-4 h-4" />
            </button>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input type="date" className="w-full text-gray-800 p-2 border rounded-md" value={format(startDate, 'yyyy-MM-dd')} onChange={(e) => setStartDate(new Date(e.target.value))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input type="date" className="w-full p-2 text-gray-800 border rounded-md" value={format(endDate, 'yyyy-MM-dd')} onChange={(e) => setEndDate(new Date(e.target.value))} />
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-4">
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={includeEndDay} onChange={(e) => setIncludeEndDay(e.target.checked)} />
              <span className="text-sm text-gray-800">Include End Date</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={calculateBusinessDays} onChange={(e) => setCalculateBusinessDays(e.target.checked)} />
              <span className="text-sm text-gray-800">Business Days Only</span>
            </label>
          </div>

          <div className="flex justify-center gap-2">
            <button onClick={calculateDateDifference} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md">Calculate Difference</button>
            <button onClick={clearDateDifference} className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md">Clear</button>
          </div>

          {result && (
            <div className="mt-4 p-4 bg-gray-100 rounded-md">
              <h3 className="text-lg font-semibold mb-2">Results:</h3>
              <div className="grid grid-cols-2 gap-2">
                <p className="text-gray-700">Years: {result.years}</p>
                <p className="text-gray-700">Months: {result.months}</p>
                <p className="text-gray-700">Weeks: {result.weeks}</p>
                <p className="text-gray-700">Days: {result.days}</p>
              </div>
              <p className="mt-2 text-gray-700">Total Days: {result.totalDays}</p>
            </div>
          )}
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-lg shadow-lg w-full max-w-sm mr-60">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Future Date Calculator
            <button onClick={() => openModal("Calculate a future date by adding years, months, weeks, and days to a starting date.")} className="ml-36 text-gray-500 hover:text-gray-700">
              <Info className="w-4 h-4" />
            </button>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Years</label>
              <input type="number" className="w-full text-gray-800 p-2 border rounded-md" value={yearsToAdd} onChange={(e) => setYearsToAdd(parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Months</label>
              <input type="number" className="w-full p-2 border text-gray-800 rounded-md" value={monthsToAdd} onChange={(e) => setMonthsToAdd(parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Weeks</label>
              <input type="number" className="w-full p-2 text-gray-800 border rounded-md" value={weeksToAdd} onChange={(e) => setWeeksToAdd(parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Days</label>
              <input type="number" className="w-full p-2 border text-gray-800 rounded-md" value={daysToAdd} onChange={(e) => setDaysToAdd(parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <div className="flex justify-center gap-2">
            <button onClick={calculateFutureDate} className="bg-green-600 text-white font-medium py-2 px-4 rounded-md hover:bg-green-700">Calculate Future Date</button>
            <button onClick={clearFutureDate} className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md">Clear</button>
          </div>

          {futureDate && (
            <div className="mt-4 p-4 bg-gray-100 rounded-md text-center">
              <h3 className="text-lg font-semibold mb-2">Future Date:</h3>
              <p className="text-gray-700">{format(futureDate, 'MMMM do, yyyy')}</p>
            </div>
          )}
        </div>

        {isModalOpen && (
          <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="fixed z-10 inset-0 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen">
              <Dialog.Panel className="bg-white p-6 rounded shadow-lg max-w-md">
                <Dialog.Title className="text-xl font-bold mb-4">Information</Dialog.Title>
                <Dialog.Description className="mb-4">{modalMessage}</Dialog.Description>
                <button onClick={() => setIsModalOpen(false)} className="bg-blue-500 text-white px-4 py-2 rounded">Close</button>
              </Dialog.Panel>
            </div>
          </Dialog>
        )}
      </div>
    </BasicLayout>
  );
}
