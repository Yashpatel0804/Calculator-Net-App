'use client';
import React, { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";

export default function RMDCalculator() {
  const [birthYear, setBirthYear] = useState(1950);
  const [rmdYear, setRmdYear] = useState(2025);
  const [balance, setBalance] = useState(200000);
  const [spousePrimary, setSpousePrimary] = useState(false);
  const [spouseBirthYear, setSpouseBirthYear] = useState(1952);
  const [returnRate, setReturnRate] = useState(5);
  const [rmd, setRmd] = useState(null);
  const [period, setPeriod] = useState(null);

  const calculateRMD = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/calculate-rmd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          birthYear,
          rmdYear,
          balance,
          spousePrimary,
          spouseBirthYear,
          returnRate,
        }),
      });

      const data = await response.json();
      setRmd(data.rmd);
      setPeriod(data.distributionPeriod);
    } catch (error) {
      console.error("Error calculating RMD:", error);
    }
  };

  const clearFields = () => {
    setBirthYear(1950);
    setRmdYear(2025);
    setBalance(200000);
    setSpousePrimary(false);
    setSpouseBirthYear(1952);
    setReturnRate(5);
    setRmd(null);
    setPeriod(null);
  };

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="max-w-xl w-80 mx-auto p-4 mb-4 bg-white shadow rounded text-black">
          <h1 className="text-base font-bold mb-2">RMD Calculator</h1>

          <div className="flex flex-col space-y-4">
            <label className="flex flex-col">
              Your year of birth
              <input type="number" value={birthYear} onChange={(e) => setBirthYear(+e.target.value)} className="border p-2 rounded mt-1" />
            </label>

            <label className="flex flex-col">
              Year of RMD
              <select value={rmdYear} onChange={(e) => setRmdYear(+e.target.value)} className="border p-2 rounded mt-1">
                {[2023, 2024, 2025, 2026].map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col">
              Account balance as of 12/31/{rmdYear - 1}
              <input type="number" value={balance} onChange={(e) => setBalance(+e.target.value)} className="border p-2 rounded mt-1" />
            </label>

            <div className="flex flex-col">
              <p className="mb-2">Is your spouse the primary beneficiary?</p>
              <div className="flex gap-6">
                <label className="flex items-center">
                  <input type="radio" checked={spousePrimary} onChange={() => setSpousePrimary(true)} className="mr-2" />
                  Yes
                </label>
                <label className="flex items-center">
                  <input type="radio" checked={!spousePrimary} onChange={() => setSpousePrimary(false)} className="mr-2" />
                  No
                </label>
              </div>
            </div>

            <label className="flex flex-col">
              Your spouse's year of birth
              <input type="number" value={spouseBirthYear} onChange={(e) => setSpouseBirthYear(+e.target.value)} className="border p-2 rounded mt-1" />
            </label>

            <label className="flex flex-col">
              Estimated rate of return (Optional)
              <input type="number" value={returnRate} onChange={(e) => setReturnRate(+e.target.value)} className="border p-2 rounded mt-1" />
            </label>
          </div>

          <div className="mt-6 flex justify-center space-x-4">
            <button onClick={calculateRMD} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded">
              Calculate
            </button>
            <button onClick={clearFields} className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded">
              Clear
            </button>
          </div>

          {rmd !== null && (
            <div className="mt-3">
              <p className="text-lg font-semibold">
                Your RMD for {rmdYear} is <span className="text-blue-600">${rmd.toFixed(2)}</span>
              </p>
              <p className="mt-2">
                The distribution period for your case is: <strong>{period}</strong>
              </p>
              <p className="mt-2">
                RMD = ${balance.toLocaleString()} / {period} = <strong>${rmd.toFixed(2)}</strong>
              </p>
              {returnRate > 0 && (
                <p className="mt-4">
                  If you only withdraw the RMD at the end of each year and your return rate is {returnRate}%, your balance will decrease more slowly.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
