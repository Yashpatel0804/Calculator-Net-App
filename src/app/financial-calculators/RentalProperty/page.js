'use client'

import { useState } from 'react'
import FinancialLayout from '@/components/FinancialLayout'

export default function RealEstateInvestmentCalculator() {
  const [result, setResult] = useState(null)

  const [inputs, setInputs] = useState({
    purchasePrice: 200000,
    useLoan: true,
    downPaymentPercent: 20,
    interestRate: 6,
    loanTerm: 30,
    closingCost: 6000,

    propertyTax: 3000,
    insurance: 1200,
    hoa: 0,
    maintenance: 2000,
    otherCosts: 500,

    taxIncrease: 3,
    insuranceIncrease: 3,
    hoaIncrease: 3,
    maintenanceIncrease: 3,
    otherIncrease: 3,

    monthlyRent: 2000,
    otherIncome: 0,
    incomeIncrease: 3,
    vacancyRate: 5,
    managementFee: 0,

    appreciation: 3,
    holdingYears: 20,
    costToSell: 8,
  })

  const handleChange = (field, value) => {
    setInputs({ ...inputs, [field]: parseFloat(value) })
  }

  const clear = () => {
    setInputs({
      purchasePrice: 200000,
      useLoan: true,
      downPaymentPercent: 20,
      interestRate: 6,
      loanTerm: 30,
      closingCost: 6000,

      propertyTax: 3000,
      insurance: 1200,
      hoa: 0,
      maintenance: 2000,
      otherCosts: 500,

      taxIncrease: 3,
      insuranceIncrease: 3,
      hoaIncrease: 3,
      maintenanceIncrease: 3,
      otherIncrease: 3,

      monthlyRent: 2000,
      otherIncome: 0,
      incomeIncrease: 3,
      vacancyRate: 5,
      managementFee: 0,

      appreciation: 3,
      holdingYears: 20,
      costToSell: 8,
    })
    setResult(null)
  }

  const calculate = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/real-estate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      })
      const data = await res.json()
      setResult(data)
    } catch (err) {
      console.error("Failed to fetch:", err)
      alert("Error connecting to API.")
    }
  }

  return (
    <FinancialLayout>
      <div className="flex -ml-12">
        <div className="p-4 max-w-xl mx-auto w-96 bg-white text-black text-base">
          <h1 className="font-bold mb-4 text-base">Rental Property Calculator</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              calculate()
            }}
            className="space-y-3"
          >
            <fieldset className="grid grid-cols-1 md:grid-cols-3 gap-2 border p-2 rounded">
              <legend className="font-semibold text-sm col-span-full mb-1">Inputs</legend>
              {Object.entries(inputs).map(([key, value]) => (
                <label key={key} className="flex flex-col text-xs">
                  <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <input
                    type="number"
                    step="any"
                    value={value}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="border rounded p-1"
                  />
                </label>
              ))}
            </fieldset>
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded text-base hover:bg-blue-600">
                Calculate
              </button>
              <button
                type="button"
                onClick={clear}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-base"
              >
                Clear
              </button>
            </div>
          </form>

          {result && (
            <div className="bg-gray-100 p-3 mt-4 rounded text-xs space-y-4">
              <div>
                <h2 className="font-bold mb-2 text-base">Summary</h2>
                <ul className="space-y-1 text-base">
                  <li><b>IRR:</b> {(result.irr ?? 0).toFixed(2)}%</li>
                  <li><b>Profit:</b> ${result.totalProfit?.toLocaleString()}</li>
                  <li><b>Cash Return:</b> {result.cashOnCash?.toFixed(2)}%</li>
                  <li><b>Cap Rate:</b> {result.capRate?.toFixed(2)}%</li>
                  <li><b>Total Income:</b> ${result.totalIncome?.toLocaleString()}</li>
                  <li><b>Total Mortgage:</b> ${result.totalMortgage?.toLocaleString()}</li>
                  <li><b>Total Expenses:</b> ${result.totalExpenses?.toLocaleString()}</li>
                  <li><b>NOI:</b> ${result.netOperatingIncome?.toLocaleString()}</li>
                </ul>
              </div>
              <div>
                <h2 className="font-bold text-base">First Year Breakdown</h2>
                <table className="w-full text-[10px] text-base border-collapse">
                  <thead>
                    <tr className="bg-blue-900 text-white text-base">
                      <th className="p-1 text-left">Item</th>
                      <th className="p-1 text-right">Monthly</th>
                      <th className="p-1 text-right">Annual</th>
                    </tr>
                  </thead>
                  <tbody className="text-base">
                    {[
                      { label: "Income", value: result.firstYear?.income ?? 0 },
                      { label: "Mortgage", value: result.firstYear?.mortgage ?? 0 },
                      { label: "Vacancy", value: result.firstYear?.vacancy ?? 0 },
                      { label: "Tax", value: result.firstYear?.tax ?? 0 },
                      { label: "Insurance", value: result.firstYear?.insurance ?? 0 },
                      { label: "Maintenance", value: result.firstYear?.maintenance ?? 0 },
                      { label: "Other", value: result.firstYear?.other ?? 0 },
                      { label: "Cash Flow", value: result.firstYear?.cashFlow ?? 0, bold: true },
                      { label: "NOI", value: result.firstYear?.noi ?? 0, bold: true },
                    ].map(({ label, value, bold }) => (
                      <tr key={label} className={bold ? "font-bold" : ""}>
                        <td className="p-1">{label}</td>
                        <td className="p-1 text-right">${(value / 12).toFixed(2)}</td>
                        <td className="p-1 text-right">${value.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  )
}
