'use client';

import { useState } from 'react';
import MathLayout from '@/components/MathLayout';

export default function MatrixCalculator() {
  const size = 4;
  const initialMatrix = Array(size).fill(null).map(() => Array(size).fill(''));
  const [matrixA, setMatrixA] = useState(initialMatrix);
  const [matrixB, setMatrixB] = useState(initialMatrix);
  const [result, setResult] = useState(initialMatrix);

  const handleInputChange = (matrixSetter, row, col, value) => {
    matrixSetter(prev => {
      const updated = prev.map(r => [...r]);
      updated[row][col] = value;
      return updated;
    });
  };

  const parseMatrix = (matrix) => matrix.map(row => row.map(val => parseFloat(val) || 0));

  const calculate = (operation) => {
    const A = parseMatrix(matrixA);
    const B = parseMatrix(matrixB);
    const R = Array(size).fill(null).map(() => Array(size).fill(0));

    switch (operation) {
      case 'add':
        for (let i = 0; i < size; i++)
          for (let j = 0; j < size; j++) R[i][j] = A[i][j] + B[i][j];
        break;
      case 'sub':
        for (let i = 0; i < size; i++)
          for (let j = 0; j < size; j++) R[i][j] = A[i][j] - B[i][j];
        break;
      case 'mul':
        for (let i = 0; i < size; i++) {
          for (let j = 0; j < size; j++) {
            for (let k = 0; k < size; k++) {
              R[i][j] += A[i][k] * B[k][j];
            }
          }
        }
        break;
      case 'div':
        for (let i = 0; i < size; i++)
          for (let j = 0; j < size; j++) R[i][j] = B[i][j] !== 0 ? A[i][j] / B[i][j] : 0;
        break;
      default:
        return;
    }

    setResult(R);
  };

  const clearMatrices = () => {
    setMatrixA(initialMatrix);
    setMatrixB(initialMatrix);
    setResult(initialMatrix);
  };
  return (
    <MathLayout>
      <div className="flex -ml-12">
        <div className="p-6 text-black bg-white w-80 rounded max-w-4xl mx-auto space-y-6">
          <h1 className="text-2xl font-bold mb-4">Matrix Calculator (4x4)</h1>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <h2 className="font-semibold mb-2">Matrix A</h2>
              <div className="grid grid-cols-4 gap-2">
                {matrixA.map((row, i) =>
                  row.map((val, j) => (
                    <input
                      key={`a-${i}-${j}`}
                      value={val}
                      onChange={(e) => handleInputChange(setMatrixA, i, j, e.target.value)}
                      className="border p-1 w-9 text-center rounded"
                    />
                  ))
                )}
              </div>
            </div>
            <div>
              <h2 className="font-semibold mb-2">Matrix B</h2>
              <div className="grid grid-cols-4 gap-2">
                {matrixB.map((row, i) =>
                  row.map((val, j) => (
                    <input
                      key={`b-${i}-${j}`}
                      value={val}
                      onChange={(e) => handleInputChange(setMatrixB, i, j, e.target.value)}
                      className="border p-1 w-9 text-center rounded"
                    />
                  ))
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-4 flex-wrap">
          <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-700">A + B</button>
            <button onClick={() => calculate('sub')} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">A − B</button>
            <button onClick={() => calculate('mul')} className="bg-blue-500 text-white px-4 py-2 roundedhover:bg-blue-700">A × B</button>
            <button onClick={() => calculate('div')} className="bg-blue-500 text-white px-4 py-2 roundedhover:bg-blue-700">A ÷ B</button>
            <button onClick={clearMatrices} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700">Clear</button>
          </div>
          <div>
            <h2 className="font-semibold ">Result</h2>
            <div className="grid grid-cols-4 gap-2">
              {result.map((row, i) =>
                row.map((val, j) => (
                    <div key={`r-${i}-${j}`} className="border p-1 w-16 text-center  bg-gray-100 rounded min-h-[40px]">
                    {typeof val === 'number' ? val.toFixed(2) : ''}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

         {/* Content of Scientific Notation calculator */}
    <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
        <h1 className='font-bold'>What is Matrix calculator?</h1>
        <p className='text-base'>A matrix is a rectangular arrangement of numbers, symbols, or expressions, organized in rows and columns. It’s a powerful tool used in various fields like mathematics, physics, computer science, engineering, and more. </p>
        <p>Matrices are useful for representing data, solving systems of equations, transforming coordinates, and performing complex computations in areas like graphics rendering, machine learning, and data analysis.</p>
        <h4 className='font-bold'>Matrix Dimensions</h4>
        <p>The size or dimension of a matrix is written as m × n, where:</p>
        <p>m = number of rows</p>
        <p>n = number of columns</p>
        <p>For example, a matrix with 3 rows and 4 columns is a 3 × 4 matrix.</p>
        <p>To refer to a specific value in a matrix, subscripts are used. For instance, a₁₃ refers to the element in the first row and third column.</p>
        <h4 className='font-bold'>Matrix Operations</h4>
        <p>This calculator supports the following operations:</p>
        <li>Addition (A + B): Adds corresponding elements from two matrices.</li>
        <li>Subtraction (A − B): Subtracts elements of the second matrix from the first.</li>
        <li>Multiplication (A × B): Multiplies matrices using matrix multiplication rules.</li>
        <li>Element-wise Division (A ÷ B): Divides elements of matrix A by the corresponding elements in B.</li>
    </div>
    </MathLayout>
  );
}