// 'use client';
// //import HealthLayout from '@/components/HealthLayout';
// import { useState } from 'react';

// export default function GFRCalculator() {
//   const [creatinine, setCreatinine] = useState('');
//   const [unit, setUnit] = useState('mg/dL');
//   const [age, setAge] = useState('');
//   const [gender, setGender] = useState('male');
//   const [race, setRace] = useState('not_black');
//   const [results, setResults] = useState(null);

//   const clear = () => {
//     setCreatinine('');
//     setUnit('mg/dL');
//     setAge('');
//     setGender('male');
//     setRace('not_black');
//     setResults(null);
//   };

//   const calculateGFR = () => {
//     const scr = parseFloat(creatinine);
//     const a = parseFloat(age);
//     if (isNaN(scr) || isNaN(a)) return;

//     const isFemale = gender === 'female';
//     const isBlack = race === 'black';

//     // MDRD Formula
//     let mdrd = 175 * Math.pow(scr, -1.154) * Math.pow(a, -0.203);
//     if (isFemale) mdrd *= 0.742;
//     if (isBlack) mdrd *= 1.212;

//     // CKD-EPI Formula (simplified version)
//     const k = isFemale ? 0.7 : 0.9;
//     const alpha = isFemale ? -0.329 : -0.411;
//     const minScr = Math.min(scr / k, 1);
//     const maxScr = Math.max(scr / k, 1);
//     let ckd = 141 * Math.pow(minScr, alpha) * Math.pow(maxScr, -1.209) * Math.pow(0.993, a);
//     if (isFemale) ckd *= 1.018;
//     if (isBlack) ckd *= 1.159;

//     // Mayo Formula
//     let mayo = 0;
//     if (scr <= 0.8) {
//       mayo = 107.3 / (scr / 0.8);
//     } else {
//       mayo = 107.3 / Math.pow(scr / 0.8, 1.5);
//     }
//     mayo *= Math.pow(0.996, a);

//     setResults({
//       mdrd: mdrd.toFixed(1),
//       ckd: ckd.toFixed(1),
//       mayo: mayo.toFixed(1),
//     });
//   };

// //   return (
//     <div className="max-w-xl text-black mx-auto p-4 border rounded shadow-md space-y-4">
//       <h2 className="text-xl font-bold">GFR Calculator</h2>

//       <div className="flex gap-2 items-center">
//         <label>Serum creatinine (S<sub>Cr</sub>):</label>
//         <input
//           type="text"
//           value={creatinine}
//           onChange={e => setCreatinine(e.target.value)}
//           className="border px-2 py-1 w-24"
//         />
//         <select value={unit} onChange={e => setUnit(e.target.value)} className="border px-2 py-1">
//           <option>mg/dL</option>
//           <option>µmol/L</option>
//         </select>
//       </div>

//       <div>
//         <label>Age:</label>
//         <input
//           type="text"
//           value={age}
//           onChange={e => setAge(e.target.value)}
//           className="border px-2 py-1 ml-2 w-24"
//         />
//       </div>

//       <div className="flex items-center gap-4">
//         <label>Gender:</label>
//         <label><input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={e => setGender(e.target.value)} /> Male</label>
//         <label><input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={e => setGender(e.target.value)} /> Female</label>
//       </div>

//       <div className="flex items-center gap-4">
//         <label>Race:</label>
//         <label><input type="radio" name="race" value="black" checked={race === 'black'} onChange={e => setRace(e.target.value)} /> Black</label>
//         <label><input type="radio" name="race" value="not_black" checked={race === 'not_black'} onChange={e => setRace(e.target.value)} /> Not Black</label>
//       </div>

//       <div className="flex gap-4">
//         <button onClick={calculateGFR} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
//         <button onClick={clear} className="bg-gray-300 px-4 py-2 rounded">Clear</button>
//       </div>

