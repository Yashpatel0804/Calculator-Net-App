'use client';
import React, { useState } from 'react';
import OtherLayout from '@/components/OtherLayout';

const RandomNumber = () => {
    const [lowerLimit, setLowerLimit] = useState(6); // Default lower limit
    const [upperLimit, setUpperLimit] = useState(20); // Default upper limit
    const [randomNumber, setRandomNumber] = useState(null);
    const [error, setError] = useState(null);

    // Generate Random Number by making a call to Flask API
    const generateRandomNumber = async () => {
        setError(null);
        setRandomNumber(null);

        try {
            const response = await fetch('http://localhost:5007/api/randomnumber', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ lower: lowerLimit, upper: upperLimit }),
            });

            const data = await response.json();

            if (response.ok) {
                setRandomNumber(data.random_number);
            } else {
                throw new Error(data.error || 'Something went wrong!');
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const clearNumber = () => {
        setLowerLimit('');
        setUpperLimit('');
        setRandomNumber(null);
        setError(null);
    };

    return (
        <OtherLayout>
            <div className="w-full max-w-sm mr-60 bg-white rounded-lg shadow-md p-4">
                <h1 className="text-lg font-bold text-gray-800 mb-2">Random Number Generator</h1>
                <p className="text-xs text-gray-600 mb-4">Generate random numbers within your specified range.</p>

                <div className="space-y-4">
                    <div className="mb-4">
                        <label htmlFor="lowerLimit" className="block mb-2 font-medium text-gray-700">Lower Limit</label>
                        <input
                            id="lowerLimit"
                            type="number"
                            className="w-full p-3 border rounded-lg outline-none ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 text-base"
                            value={lowerLimit}
                            onChange={(e) => setLowerLimit(Number(e.target.value))}
                            placeholder="Enter lower limit"
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="upperLimit" className="block mb-2 font-medium text-gray-700">Upper Limit</label>
                        <input
                            id="upperLimit"
                            type="number"
                            className="w-full p-3 border rounded-lg outline-none ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 text-base"
                            value={upperLimit}
                            onChange={(e) => setUpperLimit(Number(e.target.value))}
                            placeholder="Enter upper limit"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={generateRandomNumber}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                        >
                            Generate Number
                        </button>
                        <button
                            onClick={clearNumber}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                        >
                            Clear
                        </button>
                    </div>

                    {error && (
                        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">
                            <p className="text-sm">{error}</p>
                        </div>
                    )}

                    {randomNumber !== null && (
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                            <h2 className="text-lg font-semibold mb-3">Your Random Number is:</h2>
                            <div className="bg-white p-4 rounded-lg shadow-sm">
                                <p className="text-2xl font-bold text-blue-600">{randomNumber}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </OtherLayout>
    );
};

export default RandomNumber;
