// app/confidence-interval/page.jsx
"use client";

import { useState } from "react";
import MathLayout from "@/components/MathLayout";

export default function ConfidenceIntervalCalculator() {
  const [sampleSize, setSampleSize] = useState(50);
  const [sampleMean, setSampleMean] = useState(20.6);
  const [standardDeviation, setStandardDeviation] = useState(3.2);
  const [confidenceLevel, setConfidenceLevel] = useState(95);
  const [interval, setInterval] = useState(null);

  const calculate = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/confidence-interval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sampleSize,
          sampleMean,
          standardDeviation,
          confidenceLevel,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setInterval(data);
      } else {
        alert(data.error || 'Something went wrong!');
      }
    } catch (error) {
      console.error(error);
      alert('Error calculating confidence interval.');
    }
  };
  

  const clear = () => {
    setSampleSize('');
    setSampleMean('');
    setStandardDeviation('');
    setConfidenceLevel('');
    setInterval(null);
  };

  return (
    <MathLayout>
        <div className="flex-1 -ml-12">
      <div className="bg-white text-black w-72 p-6 rounded-lg shadow-md max-w-lg mx-auto ">
      <h1 className="text-bg font-bold mb-4">Confidence Interval Calculator</h1>

      <div className="space-y-4 max-w-md">
        <div>
          <label className="block font-medium">Sample size (n)</label>
          <input
            type="number"
            value={sampleSize}
            onChange={(e) => setSampleSize(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium">Sample Mean (X̄)</label>
          <input
            type="number"
            value={sampleMean}
            onChange={(e) => setSampleMean(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium">Standard Deviation (σ or s)</label>
          <input
            type="number"
            value={standardDeviation}
            onChange={(e) => setStandardDeviation(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium">Confidence Level (%)</label>
          <input
            type="number"
            value={confidenceLevel}
            onChange={(e) => setConfidenceLevel(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={calculate} className="bg-blue-600 flex-1 text-white px-4 py-2 rounded">
            Calculate
          </button>
          <button onClick={clear} className="bg-red-500  text-white flex-1 px-4 py-2 rounded">
            Clear
          </button>
        </div>

        {interval && (
          <div className="bg-white p-2 rounded mt-4">
            <h2 className="text-lg font-semibold mb-2">Result</h2>
            <p>
              Confidence Interval: <strong>{sampleMean} ± {interval.marginOfError.toFixed(3)} (±{interval.percentError.toFixed(1)}%)</strong> [
              {interval.lower.toFixed(3)} – {interval.upper.toFixed(3)}]
            </p>
          </div>
        )}
      </div>
      </div>

      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1  mt-4 mx-auto max-w-xl">
      <h4 className='font-bold'> Interpreting Confidence Intervals</h4>
      <p>Confidence intervals can be expressed in different formats:</p>
      <li>Point ± Margin of Error:
      30 ± 4</li>
      <li>Point ± Percentage:
      30 ± 13.3% (if margin is 4)</li>
      <li>Range Format:
      [26 – 34]</li>
      <h4 className='font-bold'>Why Use Confidence Intervals?</h4>
      <p>Confidence intervals offer more insight than a single estimate by showing a range where the true value likely falls. Instead of saying “the average is 30,” you say “it’s likely between 26 and 34,” which better reflects uncertainty and improves accuracy.</p>
      </div>
      </div>

           {/* Confidence Interval content here */}
      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
      <h2 className='font-bold'>What is Confidence Interval calculator?</h2>
      <p>A Confidence Interval Calculator is a tool used in statistics to estimate a range of values that is likely to contain a population parameter—most commonly the mean or proportion—based on sample data. It tells you how confident you can be that the true value lies within that range.</p>
      <p>If you're estimating the average of something (like height, weight, income, etc.) from a sample, the confidence interval tells you the range where the true average of the entire population is likely to be found.</p>
      <h4 className='font-bold'>How It Works?</h4>
      <p>Confidence intervals are calculated using data collected from a sample and a confidence level, which reflects how sure we are that the calculated range contains the actual population parameter.</p>
      <p>Common confidence levels include 90%, 95%, and 99%. A 95% confidence level, for instance, means that if we were to repeat the sampling process many times, approximately 95% of the resulting intervals would contain the true population value.</p>
      <p>It’s important to understand that the confidence level does not mean there's a 95% chance that the interval you calculated contains the true value. In reality, the calculated interval either does or does not contain the true parameter—but we don’t know which is the case. What we do know is that the process used to compute that interval is correct 95% of the time.</p>
      <p>Let’s say you survey 40 people and find that their average commuting time is 30 minutes, with a 95% confidence interval of ±4 minutes. This means the range:
      30±4⇒[26,34]...is where you're 95% confident the true average commute time for the entire population falls—based on your sample and chosen method.</p>
      <h4 className='font-bold'></h4>
      <p></p>
      </div>
    </MathLayout>
  );
}