// // app/probability-two-events/page.jsx
"use client";

import { useState } from "react";
import MathLayout from "@/components/MathLayout";
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";

export default function ProbabilityTwoEventsCalculator() {
  const [probA, setProbA] = useState(0.5);
  const [probB, setProbB] = useState(0.4);
  const [results, setResults] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [values, setValues] = useState({
    pa: "",
    pb: "",
    paNot: "",
    pbNot: "",
    paAndB: "",
    paOrB: "",
    paXorB: "",
    neither: "",
  });

  // Basic probability calculator
  const calculate = () => {
    if (probA < 0 || probA > 1 || probB < 0 || probB > 1) return;

    const intersection = probA * probB;
    const union = probA + probB - intersection;
    const onlyA = probA - intersection;
    const onlyB = probB - intersection;
    const neither = 1 - union;
    const notA = 1 - probA;
    const notB = 1 - probB;

    setResults({ intersection, union, onlyA, onlyB, neither, notA, notB });
  };

  const clear = () => {
    setProbA(0.5);
    setProbB(0.4);
    setResults(null);
  };

  // Advanced probability solver
  const parsed = (v) => (v !== "" ? parseFloat(v) : null);

  const handleCalculate = () => {
    let { pa, paAndB } = values;
    pa = parsed(pa);
    paAndB = parsed(paAndB);

    if (pa != null && paAndB != null && pa !== 0) {
      const newPb = paAndB / pa;
      const newPaNot = 1 - pa;
      const newPbNot = 1 - newPb;
      const newPaOrB = pa + newPb - paAndB;
      const newPaXorB = pa + newPb - 2 * paAndB;
      const newNeither = 1 - newPaOrB;

      setValues((prev) => ({
        ...prev,
        pb: newPb.toFixed(4),
        paNot: newPaNot.toFixed(4),
        pbNot: newPbNot.toFixed(4),
        paOrB: newPaOrB.toFixed(4),
        paXorB: newPaXorB.toFixed(4),
        neither: newNeither.toFixed(4),
      }));
    } else {
      alert("Please enter valid values for P(A) and P(A ∩ B).");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (value === "" || /^[0-1]*\.?[0-9]*$/.test(value)) {
      setValues({ ...values, [name]: value });
    }
  };

  const handleClear = () => {
    setValues({
      pa: "",
      pb: "",
      paNot: "",
      pbNot: "",
      paAndB: "",
      paOrB: "",
      paXorB: "",
      neither: "",
    });
  };

  const InputRow = ({ label, name }) => (
    <div className="flex items-center text-black justify-between">
      <label className="font-semibold text-sm text-gray-700">
        {label}:
      </label>
      <input
        type="number"
        name={name}
        value={values[name]}
        onChange={handleChange}
        className="border p-1 rounded w-24 text-right"
        step="any"
        min="0"
        max="1"
        placeholder="0.0"
      />
    </div>
  );

   {/* Probability of a Series of Independent Events */}
  //  const [probA, setProbA] = useState("");
  const [repeatA, setRepeatA] = useState("");
  // const [probB, setProbB] = useState("");
  const [repeatB, setRepeatB] = useState("");
  const [result, setResult] = useState(null);

  const EventsCalculate = () => {
    const pA = parseFloat(probA);
    const pB = parseFloat(probB);
    const rA = parseInt(repeatA);
    const rB = parseInt(repeatB);
  
    if (
      isNaN(pA) || isNaN(pB) || isNaN(rA) || isNaN(rB) ||
      pA < 0 || pA > 1 || pB < 0 || pB > 1 || rA < 0 || rB < 0
    ) {
      alert("Please enter valid probabilities (0-1) and non-negative repeat times.");
      return;
    }
  
    const pa_r = Math.pow(pA, rA);
    const pa_not_r = Math.pow(1 - pA, rA);
    const pa_at_least_once = 1 - pa_not_r;
  
    const pb_r = Math.pow(pB, rB);
    const pb_not_r = Math.pow(1 - pB, rB);
    const pb_at_least_once = 1 - pb_not_r;
  
    const both = pa_at_least_once * pb_at_least_once;
    const neither = pa_not_r * pb_not_r;
    const a_not_b = pa_at_least_once * pb_not_r;
    const b_not_a = pa_not_r * pb_at_least_once;
  
    setResult({
      pa_r,
      pa_not_r,
      pa_at_least_once,
      pb_r,
      pb_not_r,
      pb_at_least_once,
      both,
      neither,
      a_not_b,
      b_not_a,
    });
  };
  

  const EventsClear = () => {
    setProbA("");
    setRepeatA("");
    setProbB("");
    setRepeatB("");
    setResult(null);
  };

 
  // Probability of a Normal Distribution
function erf(x) {
  const sign = x < 0 ? -1 : 1
  x = Math.abs(x)

  const a1 = 0.254829592
  const a2 = -0.284496736
  const a3 = 1.421413741
  const a4 = -1.453152027
  const a5 = 1.061405429
  const p = 0.3275911

  const t = 1 / (1 + p * x)
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x)
  return sign * y
}

function normalCDF(x, mean, std) {
  return 0.5 * (1 + erf((x - mean) / (Math.sqrt(2) * std)))
}


  const [mean, setMean] = useState(0)
  const [stdDev, setStdDev] = useState(1)
  const [left, setLeft] = useState(-1)
  const [right, setRight] = useState(1)
  const [breakdown, setBreakdown] = useState(null)

  const calculateNormal = () => {
    const leftP = normalCDF(left, mean, stdDev);
    const rightP = normalCDF(right, mean, stdDev);
    const between = rightP - leftP;
    const belowLeft = leftP;
    const aboveRight = 1 - rightP;
    const outside = belowLeft + aboveRight;
  
    setBreakdown(between);
  
    setBreakdown({
      between: between.toFixed(5),
      belowLeft: belowLeft.toFixed(5),
      aboveRight: aboveRight.toFixed(5),
      outside: outside.toFixed(5),
    });
  };

    const clearNormal = () => {
      setMean(0);
      setStdDev(1);
      setLeft(-1);
      setRight(1);
      setBreakdown(null);
    };

    const openModal = (content) => {
      // Content(content);setModal
      setIsModalOpen(true);
    };
    
  return (
    <MathLayout>
      <div className="flex-1 -ml-16 space-y-4">
        {/* Basic calculator */}
        <div className="bg-white text-black w-80 p-6 rounded-lg shadow-md max-w-lg mx-auto">
          <h1 className="text-base font-bold mb-4">Probability of Two Events
            <button onClick={() => openModal('This section helps you calculate the Z-score from a raw score, mean, and standard deviation.')}
                          className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
                          <Info className="w-5 h-5" />
                        </button>
          </h1>

          <div className="space-y-4 max-w-md">
            <div>
              <label className="block font-medium">Probability of A: P(A)</label>
              <input
                type="number"
                value={probA}
                onChange={(e) => setProbA(parseFloat(e.target.value))}
                className="w-full border px-3 py-2 rounded"
                min="0"
                max="1"
                step="0.01"
              />
            </div>
            <div>
              <label className="block font-medium">Probability of B: P(B)</label>
              <input
                type="number"
                value={probB}
                onChange={(e) => setProbB(parseFloat(e.target.value))}
                className="w-full border px-3 py-2 rounded"
                min="0"
                max="1"
                step="0.01"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={calculate}
                className="bg-blue-500 flex-1 text-white px-4 py-2 rounded"
              >
                Calculate
              </button>
              <button
                onClick={clear}
                className="bg-red-500 flex-1 text-white px-4 py-2 rounded"
              >
                Clear
              </button>
            </div>

            {results && (
              <div className="bg-green-100 p-4 rounded mt-4">
                <h2 className="text-lg font-semibold mb-2">Result</h2>
                <p>Intersection P(A ∩ B): <strong>{results.intersection.toFixed(3)}</strong></p>
                <p>Union P(A ∪ B): <strong>{results.union.toFixed(3)}</strong></p>
                <p>Only A (P(A) - P(A ∩ B)): <strong>{results.onlyA.toFixed(3)}</strong></p>
                <p>Only B (P(B) - P(A ∩ B)): <strong>{results.onlyB.toFixed(3)}</strong></p>
                <p>Neither A nor B: <strong>{results.neither.toFixed(3)}</strong></p>
                <p>P(A′): <strong>{results.notA.toFixed(3)}</strong></p>
                <p>P(B′): <strong>{results.notB.toFixed(3)}</strong></p>
              </div>
            )}
          </div>
        </div>
      
        {/* Advanced solver */}
        <div className="flex-1 ml-3 mr-7">
        <div className="max-w-md mx-auto w-80 text-black p-4 bg-white  rounded shadow">
          <h2 className="text-lg font-bold mb-2 text-black">Probability Solver for Two Events
          <button onClick={() => openModal('This section helps you calculate the Z-score from a raw score, mean, and standard deviation.')}
              className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
              <Info className="w-5 h-5" />
            </button>
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Please provide any 2 values below to calculate the rest probabilities of two independent events.
          </p>
          <div className="space-y-2">
            <InputRow label="Probability of A: P(A)" name="pa" />
            <InputRow label="Probability of B: P(B)" name="pb" />
            <InputRow label="Probability of A NOT occurring: P(A')" name="paNot" />
            <InputRow label="Probability of B NOT occurring: P(B')" name="pbNot" />
            <InputRow label="Probability of A and B both occurring: P(A∩B)" name="paAndB" />
            <InputRow label="Probability that A or B or both occur: P(A∪B)" name="paOrB" />
            <InputRow label="Probability that A or B occurs but NOT both: P(A△B)" name="paXorB" />
            <InputRow label="Probability of neither A nor B occurring: P((A∪B)')" name="neither" />
          </div>
          <div className="flex gap-2">
            
            <button
              onClick={handleCalculate}
              className="bg-blue-500 hover:bg-blue-600 flex-1 text-white px-4 py-1 rounded flex items-center"
            >
              <span>Calculate</span>
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={handleClear}
              className="bg-red-500 flex-1 hover:bg-red-600 text-white px-4 py-1 rounded"
            >
              Clear
            </button>
          </div>
          <div className="mt-4">
            <h3 className="font-semibold">Results:</h3>
            <p>P(B): {values.pb}</p>
            <p>P(A'): {values.paNot}</p>
            <p>P(B'): {values.pbNot}</p>
            <p>P(A∪B): {values.paOrB}</p>
            <p>P(A△B): {values.paXorB}</p>
            <p>P((A∪B)'): {values.neither}</p>
          </div>
          <p className="text-xs text-gray-500 mt-4">Please input values between 0 and 1.</p>
        </div>
        </div>
        

        {/* Probability of a Series of Independent Events */}

        <div className="max-w-md mx-auto p-6 bg-white w-80 text-black ml-3 rounded-md shadow">
      <h2 className="text-xl font-bold mb-4 text-center text-black">Probability of a Series of Independent Events
      <button onClick={() => openModal('This section helps you calculate the Z-score from a raw score, mean, and standard deviation.')}
              className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
              <Info className="w-5 h-5" />
            </button>
      </h2>
      <div className="grid grid-cols-3 gap-2 items-center mb-4">
        <div className="col-span-1 font-semibold text-sm text-gray-700">Event A</div>
        <input
          type="number"
          className="border p-2 rounded col-span-1"
          placeholder="0.0"
          value={probA}
          onChange={(e) => setProbA(e.target.value)}
          step="any"
        />
        <input
          type="number"
          className="border p-2 rounded col-span-1"
          placeholder="0"
          value={repeatA}
          onChange={(e) => setRepeatA(e.target.value)}
        />

        <div className="col-span-1 font-semibold text-sm text-gray-700">Event B</div>
        <input
          type="number"
          className="border p-2 rounded col-span-1"
          placeholder="0.0"
          value={probB}
          onChange={(e) => setProbB(e.target.value)}
          step="any"
        />
        <input
          type="number"
          className="border p-2 rounded col-span-1"
          placeholder="0"
          value={repeatB}
          onChange={(e) => setRepeatB(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={EventsCalculate}
          className="bg-blue-500 hover:bg-blue-600 flex-1  text-white font-semibold px-4 py-2 rounded transition"
        >
          Calculate
        </button>
        <button
          onClick={EventsClear}
          className="bg-red-500 hover:bg-red-600 flex-1 text-white px-4 py-2 rounded transition"
        >
          Clear
        </button>
      </div>

      {result && (
  <div className="mt-4 p-3 bg-white border rounded text-sm">
    <p><strong>Probability of A occurring {repeatA} time(s) = {probA}<sup>{repeatA}</sup> = {result.pa_r.toFixed(6)}</strong></p>
<p><strong>Probability of A NOT occurring = (1 - {probA})<sup>{repeatA}</sup> = {result.pa_not_r.toFixed(6)}</strong></p>
<p><strong>Probability of A occurring at least once = 1 - (1 - {probA})<sup>{repeatA}</sup> = {result.pa_at_least_once.toFixed(6)}</strong></p>

<p className="mt-2"><strong>Probability of B occurring {repeatB} time(s) = {probB}<sup>{repeatB}</sup> = {result.pb_r.toFixed(6)}</strong></p>
<p><strong>Probability of B NOT occurring = (1 - {probB})<sup>{repeatB}</sup> = {result.pb_not_r.toFixed(6)}</strong></p>
<p><strong>Probability of B occurring at least once = 1 - (1 - {probB})<sup>{repeatB}</sup> = {result.pb_at_least_once.toFixed(6)}</strong></p>

<div className="mt-2 border-t pt-2">
  <p><strong>Probability of A occurring {repeatA} times AND B occurring {repeatB} times = {result.pa_r.toFixed(6)} × {result.pb_r.toFixed(6)} = {result.both.toFixed(6)}</strong></p>
  <p><strong>Probability of NEITHER A nor B occurring = {result.pa_not_r.toFixed(6)} × {result.pb_not_r.toFixed(6)} = {result.neither.toFixed(6)}</strong></p>
  <p><strong>Probability of A occurring but NOT B = {result.pa_r.toFixed(6)} × {result.pb_not_r.toFixed(6)} = {result.a_not_b.toFixed(6)}</strong></p>
  <p><strong>Probability of B occurring but NOT A = {result.pa_not_r.toFixed(6)} × {result.pb_r.toFixed(6)} = {result.b_not_a.toFixed(6)}</strong></p>
</div>
  </div>
)}
    </div>
   

        {/* Probability of a Normal Distribution */}

        <div className="max-w-md mx-auto mt-5 text-black p-6 w-80 ml-3 rounded-lg shadow-md bg-white">
      <h1 className="text-xl font-bold mb-4 text-center">Probability of a Normal Distribution<button onClick={() => openModal('This section helps you calculate the Z-score from a raw score, mean, and standard deviation.')}
              className="text-red-500 hover:text-red-700 ml-1 mb-2 inline-flex">
              <Info className="w-5 h-5" />
            </button></h1>

      <div className="space-y-3">
        <div>
          <label className="block mb-1 font-medium">Mean (μ):</label>
          <input
            type="number"
            value={mean}
            onChange={(e) => setMean(parseFloat(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Standard Deviation (σ):</label>
          <input
            type="number"
            value={stdDev}
            onChange={(e) => setStdDev(parseFloat(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Left Bound (L<sub>B</sub>):</label>
          <input
            type="number"
            value={left}
            onChange={(e) => setLeft(parseFloat(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Right Bound (R<sub>B</sub>):</label>
          <input
            type="number"
            value={right}
            onChange={(e) => setRight(parseFloat(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div className="flex justify-between mt-4 gap-2">
          <button
            onClick={calculateNormal}
            className="bg-blue-500 flex-1 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Calculate
          </button>
          <button
            onClick={clearNormal}
            className="bg-red-500 flex-1 text-white hover:bg-red-600 px-4 py-2 rounded"
          >
            Clear
          </button>
        </div>

        {/* {resultNormal !== null && (
  <div className="mt-4 text-center text-green-700 font-semibold">
    Probability between bounds: <span className="font-bold">{resultNormal.toFixed(6)}</span>
  </div> */}

{breakdown && (
  <div className="mt-4 space-y-1 text-sm text-gray-800">
    <p>Probability between bounds: <span className="font-semibold">{breakdown.between}</span></p>
    <p>Probability ≤ {left}: <span className="font-semibold">{breakdown.belowLeft}</span></p>
    <p>Probability ≥ {right}: <span className="font-semibold">{breakdown.aboveRight}</span></p>
    <p>Probability outside bounds: <span className="font-semibold">{breakdown.outside}</span></p>
  </div>
)}

      </div>
    </div>
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-80 grid-cols-1  ml-3 mx-auto max-w-xl">
        <h4 className='font-bold'>Normal Distribution</h4>
        <p>The normal distribution, also known as the Gaussian distribution, is a continuous probability distribution that is commonly used to represent real-valued variables that tend to cluster around a central mean. It is characterized by its bell-shaped curve, which is symmetric about the mean (μ).</p>
        <h4 className='font-bold'>The Formula:</h4>
        <p>The probability density function (PDF) of the normal distribution is:</p>
        <p className=''>f(x) = (1 / (σ√(2π))) * e^(-(x - μ)² / (2σ²))</p>
        <li> μ = mean (center of the distribution)</li>
        <li>σ = standard deviation (spread or width of the curve)</li>
        <li>σ2= variance</li>
        <p>When μ=0 and σ=1, the distribution is called the standard normal distribution.</p>
        <h4 className="font-bold"> Confidence Intervals</h4>
        <p>The calculator also displays confidence intervals, which are used to estimate population parameters based on sample data. A 95% confidence interval, for example, means that if we took many samples, 95% of them would contain the true population mean.</p>
        <p>Confidence levels commonly used include:</p>
        <li>90% → Z ≈ 1.645</li>
        <li>95% → Z ≈ 1.96</li>
        <li>99% → Z ≈ 2.576</li>
        <p>These values define how many standard deviations from the mean we go to capture the middle percentage of data.</p>
        <h4 className="font-bold">Symmetry of the Normal Curve</h4>
        <p>The normal curve is perfectly symmetrical. This means the area from the mean to +z is the same as from the mean to -z. So even if your Z-score is negative, you can use the positive value in the Z-table because the areas mirror each other.</p>
    </div>
    </div>


        {/* Extra content */}
        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-80 grid-cols-1   mx-auto max-w-xl">
        <h4 className='font-bold'>the Probability of Two Events</h4>
        <p>Probability helps us understand the chance that an event will happen, measured between 0 (impossible) and 1 (certain). When working with two events, there are multiple ways their outcomes can relate. Events can occur together, one without the other, or not at all — and knowing how to calculate each of these possibilities is fundamental to understanding combined probabilities.</p>
        <p>This calculator allows you to explore the probability of different combinations of two events: the chance neither event occurs, the chance both occur, the chance that only one occurs, and how these probabilities change depending on whether the events are independent or mutually exclusive.</p>
        <h4 className='font-bold'>The Complement of Two Events</h4>
        <p>The complement of an event is simply the probability that it does not happen. If the chance of an event A occurring is known, the chance of A not occurring (denoted as P(A′)) is:</p>
        <p>P(A′) = 1 − P(A)        </p>
        <p>example, if the probability that a student passes a test is 0.8, then the probability that they do not pass is:</p>
        <p>P(A′) = 1 − 0.8 = 0.2  </p>
        <p>That means there's a 20% chance the student fails. The same applies to event B. Importantly, complements are not dependent on the values of other events — P(A′) is computed solely from P(A).</p>
        <h4 className='font-bold'>Both A and B Occurring</h4>
        <p>When we want to know the probability of both events happening (A and B), we write it as:</p>
        <p>P(A ∩ B) </p>
        <p>If A and B are independent (one does not affect the other), we multiply their individual probabilities:</p>
        <p>P(A ∩ B) = P(A) × P(B) </p>
        <p>If the events are not independent, the intersection depends on conditional probability and is expressed as:</p>
        <p>P(A ∩ B) = P(A) × P(B|A)  </p>
        <h4 className='font-bold'>Either A or B Occurring</h4>
        <p>When we're interested in the probability of at least one event occurring (A or B), we use the union:</p>
        <p>P(A ∪ B) = P(A) + P(B) − P(A ∩ B) </p>
        <p>This formula ensures we don’t double-count the overlap where both A and B happen.However, if A and B are mutually exclusive (they cannot both happen), then:</p>
        <p>P(A ∪ B) = P(A) + P(B) </p>
        <h4 className='font-bold'>One or the Other, But Not Both</h4>
        <p>Sometimes we’re only interested in the probability that only one of the two events occurs — not both. This is known as the symmetric difference and is calculated by:</p>
        <p>P(A ⊕ B) = P(A) + P(B) − 2 × P(A ∩ B)   </p>
        <p>This is useful in cases like voting for two different candidates, where you want to know the percentage of people who voted for one but not both.</p>
        <h4 className='font-bold'>Intersection of Events A and B</h4>
        <p>The intersection of two events, denoted by P(A ∩ B) or P(A AND B), refers to the probability that both A and B occur simultaneously. This is often illustrated in a Venn diagram as the overlapping section of the two events.</p>
        <p>If A and B are mutually exclusive (they cannot happen at the same time), then:</p>
        <p>P(A ∩ B) = 0  </p>
        <p>example, imagine drawing a single card from a standard deck. Let event A be drawing a red card, and event B be drawing a black card. Since a card can't be red and black at the same time, these events are mutually exclusive, so:</p>
        <p>P(A ∩ B) = 0</p>
        <p> when the events are independent, the intersection is calculated by multiplying their probabilities:</p>
        <p>P(A ∩ B) = P(A) × P(B)  </p>
        <p>Say you're flipping a coin and rolling a six-sided die. Let event A be flipping heads (P = 0.5), and event B be rolling a 5 (P = 1/6). Since these are independent events:</p>
        <p>P(A ∩ B) = 0.5 × (1/6) = 0.0833 </p>
        <p>In contrast, when events are dependent, the probability that both happen is influenced by the outcome of the first. In this case, conditional probability is used:</p>
        <p>P(A ∩ B) = P(A) × P(B|A) </p>
        <p>Imagine drawing two cards from a deck without replacement. Let A be drawing a king first, and B be drawing a queen second:
        P(A) = 4/52 (4 kings)
        P(B|A) = 4/51 (still 4 queens, but only 51 cards left)</p>
        <p>So, P(A ∩ B) = (4/52) × (4/51) = 0.0030</p>
        <h4 className="font-bold">Union of Events A and B</h4>
        <p>The union of two events, written as P(A ∪ B) or P(A OR B), refers to the probability that at least one of the two events occurs.</p>
        <p>If A and B are mutually exclusive, then they cannot both happen at the same time, and the formula is straightforward:</p>
        <p>P(A ∪ B) = P(A) + P(B) </p>
        <p> example, let event A be rolling a 1 on a die, and B be rolling a 6. Since these are distinct, non-overlapping outcomes:</p>
        <p>P(A ∪ B) = 1/6 + 1/6 = 1/3   </p>
        <p>If the events can overlap, then we must subtract the intersection to avoid double-counting:</p>
        <p>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)     </p>
        <h4 className="font-bold">Exclusive OR (XOR) of A and B</h4>
        <p>The exclusive OR — written as P(A ⊕ B) — represents the probability that either A or B occurs, but not both. This is useful when the scenario prohibits both events from happening together.</p>
        <p>P(A ⊕ B) = P(A) + P(B) − 2 × P(A ∩ B)   </p>
        <p>Let’s say a raffle allows you to win either a gift card or a gadget, but not both. Based on past data:</p>
        <li>P(A) = chance of winning a gift card = 0.4</li>
        <li>P(B) = chance of winning a gadget = 0.3</li>
        <li>P(A ∩ B) = 0.1 (some rare cases win both)</li>
        <p>P(A ⊕ B) = 0.4 + 0.3 − 2 × 0.1 = 0.5    </p>
        </div>

<Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
  <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
  <div className="fixed inset-0 flex items-center justify-center p-4">
    <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
      <Dialog.Title className="text-xl font-bold text-black">Z-score Calculator Help</Dialog.Title>
      <Dialog.Description className="mt-4 text-gray-600">{isModalOpen}</Dialog.Description>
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
