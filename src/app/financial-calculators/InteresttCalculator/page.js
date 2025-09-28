"use client";

import { useState } from "react";
import FinancialLayout from "@/components/FinancialLayout";

export default function CompoundInterestCalculator() {
  const [initialInvestment, setInitialInvestment] = useState("");
  const [annualContribution, setAnnualContribution] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [investmentLengthYears, setInvestmentLengthYears] = useState("");
  const [investmentLengthMonths, setInvestmentLengthMonths] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [inflationRate, setInflationRate] = useState("");
  const [compoundFrequency, setCompoundFrequency] = useState("annually");
  const [contributionTiming, setContributionTiming] = useState("beginning");
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/compound-interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          initialInvestment: parseFloat(initialInvestment),
          annualContribution: parseFloat(annualContribution),
          monthlyContribution: parseFloat(monthlyContribution),
          interestRate: parseFloat(interestRate),
          investmentLengthYears: parseInt(investmentLengthYears),
          investmentLengthMonths: parseInt(investmentLengthMonths),
          taxRate: parseFloat(taxRate),
          inflationRate: parseFloat(inflationRate),
          compoundFrequency,
          contributionTiming,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        console.error("Error:", response.statusText);
        alert("Error calculating compound interest");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error: Failed to fetch data from the server");
    }
  };

  const handleClear = () => {
    setInitialInvestment("");
    setAnnualContribution("");
    setMonthlyContribution("");
    setInterestRate("");
    setInvestmentLengthYears("");
    setInvestmentLengthMonths("");
    setTaxRate("");
    setInflationRate("");
    setCompoundFrequency("annually");
    setContributionTiming("beginning");
    setResult(null);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-12">
        <div className="max-w-xl mx-auto p-4 text-black mb-10 w-72 bg-white shadow-md rounded-md">
          <h1 className="text-lg font-bold mb-4">Interest Calculator</h1>
          <div className="flex flex-col gap-4 mb-6">
            {[
              "Initial investment",
              "Annual contribution",
              "Monthly contribution",
              "Interest rate (%)",
              "Investment length (years)",
              "Investment length (months)",
              "Tax rate (%)",
              "Inflation rate (%)",
            ].map((label, idx) => (
              <div key={idx}>
                <label className="block mb-1 font-medium">{label}</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded-md"
                  value={
                    label === "Investment length (years)"
                      ? investmentLengthYears
                      : label === "Investment length (months)"
                      ? investmentLengthMonths
                      : label === "Interest rate (%)"
                      ? interestRate
                      : label === "Annual contribution"
                      ? annualContribution
                      : label === "Initial investment"
                      ? initialInvestment
                      : label === "Monthly contribution"
                      ? monthlyContribution
                      : label === "Tax rate (%)"
                      ? taxRate
                      : inflationRate
                  }
                  onChange={(e) =>
                    label === "Investment length (years)"
                      ? setInvestmentLengthYears(e.target.value)
                      : label === "Investment length (months)"
                      ? setInvestmentLengthMonths(e.target.value)
                      : label === "Interest rate (%)"
                      ? setInterestRate(e.target.value)
                      : label === "Annual contribution"
                      ? setAnnualContribution(e.target.value)
                      : label === "Initial investment"
                      ? setInitialInvestment(e.target.value)
                      : label === "Monthly contribution"
                      ? setMonthlyContribution(e.target.value)
                      : label === "Tax rate (%)"
                      ? setTaxRate(e.target.value)
                      : setInflationRate(e.target.value)
                  }
                />
              </div>
            ))}

            <div>
              <label className="block mb-1 font-medium">Compound Frequency</label>
              <select
                className="w-full p-2 border rounded-md"
                value={compoundFrequency}
                onChange={(e) => setCompoundFrequency(e.target.value)}
              >
                <option value="annually">Annually</option>
                <option value="semiannually">Semi-Annually</option>
                <option value="quarterly">Quarterly</option>
                <option value="monthly">Monthly</option>
                <option value="daily">Daily</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 font-medium">Contribution Timing</label>
              <select
                className="w-full p-2 border rounded-md"
                value={contributionTiming}
                onChange={(e) => setContributionTiming(e.target.value)}
              >
                <option value="beginning">Beginning of period</option>
                <option value="end">End of period</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            <button
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              onClick={handleCalculate}
            >
              Calculate
            </button>
            <button
              className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>

          {result && (
            <div className="bg-white rounded-md p-4">
              <h2 className="text-lg font-semibold mb-3">Results</h2>
              <p>
                <strong>Future Value:</strong> ${result.futureValue}
              </p>
              <p>
                <strong>Total Contributions:</strong> ${result.totalContributions}
              </p>
              <p>
                <strong>After-Tax Value:</strong> ${result.afterTaxValue}
              </p>
              <p>
                <strong>Inflation-Adjusted Value:</strong> ${result.inflationAdjustedValue}
              </p>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
