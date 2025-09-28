'use client';
import { useState } from 'react';
import OtherLayout from '@/components/OtherLayout';

export default function TileCalculator() {
  const [tileLength, setTileLength] = useState('');
  const [tileWidth, setTileWidth] = useState('');
  const [tileUnit, setTileUnit] = useState('inches');

  const [areaType, setAreaType] = useState('dimensions');
  const [areaLength, setAreaLength] = useState('');
  const [areaWidth, setAreaWidth] = useState('');
  const [areaUnit, setAreaUnit] = useState('feet');
  const [totalArea, setTotalArea] = useState('');

  const [gapSize, setGapSize] = useState('0.25');
  const [gapUnit, setGapUnit] = useState('inches');

  const [boxSize, setBoxSize] = useState('');
  const [price, setPrice] = useState('');
  const [result, setResult] = useState(null);

  const convertToInches = (value, unit) => {
    return unit === 'feet' ? value * 12 : value;
  };

  const convertToSqFeet = (area, unit) => {
    return unit === 'square meters' ? area * 10.7639 : area;
  };

  const calculate = () => {
    const tileL = convertToInches(parseFloat(tileLength || 0), tileUnit);
    const tileW = convertToInches(parseFloat(tileWidth || 0), tileUnit);
    const gap = convertToInches(parseFloat(gapSize || 0), gapUnit);

    if (tileL <= 0 || tileW <= 0) {
      setResult({ error: 'Please enter valid tile size.' });
      return;
    }

    // Tile area in square inches
    const tileAreaInches =
      (tileL + gap) * (tileW + gap);

    // Area to cover in square feet
    let areaToCover = 0;
    if (areaType === 'dimensions') {
      const aL = parseFloat(areaLength || 0);
      const aW = parseFloat(areaWidth || 0);
      areaToCover = aL * aW;
    } else {
      areaToCover = convertToSqFeet(parseFloat(totalArea || 0), areaUnit);
    }

    if (areaToCover <= 0 || isNaN(areaToCover)) {
      setResult({ error: 'Please enter valid area values.' });
      return;
    }

    // Convert tile area from inches² to feet²
    const tileAreaFeet = tileAreaInches / 144;

    // Total tiles needed
    const tileCount = Math.ceil(areaToCover / tileAreaFeet);

    const boxes = boxSize ? Math.ceil(tileCount / parseFloat(boxSize)) : null;
    const cost = price ? (tileCount * parseFloat(price)).toFixed(2) : null;

    setResult({
      tileCount,
      boxes,
      cost,
    });
  };

  const clear = () => {
    setTileLength('');
    setTileWidth('');
    setAreaLength('');
    setAreaWidth('');
    setTotalArea('');
    setGapSize('0.25');
    setBoxSize('');
    setPrice('');
    setResult(null);
  };

  return (
    <OtherLayout>
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow w-full max-w-2xl space-y-4">
        <h2 className="text-xl font-bold text-center">Tile Calculator</h2>

        {/* Tile Size */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold">Tile Size: Length</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={tileLength}
                onChange={(e) => setTileLength(e.target.value)}
                className="border w-full px-2 py-1 rounded"
              />
              <select
                value={tileUnit}
                onChange={(e) => setTileUnit(e.target.value)}
                className="border px-2 py-1 rounded"
              >
                <option>inches</option>
                <option>feet</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block font-semibold">Tile Size: Width</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={tileWidth}
                onChange={(e) => setTileWidth(e.target.value)}
                className="border w-full px-2 py-1 rounded"
              />
              <select
                value={tileUnit}
                onChange={(e) => setTileUnit(e.target.value)}
                className="border px-2 py-1 rounded"
              >
                <option>inches</option>
                <option>feet</option>
              </select>
            </div>
          </div>
        </div>

        {/* Area to Cover */}
        <div className="bg-green-100 p-3 rounded space-y-2">
          <label className="font-semibold block">Area to Cover:</label>
          <div className="flex gap-4 mb-2">
            <label>
              <input
                type="radio"
                name="areaType"
                value="dimensions"
                checked={areaType === 'dimensions'}
                onChange={() => setAreaType('dimensions')}
              />{' '}
              Use Dimensions
            </label>
            <label>
              <input
                type="radio"
                name="areaType"
                value="total"
                checked={areaType === 'total'}
                onChange={() => setAreaType('total')}
              />{' '}
              Use Total Area
            </label>
          </div>

          {areaType === 'dimensions' ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold">Length</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={areaLength}
                    onChange={(e) => setAreaLength(e.target.value)}
                    className="border w-full px-2 py-1 rounded"
                  />
                  <select
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value)}
                    className="border px-2 py-1 rounded"
                  >
                    <option>feet</option>
                    <option>meters</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold">Width</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={areaWidth}
                    onChange={(e) => setAreaWidth(e.target.value)}
                    className="border w-full px-2 py-1 rounded"
                  />
                  <select
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value)}
                    className="border px-2 py-1 rounded"
                  >
                    <option>feet</option>
                    <option>meters</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="number"
                value={totalArea}
                onChange={(e) => setTotalArea(e.target.value)}
                className="border w-full px-2 py-1 rounded"
              />
              <select
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value)}
                className="border px-2 py-1 rounded"
              >
                <option>square feet</option>
                <option>square meters</option>
              </select>
            </div>
          )}
        </div>

        {/* Gap Size */}
        <div>
          <label className="font-semibold block">Gap Size:</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={gapSize}
              onChange={(e) => setGapSize(e.target.value)}
              className="border w-full px-2 py-1 rounded"
            />
            <select
              value={gapUnit}
              onChange={(e) => setGapUnit(e.target.value)}
              className="border px-2 py-1 rounded"
            >
              <option>inches</option>
              <option>feet</option>
            </select>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            Tile grout spacing, use negative value for overlaps.
          </p>
        </div>

        {/* Box and Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold block">Box Size (tiles per box):</label>
            <input
              type="number"
              value={boxSize}
              onChange={(e) => setBoxSize(e.target.value)}
              className="border w-full px-2 py-1 rounded"
            />
          </div>
          <div>
            <label className="font-semibold block">Price (optional):</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border w-full px-2 py-1 rounded"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={calculate}
            className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="bg-gray-400 text-white px-4 py-2 rounded w-full hover:bg-gray-500"
          >
            Clear
          </button>
        </div>

        {/* Result */}
        {result && (
  <div className="bg-gray-100 p-4 rounded border space-y-2">
    {result.error ? (
      <p className="text-red-600">{result.error}</p>
    ) : (
      <>
        <p><strong>Tiles Needed:</strong> {result.tileCount} Pieces</p>
        {result.boxes !== null && (
          <p><strong>Boxes Needed:</strong> {result.boxes} Boxes</p>
        )}
        <p><strong>Total Area:</strong> {result.areaToCover} foot²</p>
        <p>
          <strong>Purchase 5% - 10% more:</strong> {result.tile5} - {result.tile10} tiles or {result.box5} - {result.box10} boxes for cutting, waste, and possible future repairs.
        </p>
        {result.cost && (
          <p>
            At ${price} per tile, it will cost <strong>${result.cost}</strong>. If purchasing 5% - 10% more, the cost will be <strong>${result.cost5} - ${result.cost10}</strong>.
          </p>
        )}
      </>
    )}
  </div>
)}

      </div>
    </div>
    </OtherLayout>

  );
}
