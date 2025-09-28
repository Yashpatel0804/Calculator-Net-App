"use client";
import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { FiInfo as Info } from "react-icons/fi";
import MathLayout from '@/components/MathLayout';
const FractionCalculator = () => {
  /* ---------- Simple Fraction Calculator States ---------- */
  const [frac1, setFrac1] = useState("");
  const [frac2, setFrac2] = useState("");
  const [fracOperation, setFracOperation] = useState("add");
  const [result, setResult] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* ---------- Mixed Numbers Calculator States ---------- */
  const [mixedNum1, setMixedNum1] = useState("");
  const [mixedOperation, setMixedOperation] = useState("add");
  const [mixedNum2, setMixedNum2] = useState("");
  const [mixedResult, setMixedResult] = useState("");
  const [isMixedModalOpen, setIsMixedModalOpen] = useState(false);

  /* ---------- Simplify Fraction States ---------- */
  const [numerator, setNumerator] = useState("");
  const [denominator, setDenominator] = useState("");
  const [simplifiedResult, setSimplifiedResult] = useState("");
  const [isSimplifyModalOpen, setIsSimplifyModalOpen] = useState(false);

  /* ---------- Decimal to Fraction States ---------- */
  const [decimal, setDecimal] = useState("");
  const [decimalResult, setDecimalResult] = useState("");
  const [isDecimalModalOpen, setIsDecimalModalOpen] = useState(false);

  /* ---------- Fraction to Decimal States ---------- */
  const [fractionInput, setFractionInput] = useState("");
  const [fractionResult, setFractionResult] = useState("");
  const [isFractionModalOpen, setIsFractionModalOpen] = useState(false);

  /* ---------- Big Fraction Calculator States ---------- */
  const [numerator1, setNumerator1] = useState("");
  const [denominator1, setDenominator1] = useState("");
  const [numerator2, setNumerator2] = useState("");
  const [denominator2, setDenominator2] = useState("");
  const [operation, setOperation] = useState("add");
  const [resultFraction, setResultFraction] = useState("");
  const [isBigModalOpen, setIsBigModalOpen] = useState(false);

  // Helper: Greatest Common Divisor
  function gcd(a, b) {
    if (!b) return a;
    return gcd(b, a % b);
  }

  // Helper: Simplify fraction given numerator and denominator
  function simplifyFractionFunc(num, denom) {
    const divisor = gcd(Math.abs(num), Math.abs(denom));
    return { numerator: num / divisor, denominator: denom / divisor };
  }

  // Helper: Parse a mixed number string (e.g., "1 1/2") into an improper fraction
  function parseMixed(mixedStr) {
    const parts = mixedStr.trim().split(" ");
    if (parts.length === 2) {
      const whole = parseFloat(parts[0]);
      const fractionParts = parts[1].split("/");
      if (fractionParts.length === 2) {
        const num = parseFloat(fractionParts[0]);
        const denom = parseFloat(fractionParts[1]);
        return { numerator: whole * denom + num, denominator: denom };
      }
    } else if (mixedStr.includes("/")) {
      const fractionParts = mixedStr.split("/");
      if (fractionParts.length === 2) {
        return { numerator: parseFloat(fractionParts[0]), denominator: parseFloat(fractionParts[1]) };
      }
    }
    return null;
  }

  // Helper: Convert an improper fraction to a mixed number string
  function convertToMixed(num, denom) {
    const whole = Math.floor(Math.abs(num) / Math.abs(denom));
    const remainder = Math.abs(num) % Math.abs(denom);
    const sign = num * denom < 0 ? "-" : "";
    if (remainder === 0) {
      return sign + whole.toString();
    }
    return `${sign}${whole} ${remainder}/${Math.abs(denom)}`;
  }

  /* ---------- Simple Fraction Calculator Functions ---------- */
  const calculate = () => {
    const parts1 = frac1.split("/");
    const parts2 = frac2.split("/");
    if (parts1.length !== 2 || parts2.length !== 2) {
      setResult("Invalid fraction format");
      return;
    }
    const num1 = parseFloat(parts1[0]);
    const den1 = parseFloat(parts1[1]);
    const num2 = parseFloat(parts2[0]);
    const den2 = parseFloat(parts2[1]);
    if (isNaN(num1) || isNaN(den1) || isNaN(num2) || isNaN(den2) || den1 === 0 || den2 === 0) {
      setResult("Invalid fraction input");
      return;
    }
    let resNum, resDenom;
    if (fracOperation === "add") {
      resNum = num1 * den2 + num2 * den1;
      resDenom = den1 * den2;
    } else if (fracOperation === "subtract") {
      resNum = num1 * den2 - num2 * den1;
      resDenom = den1 * den2;
    } else if (fracOperation === "multiply") {
      resNum = num1 * num2;
      resDenom = den1 * den2;
    } else if (fracOperation === "divide") {
      resNum = num1 * den2;
      resDenom = den1 * num2;
    }
    const simplified = simplifyFractionFunc(resNum, resDenom);
    setResult(`${simplified.numerator}/${simplified.denominator}`);
  };

  const clear = () => {
    setFrac1("");
    setFrac2("");
    setResult("");
  };

  /* ---------- Mixed Numbers Calculator Functions ---------- */
  const calculateMixed = () => {
    const frac1Obj = parseMixed(mixedNum1);
    const frac2Obj = parseMixed(mixedNum2);
    if (!frac1Obj || !frac2Obj) {
      setMixedResult("Invalid input");
      return;
    }
    let resNum, resDenom;
    if (mixedOperation === "add") {
      resNum = frac1Obj.numerator * frac2Obj.denominator + frac2Obj.numerator * frac1Obj.denominator;
      resDenom = frac1Obj.denominator * frac2Obj.denominator;
    } else if (mixedOperation === "subtract") {
      resNum = frac1Obj.numerator * frac2Obj.denominator - frac2Obj.numerator * frac1Obj.denominator;
      resDenom = frac1Obj.denominator * frac2Obj.denominator;
    } else if (mixedOperation === "multiply") {
      resNum = frac1Obj.numerator * frac2Obj.numerator;
      resDenom = frac1Obj.denominator * frac2Obj.denominator;
    } else if (mixedOperation === "divide") {
      resNum = frac1Obj.numerator * frac2Obj.denominator;
      resDenom = frac1Obj.denominator * frac2Obj.numerator;
    }
    const simplified = simplifyFractionFunc(resNum, resDenom);
    const mixed = convertToMixed(simplified.numerator, simplified.denominator);
    setMixedResult(mixed);
  };

  const clearMixed = () => {
    setMixedNum1("");
    setMixedNum2("");
    setMixedResult("");
  };

  /* ---------- Simplify Fraction Functions ---------- */
  const SimplifiedClear = () => {
    setNumerator("");
    setDenominator("");
    setSimplifiedResult("");
  };

  /* ---------- Decimal to Fraction Functions ---------- */
  const handleConvert = () => {
    const dec = parseFloat(decimal);
    if (isNaN(dec)) {
      setDecimalResult("Invalid decimal");
      return;
    }
    const precision = 1000;
    const num = Math.round(dec * precision);
    const denom = precision;
    const simplified = simplifyFractionFunc(num, denom);
    setDecimalResult(`${simplified.numerator}/${simplified.denominator}`);
  };

  const clearDecimal = () => {
    setDecimal("");
    setDecimalResult("");
  };

  /* ---------- Fraction to Decimal Functions ---------- */
  const handleFractionToDecimal = () => {
    const parts = fractionInput.trim().split("/");
    if (parts.length !== 2) {
      setFractionResult("Invalid fraction");
      return;
    }
    const num = parseFloat(parts[0]);
    const denom = parseFloat(parts[1]);
    if (isNaN(num) || isNaN(denom) || denom === 0) {
      setFractionResult("Invalid fraction");
      return;
    }
    const dec = num / denom;
    setFractionResult(dec.toFixed(3));
  };

  const clearFractionInput = () => {
    setFractionInput("");
    setFractionResult("");
  };

  /* ---------- Big Fraction Calculator Functions ---------- */
  const calculateMixedBigFraction = () => {
    const num1 = parseFloat(numerator1);
    const den1 = parseFloat(denominator1);
    const num2 = parseFloat(numerator2);
    const den2 = parseFloat(denominator2);
    if (isNaN(num1) || isNaN(den1) || isNaN(num2) || isNaN(den2) || den1 === 0 || den2 === 0) {
      setResultFraction("Invalid input");
      return;
    }
    let resNum, resDenom;
    if (operation === "add") {
      resNum = num1 * den2 + num2 * den1;
      resDenom = den1 * den2;
    } else if (operation === "subtract") {
      resNum = num1 * den2 - num2 * den1;
      resDenom = den1 * den2;
    } else if (operation === "multiply") {
      resNum = num1 * num2;
      resDenom = den1 * den2;
    } else if (operation === "divide") {
      resNum = num1 * den2;
      resDenom = den1 * num2;
    }
    const simplified = simplifyFractionFunc(resNum, resDenom);
    setResultFraction(`${simplified.numerator}/${simplified.denominator}`);
  };

  const clearBigFraction = () => {
    setNumerator1("");
    setDenominator1("");
    setNumerator2("");
    setDenominator2("");
    setResultFraction("");
  };

  return (
    <MathLayout>
     <div className="space-y-6 ml-20">
      {/* ---------- Simple Fraction Calculator ---------- */}
      <div className="w-96 p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-xl font-bold text-gray-800 mb-2">
          Fraction Calculator
          <button onClick={() => setIsModalOpen(true)}>
            <Info className="w-5 h-5 text-red-500 hover:text-red-400 ml-2" />
          </button>
        </h1>
        <label htmlFor="frac1" className="block mb-1 text-gray-700">
          First fraction (e.g., 1/2)
        </label>
        <input
          id="frac1"
          type="text"
          placeholder="e.g., 1/2"
          value={frac1}
          onChange={(e) => setFrac1(e.target.value)}
          className="w-full p-1 border border-gray-300 rounded mb-2"
        />

        <label htmlFor="fracOperation" className="block mb-1 text-gray-700">
          Operation
        </label>
        <select
          id="fracOperation"
          value={fracOperation}
          onChange={(e) => setFracOperation(e.target.value)}
          className="w-full p-1 border border-gray-300 rounded mb-2"
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">*</option>
          <option value="divide">/</option>
        </select>

        <label htmlFor="frac2" className="block mb-1 text-gray-700">
          Second fraction (e.g., 3/4)
        </label>
        <input
          id="frac2"
          type="text"
          placeholder="e.g., 3/4"
          value={frac2}
          onChange={(e) => setFrac2(e.target.value)}
          className="w-full p-1 border border-gray-300 rounded mb-2"
        />

        {result && (
          <div className="mt-4 p-4 border border-gray-300 rounded text-center bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-800">Result: {result}</h2>
          </div>
        )}

        <div className="flex justify-center space-x-2 mt-4">
          <button
            onClick={calculate}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 flex-1 rounded-md transition-colors"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 flex-1 text-sm rounded-md transition-colors"
          >
            Clear
          </button>
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Fraction Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter fractions in the format a/b.</li>
                <li>Select the operation you want to perform.</li>
                <li>Click Calculate to see the result.</li>
              </ul>
              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>

      {/* ---------- Mixed Numbers Calculator ---------- */}
      <div className="w-96 p-6 flex bg-white shadow-md rounded-lg">
        <div className="w-full max-w-md">
          <h1 className="text-base font-bold text-gray-800">
            Mixed Numbers Calculator
            <button onClick={() => setIsMixedModalOpen(true)}>
              <Info className="ml-2 w-5 h-5 text-red-500 hover:text-red-400" />
            </button>
          </h1>
          <label htmlFor="mixedNum1" className="block mb-1 text-gray-700">
            First mixed number (e.g., 1 1/2)
          </label>
          <input
            id="mixedNum1"
            type="text"
            placeholder="e.g., 1 1/2"
            value={mixedNum1}
            onChange={(e) => setMixedNum1(e.target.value)}
            className="w-full p-1 border border-gray-300 rounded mb-2"
          />

          <label htmlFor="mixedOperation" className="block mb-1 text-gray-700">
            Operation
          </label>
          <select
            id="mixedOperation"
            value={mixedOperation}
            onChange={(e) => setMixedOperation(e.target.value)}
            className="w-full p-1 border border-gray-300 rounded mb-2"
          >
            <option value="add">+</option>
            <option value="subtract">-</option>
            <option value="multiply">*</option>
            <option value="divide">/</option>
          </select>

          <label htmlFor="mixedNum2" className="block mb-1 text-gray-700">
            Second mixed number (e.g., 3 3/4)
          </label>
          <input
            id="mixedNum2"
            type="text"
            placeholder="e.g., 3 3/4"
            value={mixedNum2}
            onChange={(e) => setMixedNum2(e.target.value)}
            className="w-full p-1 border border-gray-300 rounded mb-2"
          />

          {mixedResult && (
            <div className="mt-4 p-4 border border-gray-300 rounded text-center bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800">Result: {mixedResult}</h2>
            </div>
          )}

          <div className="flex justify-center space-x-2 mt-4">
            <button
              onClick={calculateMixed}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 flex-1 rounded-md transition-colors"
            >
              Calculate
            </button>
            <button
              onClick={clearMixed}
              className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 flex-1 text-sm rounded-md transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
        <Dialog open={isMixedModalOpen} onClose={() => setIsMixedModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">
                How to Use Mixed Numbers Calculator
              </Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter the whole number, numerator, and denominator for the first mixed fraction. Repeat for the second mixed fraction (if applicable).</li>
                <li>Choose the operation you want to perform (Addition, Subtraction, Multiplication, or Division).</li>
                <li>Click the "Calculate" button to perform the operation.</li>
                <li>The result will be displayed as a mixed fraction.</li>
              </ul>
              <button
                onClick={() => setIsMixedModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>

      {/* ---------- Simplify Fraction ---------- */}
      <div className="w-96 p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-base font-bold text-gray-800 mb-2">
          Simplify Fraction
          <button onClick={() => setIsSimplifyModalOpen(true)}>
            <Info className="ml-2 w-5 h-5 text-red-500 hover:text-red-400" />
          </button>
        </h1>
        <input
          type="number"
          value={numerator}
          placeholder="Numerator"
          onChange={(e) => setNumerator(e.target.value)}
          required
          className="w-32 border border-gray-300 rounded p-1 mb-2"
        />
        <span className="font-sans font-bold p-1">/</span>
        <input
          type="number"
          value={denominator}
          placeholder="Denominator"
          onChange={(e) => setDenominator(e.target.value)}
          required
          className="w-32 border border-gray-300 rounded p-1 mb-2"
        />
        <div className="flex justify-center space-x-2 mt-4">
          <button
            type="button"
            onClick={() => {
              const num = parseInt(numerator);
              const denom = parseInt(denominator);
              if (isNaN(num) || isNaN(denom) || denom === 0) {
                setSimplifiedResult("Invalid input");
                return;
              }
              const { numerator: simpNum, denominator: simpDenom } = simplifyFractionFunc(num, denom);
              setSimplifiedResult(`${simpNum}/${simpDenom}`);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 flex-1 rounded-md transition-colors"
          >
            Simplify
          </button>
          <button
            type="button"
            onClick={SimplifiedClear}
            className="ml-2 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 flex-1 text-base rounded-md transition-colors"
          >
            Clear
          </button>
        </div>
        {simplifiedResult && <h3 className="mt-2">Result: {simplifiedResult}</h3>}
        <Dialog open={isSimplifyModalOpen} onClose={() => setIsSimplifyModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Simplify Fraction</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter the numerator and denominator of the fraction you want to simplify.</li>
                <li>Click the "Simplify" button to see the simplified result.</li>
              </ul>
              <button
                onClick={() => setIsSimplifyModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>

      {/* ---------- Decimal to Fraction Calculator ---------- */}
      <div className="w-96 p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-base font-bold text-gray-800 mb-2">
          Decimal to Fraction Calculator
          <button onClick={() => setIsDecimalModalOpen(true)}>
            <Info className="ml-2 w-5 h-5 text-red-500 hover:text-red-400" />
          </button>
        </h1>
        <label htmlFor="decimalInput" className="block mb-1 text-gray-700">
          Enter a decimal (e.g. 0.75)
        </label>
        <input
          id="decimalInput"
          type="number"
          value={decimal}
          placeholder="Enter a decimal (e.g. 0.75)"
          onChange={(e) => setDecimal(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-2"
        />
        <div className="flex justify-center space-x-2 mt-4">
          <button
            onClick={handleConvert}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 flex-1 text-sm rounded-md transition-colors"
          >
            Convert
          </button>
          <button
            onClick={clearDecimal}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 flex-1 text-sm rounded-md transition-colors"
          >
            Clear
          </button>
        </div>
        {decimalResult && (
          <h3 className="mt-4 text-lg font-semibold text-gray-800">Result: {decimalResult}</h3>
        )}
        <Dialog open={isDecimalModalOpen} onClose={() => setIsDecimalModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Decimal to Fraction Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter a decimal number in the input field.</li>
                <li>Click the "Convert" button to see the fraction equivalent.</li>
                <li>The decimal number is converted into a simplified fraction.</li>
              </ul>
              <button
                onClick={() => setIsDecimalModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>

      {/* ---------- Fraction to Decimal Calculator ---------- */}
      <div className="w-96 p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-base font-bold text-gray-800 mb-2">
          Fraction to Decimal Calculator
          <button onClick={() => setIsFractionModalOpen(true)}>
            <Info className="ml-2 w-5 h-5 text-red-500 hover:text-red-400" />
          </button>
        </h1>
        <label htmlFor="fractionInput" className="block mb-1 text-gray-700">
          Enter a fraction (e.g. 3/4)
        </label>
        <input
          id="fractionInput"
          type="text"
          value={fractionInput}
          placeholder="e.g. 3/4"
          onChange={(e) => setFractionInput(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-2"
        />
        <div className="flex justify-center space-x-2 mt-4">
          <button
            onClick={handleFractionToDecimal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 flex-1 text-sm rounded-md transition-colors"
          >
            Convert
          </button>
          <button
            onClick={clearFractionInput}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 flex-1 text-sm rounded-md transition-colors"
          >
            Clear
          </button>
        </div>
        {fractionResult && (
          <h2 className="mt-4 text-lg font-semibold text-gray-800">Fraction Result: {fractionResult}</h2>
        )}
        <Dialog open={isFractionModalOpen} onClose={() => setIsFractionModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Fraction to Decimal Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter a fraction in the format a/b.</li>
                <li>Click the "Convert" button to see the decimal equivalent.</li>
                <li>The fraction is converted into a decimal value.</li>
              </ul>
              <button
                onClick={() => setIsFractionModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>

      {/* ---------- Big Fraction Calculator ---------- */}
      <div className="w-96 p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-base font-bold text-gray-800 mb-2">
          Big Number Fraction Calculator
          <button onClick={() => setIsBigModalOpen(true)}>
            <Info className="ml-2 w-5 h-5 text-red-500 hover:text-red-400" />
          </button>
        </h1>
        <div className="flex flex-col space-y-4 mt-4">
          <div className="flex justify-between items-center">
            <div className="flex flex-col items-center">
              <input
                type="text"
                placeholder="Numerator1"
                value={numerator1}
                onChange={(e) => setNumerator1(e.target.value)}
                className="w-28 border border-gray-300 rounded p-1 mb-1"
              />
              <input
                type="text"
                placeholder="Denominator1"
                value={denominator1}
                onChange={(e) => setDenominator1(e.target.value)}
                className="w-28 border border-gray-300 rounded p-1"
              />
            </div>

            <div className="mx-4">
              <label htmlFor="bigOperation" className="block mb-1 text-gray-700">
                Operation
              </label>
              <select
                id="bigOperation"
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className="w-10 p-1 border border-gray-300 rounded"
              >
                <option value="add">+</option>
                <option value="subtract">-</option>
                <option value="multiply">*</option>
                <option value="divide">/</option>
              </select>
            </div>

            <div className="flex flex-col items-center">
              <input
                type="text"
                placeholder="Numerator2"
                value={numerator2}
                onChange={(e) => setNumerator2(e.target.value)}
                className="w-28 border border-gray-300 rounded p-1 mb-1"
              />
              <input
                type="text"
                placeholder="Denominator2"
                value={denominator2}
                onChange={(e) => setDenominator2(e.target.value)}
                className="w-28 border border-gray-300 rounded p-1"
              />
            </div>
          </div>

          <div className="flex justify-center space-x-2 mt-4">
            <button
              onClick={calculateMixedBigFraction}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 flex-1 rounded-md transition-colors"
            >
              Calculate
            </button>
            <button
              onClick={clearBigFraction}
              className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 flex-1 rounded-md transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {resultFraction && (
          <div className="mt-4 p-4 border border-gray-300 rounded text-center bg-gray-50">
            <h2 className="mt-4 text-lg font-semibold text-gray-800">Result: {resultFraction}</h2>
          </div>
        )}

        <Dialog open={isBigModalOpen} onClose={() => setIsBigModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 max-w-sm w-full">
              <Dialog.Title className="text-lg font-semibold mb-2">How to Use Big Number Fraction Calculator</Dialog.Title>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter the numerator and denominator for both fractions.</li>
                <li>Select the operation you want to perform.</li>
                <li>Click the "Calculate" button to see the result.</li>
              </ul>
              <button
                onClick={() => setIsBigModalOpen(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </div>
    </MathLayout>
   
  );
};

export default FractionCalculator;