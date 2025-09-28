'use client'

import React, { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/solid'
import FinancialLayout from '@/components/FinancialLayout'

export default function FinancialCalculator() {
  const [showModal, setShowModal] = useState(false)

  // Inputs
  const [fv, setFv] = useState('')
  const [pmt, setPmt] = useState('')
  const [iy, setIy] = useState('')
  const [n, setN] = useState('')
  const [pv, setPv] = useState('')

  // Result from backend
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleCalculate() {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:5000/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fv, pmt, iy, n, pv }),
      })

      if (!response.ok) {
        throw new Error('Server error')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err.message || 'Unknown error')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <FinancialLayout>
      <div className="max-w-md mx-auto p-4 font-sans">
        <h1 className="text-2xl font-bold mb-4">Financial Calculator</h1>

        <div className="space-y-3">
          <label>
            Future Value (FV):
            <input
              type="number"
              value={fv}
              onChange={(e) => setFv(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </label>

          <label>
            Payment (PMT):
            <input
              type="number"
              value={pmt}
              onChange={(e) => setPmt(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </label>

          <label>
            Interest Rate (I/Y) %:
            <input
              type="number"
              value={iy}
              onChange={(e) => setIy(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </label>

          <label>
            Number of Periods (N):
            <input
              type="number"
              value={n}
              onChange={(e) => setN(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </label>

          <label>
            Present Value (PV):
            <input
              type="number"
              value={pv}
              onChange={(e) => setPv(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </label>
        </div>

        <button
          onClick={handleCalculate}
          disabled={loading}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Calculating...' : 'Calculate'}
        </button>

        {error && <p className="mt-2 text-red-600">{error}</p>}

       {result && (
  <div className="mt-6 p-4 border rounded-lg bg-blue-50 shadow-sm">
    <h2 className="text-lg font-semibold text-blue-800 mb-3">Calculation Summary</h2>

    <div className="space-y-2 text-sm text-blue-900">
      <div className="flex justify-between">
        <span className="font-medium">Calculated Present Value (PV):</span>
        <span className="font-bold text-blue-700">${result.calculated_pv}</span>
      </div>

      <hr className="my-2" />

      <div className="flex justify-between">
        <span>Future Value (FV):</span>
        <span>${result.inputs.fv}</span>
      </div>
      <div className="flex justify-between">
        <span>Payment (PMT):</span>
        <span>${result.inputs.pmt}</span>
      </div>
      <div className="flex justify-between">
        <span>Interest Rate (I/Y):</span>
        <span>{result.inputs.iy_percent}%</span>
      </div>
      <div className="flex justify-between">
        <span>Number of Periods (N):</span>
        <span>{result.inputs.n}</span>
      </div>
      <div className="flex justify-between">
        <span>Initial PV Input:</span>
        <span>${result.inputs.pv_input}</span>
      </div>
    </div>

    <button
      onClick={() => setShowModal(true)}
      className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      View Full JSON
    </button>
  </div>
)}


        {/* Modal Dialog */}
        <Dialog open={showModal} onClose={() => setShowModal(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <Dialog.Panel className="bg-white rounded max-w-sm w-full p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-700 hover:text-black"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <Dialog.Title className="text-xl font-bold mb-4">Detailed Result</Dialog.Title>
            <pre className="whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
          </Dialog.Panel>
        </Dialog>
      </div>
    </FinancialLayout>
  )
}
