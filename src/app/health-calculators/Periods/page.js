"use client";

import React, { useState } from "react";
import { addDays, addMonths, format, startOfMonth } from "date-fns";
import HealthLayout from "@/components/HealthLayout";

const PeriodCalculator = () => {
  const [lastPeriod, setLastPeriod] = useState(new Date());
  const [periodLength, setPeriodLength] = useState(5);
  const [cycleLength, setCycleLength] = useState(28);
  const [highlights, setHighlights] = useState([]);
  const [centerMonth, setCenterMonth] = useState(new Date());
  const [tableData, setTableData] = useState([]);

  const calculateHighlights = () => {
    const h = [];
    const t = [];

    for (let i = 0; i < 6; i++) {
      const periodStart = addDays(lastPeriod, i * cycleLength);
      const periodEnd = addDays(periodStart, periodLength - 1);
      const ovulationStart = addDays(periodStart, cycleLength - 14 - 2);
      const ovulationEnd = addDays(ovulationStart, 4);

      for (let j = 0; j < periodLength; j++) {
        h.push({
          date: format(addDays(periodStart, j), "yyyy-MM-dd"),
          type: "period",
        });
      }

      for (let j = 0; j < 5; j++) {
        h.push({
          date: format(addDays(ovulationStart, j), "yyyy-MM-dd"),
          type: "ovulation",
        });
      }

      t.push({
        period: `${format(periodStart, "MMM. d")} – ${format(periodEnd, "MMM. d")}`,
        ovulation: `${format(ovulationStart, "MMM. d")} – ${format(ovulationEnd, "MMM. d")}`,
      });
    }

    setHighlights(h);
    setTableData(t);
  };

  const clear = () => {
    setLastPeriod(new Date());
    setPeriodLength(5);
    setCycleLength(28);
    setHighlights([]);
    setTableData([]);
  };

  return (
    <HealthLayout>
      <div className="max-w-full text-black mx-auto p-2 space-y-4">
        <h1 className="text-2xl font-bold text-center">Period & Ovulation Calculator</h1>

        <div className="bg-gray-100 p-4 rounded shadow space-y-2">
          <div className="flex flex-wrap gap-2 items-center">
            <label className="font-semibold">Last Period:</label>
            <input
              type="date"
              value={format(lastPeriod, "yyyy-MM-dd")}
              onChange={(e) => setLastPeriod(new Date(e.target.value))}
              className="border rounded px-2 py-1"
            />

            <label>Period Length:</label>
            <select
              value={periodLength}
              onChange={(e) => setPeriodLength(Number(e.target.value))}
              className="border rounded px-2 py-1"
            >
              {[...Array(10)].map((_, i) => (
                <option key={`pl-${i}`} value={i + 1}>{i + 1} days</option>
              ))}
            </select>

            <label>Cycle Length:</label>
            <select
              value={cycleLength}
              onChange={(e) => setCycleLength(Number(e.target.value))}
              className="border rounded px-2 py-1"
            >
              {[...Array(15)].map((_, i) => (
                <option key={`cl-${i}`} value={i + 21}>{i + 21} days</option>
              ))}
            </select>

            <button
              onClick={calculateHighlights}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Calculate
            </button>
            <button
              onClick={clear}
              className="bg-gray-400 text-white px-3 py-1 rounded"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="flex justify-between items-center mb-2">
          <button
            onClick={() => setCenterMonth(addMonths(centerMonth, -1))}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            ◀️ Previous
          </button>
          <h2 className="text-lg font-bold">{format(centerMonth, "MMMM yyyy")}</h2>
          <button
            onClick={() => setCenterMonth(addMonths(centerMonth, 1))}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            Next ▶️
          </button>
        </div>

        {/* Calendar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {[...Array(7)].map((_, m) => {
            const monthDate = addMonths(lastPeriod, m - 3);
            const monthStart = startOfMonth(monthDate);
            const days = [];

            for (let i = 0; i < 42; i++) {
              const date = addDays(monthStart, i);
              const formatted = format(date, "yyyy-MM-dd");
              const isSameMonth = date.getMonth() === monthStart.getMonth();
              const highlight = highlights.find((h) => h.date === formatted);

              days.push(
                <div
                  key={formatted}
                  className={`text-center text-sm p-1 rounded ${
                    highlight?.type === "period"
                      ? "bg-pink-300"
                      : highlight?.type === "ovulation"
                      ? "bg-green-200"
                      : ""
                  } ${!isSameMonth ? "text-gray-400" : ""}`}
                >
                  {date.getDate()}
                </div>
              );
            }

            return (
              <div key={m} className="border rounded p-2">
                <h3 className="font-semibold text-center mb-1">{format(monthDate, "MMMM yyyy")}</h3>
                <div className="grid grid-cols-7 text-xs font-bold mb-1">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
                    <div key={`day-${m}-${i}`} className="text-center">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-0.5">{days}</div>
              </div>
            );
          })}
        </div>

        {/* Result Table */}
        {tableData.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-2">Important dates for the next 6 cycles:</h3>
            <table className="w-full border text-left text-sm">
              <thead>
                <tr className="bg-blue-200">
                  <th className="border px-2 py-1">Period</th>
                  <th className="border px-2 py-1">Most Probable Ovulation Days</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((p, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="border px-2 py-1">{p.period}</td>
                    <td className="border px-2 py-1">{p.ovulation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </HealthLayout>
  );
};

export default PeriodCalculator;
  