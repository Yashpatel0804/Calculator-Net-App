'use client';
import { useState } from 'react';
import OtherLayout from '@/components/OtherLayout';

export default function GravelCalculator() {
  const [areaType, setAreaType] = useState('total');
  const [totalArea, setTotalArea] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [radius, setRadius] = useState('');
  const [areaUnit, setAreaUnit] = useState('square feet');

  const [depth, setDepth] = useState('');
  const [depthUnit, setDepthUnit] = useState('inches');

  const [density, setDensity] = useState(100); // lb/ft³
  const [price, setPrice] = useState('');
  const [priceUnit, setPriceUnit] = useState('per cubic foot');

  const [result, setResult] = useState(null);

  const getAreaInSqFeet = () => {
    const unitFactor = areaUnit === 'square meters' ? 10.7639 : 1;

    if (areaType === 'total') {
      return parseFloat(totalArea || 0) * unitFactor;
    }

    if (areaType === 'rectangle') {
      return parseFloat(length || 0) * parseFloat(width || 0) * unitFactor;
    }

    if (areaType === 'circle') {
      return Math.PI * Math.pow(parseFloat(radius || 0), 2) * unitFactor;
    }

    return 0;
  };

  const convertDepthToFeet = () => {
    const d = parseFloat(depth || 0);
    return depthUnit === 'inches' ? d / 12 : d;
  };

  const handleCalculate = () => {
    const area = getAreaInSqFeet();
    const d = convertDepthToFeet();

    if (area <= 0 || d <= 0 || isNaN(d) || isNaN(area)) {
      setResult({ error: 'Please provide valid positive inputs.' });
      return;
    }

    const volumeCubicFeet = area * d;
    const weightPounds = volumeCubicFeet * density;
    const weightTons = weightPounds / 2000;
    const cost = price ? volumeCubicFeet * parseFloat(price) : null;

    setResult({
      volume: volumeCubicFeet.toFixed(2),
      weight: weightTons.toFixed(2),
      cost: cost ? cost.toFixed(2) : null,
    });
  };

  const handleClear = () => {
    setTotalArea('');
    setLength('');
    setWidth('');
    setRadius('');
    setDepth('');
    setPrice('');
    setResult(null);
  };

  return (
    <OtherLayout>
    <div className="min-h-screen  flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl space-y-4">
        <h2 className="text-xl font-bold text-center">Gravel Calculator</h2>

        {/* Area Type */}
        <div>
          <p className="font-medium mb-1">Area to Cover:</p>
          <div className="flex gap-4 mb-2">
            <label><input type="radio" name="areaType" value="total" checked={areaType === 'total'} onChange={() => setAreaType('total')} /> Total Area</label>
            <label><input type="radio" name="areaType" value="rectangle" checked={areaType === 'rectangle'} onChange={() => setAreaType('rectangle')} /> Rectangle</label>
            <label><input type="radio" name="areaType" value="circle" checked={areaType === 'circle'} onChange={() => setAreaType('circle')} /> Circle</label>
          </div>

          {areaType === 'total' && (
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Total Area"
                value={totalArea}
                onChange={(e) => setTotalArea(e.target.value)}
                className="border w-full px-2 py-1 rounded"
              />
              <select value={areaUnit} onChange={(e) => setAreaUnit(e.target.value)} className="border px-2 py-1 rounded">
                <option>square feet</option>
                <option>square meters</option>
              </select>
            </div>
          )}

          {areaType === 'rectangle' && (
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Length (ft)"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="border px-2 py-1 rounded"
              />
              <input
                type="number"
                placeholder="Width (ft)"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="border px-2 py-1 rounded"
              />
            </div>
          )}

          {areaType === 'circle' && (
            <input
              type="number"
              placeholder="Radius (ft)"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              className="border px-2 py-1 rounded w-full"
            />
          )}
        </div>

        {/* Depth */}
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Depth"
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
            className="border w-full px-2 py-1 rounded"
          />
          <select value={depthUnit} onChange={(e) => setDepthUnit(e.target.value)} className="border px-2 py-1 rounded">
            <option value="inches">inches</option>
            <option value="feet">feet</option>
          </select>
        </div>

        {/* Density */}
        <div>
          <label className="font-medium block mb-1">Gravel Density:</label>
          <select
            value={density}
            onChange={(e) => setDensity(parseFloat(e.target.value))}
            className="border w-full px-2 py-1 rounded"
          >
            <option value={100}>Gravel (0.2"–2") ~ 100 lb/ft³</option>
            <option value={120}>Crushed Stone ~ 120 lb/ft³</option>
            <option value={95}>Pea Gravel ~ 95 lb/ft³</option>
          </select>
        </div>

        {/* Price */}
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border w-full px-2 py-1 rounded"
          />
          <select value={priceUnit} onChange={(e) => setPriceUnit(e.target.value)} className="border px-2 py-1 rounded">
            <option>per cubic foot</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button onClick={handleCalculate} className="bg-green-600 text-white py-2 px-4 rounded w-full hover:bg-green-700">Calculate</button>
          <button onClick={handleClear} className="bg-gray-400 text-white py-2 px-4 rounded w-full hover:bg-gray-500">Clear</button>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-gray-100 border rounded p-4 space-y-1 text-gray-800">
            {result.error ? (
              <p className="text-red-600">{result.error}</p>
            ) : (
              <>
                <p><strong>Volume:</strong> {result.volume} cubic feet</p>
                <p><strong>Weight:</strong> {result.weight} tons</p>
                {result.cost && <p><strong>Cost:</strong> ${result.cost}</p>}
              </>
            )}
          </div>
        )}
      </div>
    </div>
    </OtherLayout>
  );
}