//       {results && (
//         <div className="space-y-2 mt-4">
//           <table className="w-full border">
//             <thead>
//               <tr className="bg-blue-200">
//                 <th className="border px-2">Formula</th>
//                 <th className="border px-2">Result</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr><td className="border px-2">MDRD</td><td className="border px-2">{results.mdrd} mL/min/1.73 m²</td></tr>
//               <tr><td className="border px-2">CKD-EPI</td><td className="border px-2">{results.ckd} mL/min/1.73 m²</td></tr>
//               <tr><td className="border px-2">Mayo</td><td className="border px-2">{results.mayo} mL/min/1.73 m²</td></tr>
//             </tbody>
//           </table>

//           <h3 className="font-semibold mt-4">Chronic Kidney Disease Stages</h3>
//           <table className="w-full border text-sm">
//             <thead className="bg-blue-100">
//               <tr>
//                 <th className="border px-2">Stage</th>
//                 <th className="border px-2">GFR Value (mL/min/1.73 m²)</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr><td className="border px-2">Normal</td><td className="border px-2">90+ or above and no proteinuria</td></tr>
//               <tr><td className="border px-2">CKD1</td><td className="border px-2">90+ with evidence of kidney damage</td></tr>
//               <tr><td className="border px-2">CKD2 (Mild)</td><td className="border px-2">60 to 89 with kidney damage</td></tr>
//               <tr><td className="border px-2">CKD3 (Moderate)</td><td className="border px-2">30 to 59</td></tr>
//               <tr><td className="border px-2">CKD4 (Severe)</td><td className="border px-2">15 to 29</td></tr>
//               <tr><td className="border px-2">CKD5 (Failure)</td><td className="border px-2">&lt;15</td></tr>
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }






