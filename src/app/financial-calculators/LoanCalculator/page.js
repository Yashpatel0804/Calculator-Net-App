'use client';
import { useState, useRef } from 'react';
import FinancialLayout from '@/components/FinancialLayout';
export default function LoanCalculators() {
  const defaultAmount = 100000;
  const defaultYears = 10;
  const defaultRate = 6;

  // Refs for printing
  const amortRef = useRef(null);
  const deferRef = useRef(null);
  const bondRef = useRef(null);

  // Amortized Loan
  const [amortInputs, setAmortInputs] = useState({
    amount: defaultAmount,
    years: defaultYears,
    rate: defaultRate,
  });
  const [amortResults, setAmortResults] = useState(null);

  const calculateAmortized = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/amortized', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(amortInputs),
    });
    const data = await response.json();
    setAmortResults(data);
  } catch (error) {
    console.error('Error calculating amortized loan:', error);
  }
};


  // Deferred Loan
  const [deferInputs, setDeferInputs] = useState({
    amount: defaultAmount,
    years: defaultYears,
    rate: defaultRate,
  });
  const [deferResults, setDeferResults] = useState(null);

const calculateDeferred = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/deferred', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(deferInputs),
    });
    const data = await response.json();
    setDeferResults(data);
  } catch (error) {
    console.error('Error calculating deferred loan:', error);
  }
};


  // Bond Calculator
  const [bondInputs, setBondInputs] = useState({
    futureValue: defaultAmount,
    years: defaultYears,
    rate: defaultRate,
  });
  const [bondResults, setBondResults] = useState(null);

  const calculateBond = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/bond', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bondInputs),
    });
    const data = await response.json();
    setBondResults(data);
  } catch (error) {
    console.error('Error calculating bond:', error);
  }
};


  // Reset function
  const resetState = (setInputs, setResults, initialInputs) => {
    setInputs(initialInputs);
    setResults(null);
  };

  // Print utility
  const printResults = (ref, title) => {
    if (ref.current) {
      const printWindow = window.open('', '', 'height=600,width=800');
      if (printWindow) {
        printWindow.document.write('<html><head><title>' + title + '</title>');
        printWindow.document.write('<style>body{font-family:sans-serif;padding:20px;}h1{color:#2563eb;}</style>');
        printWindow.document.write('</head><body>');
        printWindow.document.write('<h1>' + title + '</h1>');
        printWindow.document.write(ref.current.innerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  // Input field component
  const InputField = ({ label, value, onChange }) => (
    <div className="mb-2">
      <label className="block text-sm font-semibold">{label}</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        className="w-full border px-2 py-1 rounded"
      />
    </div>
  );

  // Result box component
  const ResultBox = ({ title, children }) => (
    <div className="mt-4 p-4 bg-green-100 rounded shadow print:shadow-none">
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      {children}
    </div>
  );

  return (
    <FinancialLayout>
      <div className='flex -ml-16'>
    <div className="max-w-xl mx-auto  w-80 space-y-4 text-black p-4 print:text-black">
      {/* Amortized Loan */}
      <div className="max-w-xl mx-auto p-4  text-black space-y-4 bg-white shadow rounded">
        <h2 className="text-lg font-bold mb-4">Amortized Loan: Paying Back a Fixed Amount Periodically</h2>
        <InputField
          label="Loan Amount"
          value={amortInputs.amount}
          onChange={(e) =>
            setAmortInputs({ ...amortInputs, amount: Number(e.target.value) })
          }
        />
        <InputField
          label="Loan Term (years)"
          value={amortInputs.years}
          onChange={(e) =>
            setAmortInputs({ ...amortInputs, years: Number(e.target.value) })
          }
        />
        <InputField
          label="Interest Rate (%)"
          value={amortInputs.rate}
          onChange={(e) =>
            setAmortInputs({ ...amortInputs, rate: Number(e.target.value) })
          }
        />
        <div className="flex gap-4">
          <button
            onClick={calculateAmortized}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={() =>
              resetState(setAmortInputs, setAmortResults, {
                amount: defaultAmount,
                years: defaultYears,
                rate: defaultRate,
              })
            }
            className="bg-red-500  hover:bg-red-600  text-white px-4 py-2 rounded"
          >
            Clear
          </button>
        </div>
        {amortResults && (
          <div ref={amortRef}>
            <div className=''>
            <div title="Amortized Loan Calculator">
              <button
              onClick={() => printResults(amortRef, 'Amortized Loan Results')}
              className="text-blue-600 px-4 py-2  rounded ml-48  text-base print:hidden"
            >
              Print
            </button>
                
              <p>Monthly Payment: ${amortResults.monthly}</p>
              <p>Total of Payments: ${amortResults.total}</p>
              <p>Total Interest: ${amortResults.interest}</p>            
            </div> 
            </div>        
          </div>
        )}
      </div>

      {/* Deferred Loan */}
      <div className="bg-white shadow-md rounded p-4 space-y-4 print:bg-white">
        <h2 className="text-lg font-bold mb-4">
        Deferred Payment Loan: Paying Back a Lump Sum Due at Maturity
        </h2>
        <InputField
          label="Loan Amount"
          value={deferInputs.amount}
          onChange={(e) =>
            setDeferInputs({ ...deferInputs, amount: Number(e.target.value) })
          }
        />
        <InputField
          label="Loan Term (years)"
          value={deferInputs.years}
          onChange={(e) =>
            setDeferInputs({ ...deferInputs, years: Number(e.target.value) })
          }
        />
        <InputField
          label="Interest Rate (%)"
          value={deferInputs.rate}
          onChange={(e) =>
            setDeferInputs({ ...deferInputs, rate: Number(e.target.value) })
          }
        />
        <div className="flex gap-4">
          <button
            onClick={calculateDeferred}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={() =>
              resetState(setDeferInputs, setDeferResults, {
                amount: defaultAmount,
                years: defaultYears,
                rate: defaultRate,
              })
            }
            className="bg-red-500 hover-bg-red-600 text-white px-4 py-2 rounded"
          >
            Clear
          </button>
        </div>
        {deferResults && (
          <div ref={deferRef}>
            <div className=''>
            <div title="Deferred Payment Loan Calculator">
            <button
              onClick={() => printResults(deferRef, 'Deferred Loan Results')}
              className="text-blue-600 px-4 py-2  rounded ml-48  text-base print:hidden"
            >
              Print
            </button>
              <p>Amount Due at Maturity: ${deferResults.futureValue}</p>
              <p>Total Interest: ${deferResults.interest}</p>
            </div>
            
          </div>
          </div>
        )}
      </div>
      

      {/* Bond Calculator */}
      <div className="bg-white shadow-md rounded p-4 mb-6 print:bg-white">
        <h2 className="text-lg font-bold mb-4">
        Bond: Paying Back a Predetermined Amount Due at Loan Maturity
        </h2>
        <InputField
          label="Future Value (Maturity Amount)"
          value={bondInputs.futureValue}
          onChange={(e) =>
            setBondInputs({ ...bondInputs, futureValue: Number(e.target.value) })
          }
        />
        <InputField
          label="Loan Term (years)"
          value={bondInputs.years}
          onChange={(e) =>
            setBondInputs({ ...bondInputs, years: Number(e.target.value) })
          }
        />
        <InputField
          label="Interest Rate (%)"
          value={bondInputs.rate}
          onChange={(e) =>
            setBondInputs({ ...bondInputs, rate: Number(e.target.value) })
          }
        />
        <div className="flex gap-4">
          <button
            onClick={calculateBond}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate
          </button>
          <button
            onClick={() =>
              resetState(setBondInputs, setBondResults, {
                futureValue: defaultAmount,
                years: defaultYears,
                rate: defaultRate,
              })
            }
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Clear
          </button>
        </div>
        {bondResults && (
          <div ref={bondRef}>
            <div title="Bond Calculator">
            <button
              onClick={() => printResults(bondRef, 'Bond Calculator Results')}
              className="text-blue-600 px-4 py-2  rounded ml-48 text-base print:hidden"
            >
              Print
            </button>
              <p>Amount Received Today: ${bondResults.presentValue}</p>
              <p>Total Interest: ${bondResults.interest}</p>
            </div>
          
          </div>
        )}
      </div>
    </div>
    </div>
    </FinancialLayout>
  );
}
