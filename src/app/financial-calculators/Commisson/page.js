'use client';

import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';

export default function CommissionCalculatorTabs() {
  const [activeTab, setActiveTab] = useState('flat');

  // Flat Commission State
  const [salesPrice, setSalesPrice] = useState('');
  const [commissionRate, setCommissionRate] = useState('');
  const [commission, setCommission] = useState(null);

  // Tiered Commission State
  const [tieredSalesPrice, setTieredSalesPrice] = useState('');
  const [tiers, setTiers] = useState([
    { from: '0', to: '20000', rate: '3', type: '%' },
    { from: '20000', to: '', rate: '5', type: '%' },
    { from: '', to: '', rate: '', type: '%' },
    { from: '', to: '', rate: '', type: '%' },
    { from: '', to: '', rate: '', type: '%' },
    { from: '', to: '', rate: '', type: '%' }
  ]);
  const [result, setResult] = useState(null);
  const [breakdown, setBreakdown] = useState([]);

  const API_BASE = 'http://localhost:5000/api';

  const handleFlatCalculate = async () => {
    try {
      const res = await fetch(`${API_BASE}/flat-commission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ salesPrice, commissionRate })
      });
      const data = await res.json();
      if (res.ok) {
        setCommission(data.commission);
      } else {
        alert(data.error || 'Error calculating commission');
      }
    } catch (e) {
      alert('Error connecting to server');
    }
  };

  const handleFlatClear = () => {
    setSalesPrice('');
    setCommissionRate('');
    setCommission(null);
  };

  const handleTierChange = (index, key, value) => {
    const updatedTiers = [...tiers];
    updatedTiers[index][key] = value;
    setTiers(updatedTiers);
  };

  const handleTieredCalculate = async () => {
    try {
      const res = await fetch(`${API_BASE}/tiered-commission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tieredSalesPrice, tiers })
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data.totalCommission);
        setBreakdown(data.breakdown);
      } else {
        alert(data.error || 'Error calculating tiered commission');
      }
    } catch (e) {
      alert('Error connecting to server');
    }
  };

  const handleTieredClear = () => {
    setTieredSalesPrice('');
    setTiers([
      { from: '0', to: '20000', rate: '3', type: '%' },
      { from: '20000', to: '', rate: '5', type: '%' },
      { from: '', to: '', rate: '', type: '%' },
      { from: '', to: '', rate: '', type: '%' },
      { from: '', to: '', rate: '', type: '%' },
      { from: '', to: '', rate: '', type: '%' }
    ]);
    setResult(null);
    setBreakdown([]);
  };

  return (
    <FinancialLayout>
      <div className="flex-1 -ml-96">
        <div className="max-w-xl mx-auto w-80 p-4 border rounded bg-white shadow text-black">
          <h2 className="text-base font-bold mb-4">Tiered/Commission Calculator</h2>
          <div className="flex mb-4">
            <button
              className={`px-4 py-2 rounded-t ${activeTab === 'flat' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setActiveTab('flat')}
            >
              Flat Commission
            </button>
            <button
              className={`px-4 py-2 rounded-t ${activeTab === 'tiered' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setActiveTab('tiered')}
            >
              Tiered Commission
            </button>
          </div>

          {activeTab === 'flat' && (
            <div>
              <div className="mb-4">
                <label className="block mb-1">Sales Price</label>
                <input
                  type="text"
                  value={salesPrice}
                  onChange={(e) => setSalesPrice(e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="$200,000"
                />
              </div>

              <div className="mb-4">
                <label className="block mb-1">Commission Rate</label>
                <div className="flex items-center">
                  <input
                    type="text"
                    value={commissionRate}
                    onChange={(e) => setCommissionRate(e.target.value)}
                    className="w-full p-2 border rounded"
                    placeholder="3"
                  />
                  <span className="ml-2">%</span>
                </div>
              </div>

              <div className="mb-4">
                <label className="block mb-1">Commission</label>
                <input
                  type="text"
                  readOnly
                  value={commission !== null ? `$${commission.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : ''}
                  className="w-full p-2 border rounded bg-gray-100"
                  placeholder="$0.00"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleFlatCalculate}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded"
                >
                  Calculate
                </button>
                <button
                  onClick={handleFlatClear}
                  className="flex-1 bg-gray-400 text-white px-4 py-2 rounded"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {activeTab === 'tiered' && (
            <div>
              <label className="block mb-2">Sales Price</label>
              <input
                className="border p-2 w-full mb-4"
                value={tieredSalesPrice}
                onChange={(e) => setTieredSalesPrice(e.target.value)}
                placeholder="$200,000"
              />

              <div className="mb-4">
                <p className="font-semibold mb-2">Tiered Commission Structure:</p>
                <div className="grid grid-cols-5 gap-1 text-sm font-bold mb-1">
                  <span>From</span>
                  <span>To</span>
                  <span>Rate</span>
                  <span>%/$</span>
                  <span></span>
                </div>
                {tiers.map((tier, i) => (
                  <div className="grid grid-cols-5 gap-1 mb-1" key={i}>
                    <input
                      className="border p-1 text-sm"
                      value={tier.from}
                      onChange={(e) => handleTierChange(i, 'from', e.target.value)}
                      placeholder="0"
                    />
                    <input
                      className="border p-1 text-sm"
                      value={tier.to}
                      onChange={(e) => handleTierChange(i, 'to', e.target.value)}
                      placeholder=""
                    />
                    <input
                      className="border p-1 text-sm"
                      value={tier.rate}
                      onChange={(e) => handleTierChange(i, 'rate', e.target.value)}
                      placeholder="3"
                    />
                    <select
                      className="border p-1 text-sm"
                      value={tier.type}
                      onChange={(e) => handleTierChange(i, 'type', e.target.value)}
                    >
                      <option value="%">%</option>
                      <option value="$">$</option>
                    </select>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleTieredCalculate}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded"
                >
                  Calculate
                </button>
                <button
                  onClick={handleTieredClear}
                  className="flex-1 bg-gray-400 text-white px-4 py-2 rounded"
                >
                  Clear
                </button>
              </div>

              {result !== null && (
                <div className="mt-4">
                  <label className="block mb-1">Total Commission</label>
                  <input
                    type="text"
                    readOnly
                    value={`$${result.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                    className="w-full p-2 border rounded bg-gray-100"
                  />
                  {breakdown.length > 0 && (
                    <div className="mt-2 text-sm">
                      <p className="font-semibold">Breakdown:</p>
                      <ul>
                        {breakdown.map((item, i) => (
                          <li key={i}>{item.range}: {item.commission}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </FinancialLayout>
  );
}
