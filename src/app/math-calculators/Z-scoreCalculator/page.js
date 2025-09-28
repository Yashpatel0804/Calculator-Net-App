'use client';
import { useState } from 'react';
import MathLayout from '@/components/MathLayout';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function ZScoreTool() {
  const [x, setX] = useState('');
  const [mu, setMu] = useState('');
  const [sigma, setSigma] = useState('');
  const [zFromX, setZFromX] = useState(null);

  const [z, setZ] = useState('');
  const [probabilities, setProbabilities] = useState({
    lessThanZ: '',
    greaterThanZ: '',
    between0andZ: '',
    betweenNegZandZ: '',
    outsideNegZtoZ: '',
  });

  const [z1, setZ1] = useState('');
  const [z2, setZ2] = useState('');
  const [betweenZ1Z2, setBetweenZ1Z2] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');

  const calculateZ = async () => {
    const response = await fetch('/api/zscore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        x: parseFloat(x),
        mu: parseFloat(mu),
        sigma: parseFloat(sigma),
      }),
    });
    const data = await response.json();
    if (data.z !== undefined) setZFromX(data.z.toFixed(4));
    else setZFromX(null);
  };

  const calculateProbabilities = async () => {
    const response = await fetch('/api/probabilities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ z: parseFloat(z) }),
    });
    const data = await response.json();
    if (data.lessThanZ !== undefined) {
      setProbabilities(data);
    }
  };

  const calculateBetweenZs = async () => {
    const response = await fetch('/api/between', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        z1: parseFloat(z1),
        z2: parseFloat(z2),
      }),
    });
    const data = await response.json();
    if (data.betweenZ1Z2 !== undefined) {
      setBetweenZ1Z2(data.betweenZ1Z2);
    }
  };

  const openModal = (content) => {
    setModalContent(content);
    setIsModalOpen(true);
  };

  return (
    <MathLayout>
      <div className="max-w-md flex-1 -ml-16 mx-auto px-4 space-y-5">
        {/* Z from X */}
        <div className='bg-white text-black w-72 p-6 rounded-lg shadow-md mx-auto'>
          <h2 className="text-base font-bold mb-2">
            Z-score Calculator
            <button onClick={() => openModal('This section helps you calculate the Z-score from a raw score, mean, and standard deviation.')}
              className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
              <Info className="w-5 h-5" />
            </button>
          </h2>
          <div className="space-y-2">
            <input type="number" className="w-full border p-2 rounded" placeholder="Raw Score, x" value={x} onChange={(e) => setX(e.target.value)} />
            <input type="number" className="w-full border p-2 rounded" placeholder="Population Mean, μ" value={mu} onChange={(e) => setMu(e.target.value)} />
            <input type="number" className="w-full border p-2 rounded" placeholder="Standard Deviation, σ" value={sigma} onChange={(e) => setSigma(e.target.value)} />
          </div>
          <button onClick={calculateZ} className="bg-blue-500 text-white px-4 py-2 mt-3 rounded hover:bg-blue-600">Calculate</button>
          <button onClick={() => { setX(''); setMu(''); setSigma(''); setZFromX(null); }} className="ml-2 bg-red-500 px-4 py-2 border rounded text-white">Clear</button>
          {zFromX !== null && <div className="mt-4 text-green-700 font-semibold">Z = <span className="font-bold">{zFromX}</span></div>}
        </div>

        {/* Z to Probability */}
        <div className='bg-white text-black w-72 p-6 rounded-lg shadow-md mx-auto'>
          <h2 className="text-base font-bold mb-2">
            Z-score and Probability Converter
            <button onClick={() => openModal('This section helps you calculate probabilities associated with a given Z-score using the standard normal distribution.')}
              className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
              <Info className="w-5 h-5" />
            </button>
          </h2>
          <input type="number" className="w-full border p-2 rounded" placeholder="Z-score, Z" value={z} onChange={(e) => setZ(e.target.value)} />
          <button onClick={calculateProbabilities} className="bg-blue-500 text-white px-4 py-2 mt-3 rounded hover:bg-blue-600">Calculate</button>
          <button onClick={() => { setZ(''); setProbabilities({ lessThanZ: '', greaterThanZ: '', between0andZ: '', betweenNegZandZ: '', outsideNegZtoZ: '' }); }} className="ml-2 bg-red-500 px-4 py-2 border rounded text-white">Clear</button>
          {probabilities.lessThanZ && (
            <div className="mt-4 space-y-1 text-sm">
              <div>P(x &lt; Z): <strong>{probabilities.lessThanZ}</strong></div>
              <div>P(x &gt; Z): <strong>{probabilities.greaterThanZ}</strong></div>
              <div>P(0 &lt; x &lt; Z): <strong>{probabilities.between0andZ}</strong></div>
              <div>P(-Z &lt; x &lt; Z): <strong>{probabilities.betweenNegZandZ}</strong></div>
              <div>P(x &lt; -Z or x &gt; Z): <strong>{probabilities.outsideNegZtoZ}</strong></div>
            </div>
          )}
        </div>

        {/* Between two Zs */}
        <div className='bg-white text-black w-72 p-6 rounded-lg shadow-md mx-auto'>
          <h2 className="text-base font-bold mb-2">
            Probability Between Two Z-scores
            <button onClick={() => openModal('Enter two Z-scores to find the probability that a value lies between them.')}
              className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
              <Info className="w-5 h-5" />
            </button>
          </h2>
          <div className="space-y-2">
            <input type="number" className="w-full border p-2 rounded" placeholder="Left Bound, Z₁" value={z1} onChange={(e) => setZ1(e.target.value)} />
            <input type="number" className="w-full border p-2 rounded" placeholder="Right Bound, Z₂" value={z2} onChange={(e) => setZ2(e.target.value)} />
          </div>
          <button onClick={calculateBetweenZs} className="bg-blue-600 text-white px-4 py-2 mt-3 rounded hover:bg-blue-600">Calculate</button>
          <button onClick={() => { setZ1(''); setZ2(''); setBetweenZ1Z2(null); }} className="ml-2 bg-red-500 px-4 py-2 border rounded text-white">Clear</button>
          {betweenZ1Z2 !== null && (
            <div className="mt-4 text-green-700 font-semibold">
              P(Z₁ &lt; x &lt; Z₂) = <span className="font-bold">{betweenZ1Z2}</span>
            </div>
          )}
        </div>
      </div>

      {/* Explanation Section */}
      <div className="bg-white p-6 text-gray-800 rounded-lg shadow-lg text-sm px-6 w-96 mx-auto ">
        <h4 className="font-bold text-base">What is a Z-score?</h4>
        <p>A z-score (standard score) measures how far a value is from the mean in units of standard deviation.</p>
        <p><strong>Formula:</strong> z = (x - μ) / σ</p>
        <ul className="list-disc ml-5 mt-2">
          <li>x = raw score</li>
          <li>μ = population mean</li>
          <li>σ = standard deviation</li>
        </ul>
        <h4 className="font-bold mt-4 text-base">When to Use Z-scores?</h4>
        <ul className="list-disc ml-5 mt-2">
          <li>Compare values from different distributions</li>
          <li>Detect outliers</li>
          <li>Find probabilities under the normal curve</li>
          <li>Use in hypothesis testing (e.g., z-test)</li>
        </ul>
        <h4 className="font-bold mt-4 text-base">How to Use Z-Table?</h4>
        <p>Most Z-tables give you the area (or probability) to the left of a given Z-score in the standard normal distribution.</p>
        <p>Using a Z-table (also called the Standard Normal Table) helps you find the probability or area under the standard normal curve corresponding to a specific Z-score.</p>
        <h4 className="font-bold mt-4 text-base"> How to Read a Z-Table:</h4>
        <p>Let’s say you want to find the probability for:
        z=1.23</p>
        <li>Separate the Z-score:</li>
        <p>Row: Use the first 1 or 2 digits + tenths → 1.2</p>
        <p>Column: Use the hundredths place → 0.03</p>
        <li>Find the row for 1.2 and column 0.03.</li>
        <li>The intersection gives the probability:</li>
        <p>For z = 1.23, the table value is 0.8907.</p>
        <p>This means P(Z  1.23) = 0.8907, or 89.07% of values are below that z-score.</p>
        <h4 className="font-bold mt-4 text-base"> Where to Find a Z-table:</h4>
        <p>You can find printable Z-tables on many educational websites like:</p>
        <p>Z-table at ZTable.net</p>
      </div>

      {/* Info Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
            <Dialog.Title className="text-xl font-bold text-black">Z-score Calculator Help</Dialog.Title>
            <Dialog.Description className="mt-4 text-gray-600">{modalContent}</Dialog.Description>
            <div className="mt-6">
              <button onClick={() => setIsModalOpen(false)} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </MathLayout>
  );
}
