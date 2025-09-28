'use client';
import { useState } from "react";
import MathLayout from '@/components/MathLayout';


const SampleSizeCalculator = () => {
  const [confidenceLevel, setConfidenceLevel] = useState("95%");
  const [sampleSize, setSampleSize] = useState("");
  const [populationSize, setPopulationSize] = useState("");
  const [populationProportion, setPopulationProportion] = useState("50");
  const [marginOfErrorInput, setMarginOfErrorInput] = useState("5");
  const [marginOfErrorResult, setMarginOfErrorResult] = useState(null);
  const [sampleSizeResult, setSampleSizeResult] = useState(null);

  const calculateMarginOfError = async () => {
    const response = await fetch('http://localhost:5000/calculate_margin_of_error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        confidenceLevel,
        sampleSize,
        populationSize,
        populationProportion
      })
    });

    if (response.ok) {
      const data = await response.json();
      setMarginOfErrorResult(data.marginOfErrorResult);
    } else {
      alert('Failed to fetch the margin of error');
    }
  };

  const calculateSampleSize = async () => {
    const response = await fetch('http://localhost:5000/calculate_sample_size', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        confidenceLevel,
        marginOfErrorInput,
        populationSize,
        populationProportion
      })
    });

    if (response.ok) {
      const data = await response.json();
      setSampleSizeResult(data.sampleSizeResult);
    } else {
      alert('Failed to fetch the sample size');
    }
  };

  const clear = () => {
    setConfidenceLevel("95%");
    setSampleSize("");
    setPopulationSize("");
    setPopulationProportion("50");
    setMarginOfErrorInput("5");
    setMarginOfErrorResult(null);
    setSampleSizeResult(null);
  };

  
  return (
    <MathLayout>
      <div className="flex-1 space-y-4 -ml-16">
      <div className="flex flex-col lg:flex-row items-start gap-6 px-4">
        {/* Sample Size Calculator */}
        <div className="bg-white p-4 text-black rounded-lg w-72 shadow-lg space-y-4">
          <h2 className="text-base font-bold mb-1">Find Out The Sample Size</h2>
          <p className="text-sm mb-3">This calculator computes the minimum number of necessary samples to meet the desired statistical constraints.</p>
          <div className="space-y-2">
            <div>
              <label>Confidence Level:</label>
              <select
                className="w-full border rounded p-1"
                value={confidenceLevel}
                onChange={(e) => setConfidenceLevel(e.target.value)}
              >
                <option value="70%">70%</option>
                <option value="75%">75%</option>
                <option value="80%">80%</option>
                <option value="85%">85%</option>
                <option value="90%">90%</option>
                <option value="95%">95%</option>
                <option value="98%">98%</option>
                <option value="99%">99%</option>
                <option value="99.9%">99.9%</option>
                <option value="99.99%">99.99%</option>
                <option value="99.999%">99.999%</option>
                
              </select>
            </div>
            <div>
              <label>Margin of Error (%):</label>
              <input
                type="number"
                className="w-full border rounded p-1"
                value={marginOfErrorInput}
                onChange={(e) => setMarginOfErrorInput(e.target.value)}
              />
            </div>
            <div>
              <label>Population Proportion (%):</label>
              <input
                type="number"
                className="w-full border rounded p-1"
                value={populationProportion}
                onChange={(e) => setPopulationProportion(e.target.value)}
              />
              <small>Use 50% if not sure</small>
            </div>
            <div>
              <label>Population Size (optional):</label>
              <input
                type="number"
                className="w-full border rounded p-1"
                value={populationSize}
                onChange={(e) => setPopulationSize(e.target.value)}
              />
              <small>Leave blank if unlimited population size</small>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button onClick={calculateSampleSize} className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded">Calculate</button>
              <button onClick={clear} className="hover:bg-red-700 bg-red-500 text-white py-1 px-3 rounded">Clear</button>
            </div>
            {sampleSizeResult && (
              <div className="mt-2 font-semibold">
                {sampleSizeResult}
              </div>
            )}
          </div>
        </div>
        </div>
        {/* Margin of Error Calculator */}
     
        <div className="bg-white p-4 text-gray-800 ml-5 rounded-lg shadow-lg space-y-4 w-72">
          <h2 className="text-base font-bold mb-1">Find Out the Margin of Error</h2>
          <p className="text-sm mb-3">This calculator gives out the margin of error or confidence interval of observation or survey.</p>
          <div className="space-y-2">
            <div>
              <label>Confidence Level:</label>
              <select
                className="w-full border rounded p-1"
                value={confidenceLevel}
                onChange={(e) => setConfidenceLevel(e.target.value)}
              >
                <option value="70%">70%</option>
                <option value="75%">75%</option>
                <option value="80%">80%</option>
                <option value="85%">85%</option>
                <option value="90%">90%</option>
                <option value="95%">95%</option>
                <option value="98%">98%</option>
                <option value="99%">99%</option>
                <option value="99.9%">99.9%</option>
                <option value="99.99%">99.99%</option>
                <option value="99.999%">99.999%</option>
              </select>
            </div>
            <div>
              <label>Sample Size:</label>
              <input
                type="number"
                className="w-full border rounded p-1"
                value={sampleSize}
                onChange={(e) => setSampleSize(e.target.value)}
              />
            </div>
            <div>
              <label>Population Proportion (%):</label>
              <input
                type="number"
                className="w-full border rounded p-1"
                value={populationProportion}
                onChange={(e) => setPopulationProportion(e.target.value)}
              />
              <small>Use 50% if not sure</small>
            </div>
            <div>
              <label>Population Size (optional):</label>
              <input
                type="number"
                className="w-full border rounded p-1"
                value={populationSize}
                onChange={(e) => setPopulationSize(e.target.value)}
              />
              <small>Leave blank if unlimited population size</small>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={calculateMarginOfError} className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded">Calculate</button>
              <button onClick={clear} className="hover:bg-red-700 bg-red-500 text-white py-1 px-3 rounded">Clear</button>
            </div>
            {marginOfErrorResult && (
              <div className="mt-2 font-semibold">
                {marginOfErrorResult}
              </div>
            )}
          </div>
          </div>
        </div>

              {/* Content of Scientific Notation calculator */}
      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-3  mb-10 mx-auto max-w-xl">
      <h4 className="font-bold">what is sample size calculator?</h4>
      <p>A sample size calculator is a tool used to determine how many people (or units) you need to include in a sample to accurately represent a population for a survey, experiment, or study.</p>
      <p>It's essential in statistics, market research, scientific studies, and polling to ensure that your results are meaningful and reliable.</p>
      <p>The sample size is the number of observations, respondents, or units you include from a larger population to gather data or make inferences.</p>
      <p>Too small a sample = unreliable results
      Too large a sample = wasted time and resources.</p>
      <h5 className='font-bold'>Key Inputs:</h5>
        <li>1. Population Size (N):Total number of people or items in your target group.</li>
        <li>2 .Margin of Error (E):Also called the confidence interval, it tells you how much error you’re willing to accept.
        Common values: ±5%, ±3%, etc.</li>
        <li>3. Confidence Level (Z):How confident you want to be that the true value lies within your margin of error.
         <p>90% → Z = 1.645</p>
         <p>95% → Z = 1.96</p>
         <p>99% → Z = 2.576</p>
        </li>
        <li>4. Proportion (P):The estimated proportion of the population that will choose a certain response </li>
      <h4 className="font-bold"> What Are the Statistics of a Random Sample?</h4>
      <p>When you collect a random sample from a population, you use sample statistics to estimate or make inferences about population parameters</p>
      <h4 className="font-bold">What is a Confidence Level</h4>
      <p>The confidence level tells you how sure you are that the true population parameter falls within your confidence interval.</p>
      <table cellPadding="10">
  <thead>
    <tr>
      <th>Confidence Level</th>
      <th>Z-Score</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>0.75</td><td>1.15</td></tr>
    <tr><td>0.80</td><td>1.28</td></tr>
    <tr><td>0.85</td><td>1.44</td></tr>
    <tr><td>0.92</td><td>1.75</td></tr>
    <tr><td>0.95</td><td>1.96</td></tr>
    <tr><td>0.96</td><td>2.05</td></tr>
    <tr><td>0.98</td><td>2.33</td></tr>
    <tr><td>0.99</td><td>2.58</td></tr>
    <tr><td>0.999</td><td>3.29</td></tr>
    <tr><td>0.9999</td><td>3.89</td></tr>
    <tr><td>0.99999</td><td>4.42</td></tr>
  </tbody>
</table>
      {/* <li></li>
      <li></li> */} 
      </div>
        {/* </div> */}
      
      </MathLayout>
    );
  };

  export default SampleSizeCalculator; 