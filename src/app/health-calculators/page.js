'use client';
import { useState } from "react";
import HealthLayout from '@/components/HealthLayout';

const paceData = {
  '1K': { pace: '1:12', distance: 1 },
  '3K': { pace: '3:35', distance: 3 },
  '5K': { pace: '5:58', distance: 5 },
  '10K': { pace: '11:57', distance: 10 },
  'Marathon': { pace: '50:25', distance: 42.195 },
  '½ Marathon': { pace: '25:13', distance: 21.0975 },
  '800 Meters': { pace: '2:00', distance: 0.8 }
};

export default function PaceCalculator() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [distance, setDistance] = useState(0);
  const [unit, setUnit] = useState("kilometers");
  const [results, setResults] = useState(null);

  const calculatePace = () => {
    const totalTimeInSeconds = (hours * 3600) + (minutes * 60) + seconds;

    if (totalTimeInSeconds <= 0 || distance <= 0) {
      alert("Please enter valid time and distance");
      return;
    }

    const pacePerUnitInSeconds = totalTimeInSeconds / distance;
    
    const paceHours = Math.floor(pacePerUnitInSeconds / 3600);
    const paceMinutes = Math.floor((pacePerUnitInSeconds % 3600) / 60);
    const paceSeconds = Math.round(pacePerUnitInSeconds % 60);
    
    const speedKmHr = (3600 / pacePerUnitInSeconds).toFixed(2);
    const speedMileHr = (speedKmHr / 1.60934).toFixed(2);
    const metersPerMinute = (60 / pacePerUnitInSeconds * 1000).toFixed(2);
    const metersPerSecond = (1 / pacePerUnitInSeconds).toFixed(3);

    setResults({
      pace: `Pace in different units: ${paceHours} hours, ${paceMinutes} minutes, and ${paceSeconds} seconds per ${unit}.`,
      speed: `Speed in different units: ${paceHours === 0 ? "" : Math.floor(totalTimeInSeconds / distance / 60)} minutes and ${Math.round((totalTimeInSeconds / distance) % 60)} seconds per mile, ${speedMileHr} miles/hour, ${speedKmHr} kilometers/hour, ${metersPerMinute} meters/minute, and ${metersPerSecond} meters/second.`
    });
  };

  const handleDistanceChange = (e) => {
    const eventName = e.target.value;
    setDistance(paceData[eventName]?.distance || 0);
    
    if (paceData[eventName]) {
      const [paceMinutes, paceSeconds] = paceData[eventName].pace.split(':').map(Number);
      setHours(0);
      setMinutes(paceMinutes);
      setSeconds(paceSeconds);
    } else {
      setHours(0);
      setMinutes(0);
      setSeconds(0);
    }
    setUnit("kilometers");
  };
   
  const clearPace = () => {
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    setDistance(0);
    setUnit("kilometers");
    setResults(null);
  }

  return (
    <HealthLayout>
      <div className='flex -ml-12'>
      <div className="p-4 max-w-md mx-auto w-80 bg-white rounded shadow mr-96">
        <h2 className="text-xl font-bold mb-4 text-black">Pace Calculator</h2>
        
        <div className="flex space-x-2 mb-2">
          <input type="number" className="border p-2 w-1/3 text-gray-800" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Hours" />
          <input type="number" className="border p-2 w-1/3 text-gray-800" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="Minutes" />
          <input type="number" className="border p-2 w-1/3 text-gray-800" value={seconds} onChange={(e) => setSeconds(e.target.value)} placeholder="Seconds" />
        </div>
        
        <div className="flex items-center mb-2 text-gray-800">
          <input type="number" className="border p-2 w-32 mr-2" value={distance} onChange={(e) => setDistance(e.target.value)} placeholder="Distance" />
          <select className="border p-2 w-32 text-gray-800" value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option value="miles">Miles</option>
            <option value="kilometers">Kilometers</option>
            <option value="Meters">Meters</option>
            <option value="Yards">Yards</option>
          </select>
        </div>

        <select className="border p-2 w-full mb-2 text-gray-800" onChange={handleDistanceChange}>
          <option value="">-- Or Pick an Event --</option>
          {Object.keys(paceData).map(event => (
            <option key={event} value={event}>{event}</option>
          ))}
        </select>

        <button onClick={calculatePace} className="bg-blue-500 text-white p-2 rounded mr-7 w-32">Calculate</button>
        <button onClick={clearPace} className="bg-red-500 text-white p-2 rounded w-32">Clear</button>
        
        {results && (
          <div className="p-2 text-gray-800 rounded">
            <p><strong>{results.pace}</strong></p>
            <p><strong>{results.speed}</strong></p>
          </div>
        )}
      </div>
      </div>
    </HealthLayout>
  );
}