'use client';
import { useState } from 'react';
import HealthLayout from '@/components/HealthLayout';
export default function GFRSchwartzCalculator() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [race, setRace] = useState('not_black');
  const [results, setResults] = useState(null);

  const [creatinine, setCreatinine] = useState('');
  const [unit, setUnit] = useState('mg/dL');
  const [height, setHeight] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [result, setResult] = useState(null);

  const clearGFR = () => {
    setCreatinine('');
    setUnit('mg/dL');
    setAge('');
    setGender('male');
    setRace('not_black');
    setResults(null);
  };

  const clear = () => {
    setCreatinine('');
    setUnit('mg/dL');
    setHeight('');
    setHeightUnit('cm');
    setResult(null);
  };

  const calculate = async () => {
  const res = await fetch('http://localhost:5000/api/gfr/child', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      creatinine, height, unit, heightUnit
    })
  });
  const data = await res.json();
  if (data.result) setResult(data.result);
};

  const calculateGFR = async () => {
  const res = await fetch('http://localhost:5000/api/gfr/adult', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      creatinine, age, gender, race, unit
    })
  });
  const data = await res.json();
  setResults(data);
};

  return (
    <HealthLayout>
    <div className='flex -ml-12'> 
    <div className="space-y-4">
      {/* GFR for adults */}
      <div className="max-w-xl text-black mx-auto w-80 bg-white p-4  rounded shadow-md space-y-4">
        <h2 className="text-lg font-bold">GFR Calculator (Adults)</h2>

        <div className="flex gap-2 items-center">
          <label>Serum creatinine (S<sub>Cr</sub>):</label>
          <input
            type="text"
            value={creatinine}
            onChange={e => setCreatinine(e.target.value)}
            className="border px-2 py-1 w-24"
          />
          <select value={unit} onChange={e => setUnit(e.target.value)} className="border px-2 py-1">
            <option>mg/dL</option>
            <option>µmol/L</option>
          </select>
        </div>

        <div>
          <label>Age:</label>
          <input
            type="text"
            value={age}
            onChange={e => setAge(e.target.value)}
            className="border px-2 py-1 ml-2 w-24"
          />
        </div>

        <div className="flex items-center gap-4">
          <label>Gender:</label>
          <label>
            <input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={e => setGender(e.target.value)} /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={e => setGender(e.target.value)} /> Female
          </label>
        </div>

        <div className="flex items-center gap-4">
          <label>Race:</label>
          <label>
            <input type="radio" name="race" value="black" checked={race === 'black'} onChange={e => setRace(e.target.value)} /> Black
          </label>
          <label>
            <input type="radio" name="race" value="not_black" checked={race === 'not_black'} onChange={e => setRace(e.target.value)} /> Not Black
          </label>
        </div>

        <div className="flex gap-4">
          <button onClick={calculateGFR} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
          <button onClick={clearGFR} className="bg-gray-300 px-4 py-2 rounded">Clear</button>
        </div>

        {results && (
          <div className="space-y-2 mt-4">
            <table className="w-full border">
              <thead>
                <tr className="bg-blue-200">
                  <th className="border px-2">Formula</th>
                  <th className="border px-2">Result</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border px-2">MDRD</td><td className="border px-2">{results.mdrd} mL/min/1.73 m²</td></tr>
                <tr><td className="border px-2">CKD-EPI</td><td className="border px-2">{results.ckd} mL/min/1.73 m²</td></tr>
                <tr><td className="border px-2">Mayo</td><td className="border px-2">{results.mayo} mL/min/1.73 m²</td></tr>
              </tbody>
            </table>

            <h3 className="font-semibold mt-4">Chronic Kidney Disease Stages</h3>
            <table className="w-full border text-sm">
              <thead className="bg-blue-100">
                <tr>
                  <th className="border px-2">Stage</th>
                  <th className="border px-2">GFR Value (mL/min/1.73 m²)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border px-2">Normal</td><td className="border px-2">90+ or above and no proteinuria</td></tr>
                <tr><td className="border px-2">CKD1</td><td className="border px-2">90+ with evidence of kidney damage</td></tr>
                <tr><td className="border px-2">CKD2 (Mild)</td><td className="border px-2">60 to 89 with kidney damage</td></tr>
                <tr><td className="border px-2">CKD3 (Moderate)</td><td className="border px-2">30 to 59</td></tr>
                <tr><td className="border px-2">CKD4 (Severe)</td><td className="border px-2">15 to 29</td></tr>
                <tr><td className="border px-2">CKD5 (Failure)</td><td className="border px-2">&lt;15</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* GFR for children (Schwartz) */}
      <div className="max-w-md mx-auto p-4 w-80 bg-white mb-10 shadow rounded text-black space-y-4">
        <h2 className="text-lg font-bold">GFR Calculator for Children (Schwartz Formula)</h2>

        <div className="flex gap-2 items-center">
          <label>Serum creatinine (S<sub>Cr</sub>):</label>
          <input
            type="text"
            value={creatinine}
            onChange={e => setCreatinine(e.target.value)}
            className="border px-2 py-1 w-20"
          />
          <select value={unit} onChange={e => setUnit(e.target.value)} className="border px-2 py-1">
            <option>mg/dL</option>
            <option>µmol/L</option>
          </select>
        </div>

        <div className="flex gap-2 items-center">
          <label>Height:</label>
          <input
            type="text"
            value={height}
            onChange={e => setHeight(e.target.value)}
            className="border px-2 py-1 w-20"
          />
          <select value={heightUnit} onChange={e => setHeightUnit(e.target.value)} className="border px-2 py-1">
            <option value="cm">cm</option>
            <option value="inch">inch</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button onClick={calculate} className="bg-green-600 text-white px-4 py-2 rounded">Calculate</button>
          <button onClick={clear} className="bg-gray-300 px-4 py-2 rounded">Clear</button>
        </div>

        {result && (
          <div className="mt-4 text-lg">
            <strong>{result} mL/min/1.73 m²</strong>
          </div>
        )}
      </div>
    </div>
    </div>
    </HealthLayout>
  );
}