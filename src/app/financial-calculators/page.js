'use client';
import { useState } from 'react';
import FinancialLayout from '@/components/FinancialLayout';

const SalaryCalculator = () => {
  const [hourlyRate, setHourlyRate] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState('');
  const [daysPerWeek, setDaysPerWeek] = useState('');
  const [holidays, setHolidays] = useState('');
  const [vacationDays, setVacationDays] = useState('');
  const [results, setResults] = useState(null);

  const calculateSalary = async () => {
    const payload = {
      hourlyRate,
      hoursPerWeek,
      daysPerWeek,
      holidays,
      vacationDays,
    };

    try {
      const res = await fetch('http://localhost:5000/calculate-salary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Something went wrong.');
        return;
      }

      setResults({
        annualSalary: data.annualSalary.toFixed(2),
        annualHours: data.annualHours.toFixed(2),
        effectiveWeeks: data.effectiveWeeks.toFixed(2),
      });
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Unable to connect to backend.');
    }
  };
  

  const clearFields = () => {
    setHourlyRate('');
    setHoursPerWeek('');
    setDaysPerWeek('');
    setHolidays('');
    setVacationDays('');
    setResults(null);
  };

  return (
    <FinancialLayout>
      <div className="flex flex-col items-center w-80 mr-96 bottom-20 bg-white text-gray-800 p-4 rounded shadow max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4">Salary Calculator</h1>
        {[
          { label: 'Salary amount ($ per Hour):', value: hourlyRate, setter: setHourlyRate },
          { label: 'Hours per week:', value: hoursPerWeek, setter: setHoursPerWeek },
          { label: 'Days per week:', value: daysPerWeek, setter: setDaysPerWeek },
          { label: 'Holidays per year:', value: holidays, setter: setHolidays },
          { label: 'Vacation days per year:', value: vacationDays, setter: setVacationDays },
        ].map((field, i) => (
          <div className="w-full mb-4" key={i}>
            <label className="block mb-1">{field.label}</label>
            <input
              type="number"
              value={field.value}
              onChange={(e) => field.setter(e.target.value)}
              placeholder="Enter value"
              className="w-full border rounded p-2"
            />
          </div>
        ))}

        <div className="flex space-x-2 w-full mb-4">
          <button onClick={calculateSalary} className="flex-1 bg-blue-500 text-white rounded p-2">
            Calculate
          </button>
          <button onClick={clearFields} className="flex-1 bg-red-500 text-white rounded p-2">
            Clear
          </button>
        </div>

        {results && (
          <div className="w-full text-center p-4 bg-gray-100 rounded">
            <p className="text-xl font-semibold">Annual Salary: ${results.annualSalary}</p>
            <p>Annual Hours: {results.annualHours}</p>
            <p>Effective Working Weeks: {results.effectiveWeeks}</p>
          </div>
        )}
      </div>
    </FinancialLayout>
  );
};

export default SalaryCalculator;
