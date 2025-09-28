"use client";
import React, { useState } from 'react';
import { Info } from "lucide-react";
import { Dialog } from "@headlessui/react";
import MathLayout from '@/components/MathLayout';

const PercentageCalculator = () => {
    const [percentage, setPercentage] = useState('');
    const [number, setNumber] = useState('');
    const [result, setResult] = useState('');
    const [decimal, setDecimal] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const calculate = async () => {
        if (!number || !percentage) {
            alert("Please enter both values.");
            return;
        }

        try {
            const res = await fetch('http://localhost:5006/api/percentage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ number, percentage })
            });

            const data = await res.json();
            if (res.ok) {
                setResult(data.result);
                setDecimal(data.decimal);
            } else {
                alert(data.error || "Something went wrong");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to connect to the API.");
        }
    };

    const clear = () => {
        setPercentage('');
        setNumber('');
        setResult('');
        setDecimal('');
    };

    return (
        <MathLayout>
            <div className="w-full max-w-sm mr-60 bg-white rounded-lg shadow-md p-3 sm:p-4">
                <div className="flex items-center justify-between mb-2">
                    <h1 className="text-base sm:text-lg font-bold text-gray-800">Percentage Calculator</h1>
                    <button onClick={() => setIsModalOpen(true)} className="text-red-500 hover:text-red-400">
                        <Info className="w-4 h-4" />
                    </button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block mb-1 text-sm font-medium">Value</label>
                        <input
                            type="number"
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                            className="w-full p-2 border rounded"
                            placeholder="Enter value"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium">Percentage</label>
                        <input
                            type="number"
                            value={percentage}
                            onChange={(e) => setPercentage(e.target.value)}
                            className="w-full p-2 border rounded"
                            placeholder="Enter percentage"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button onClick={calculate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Calculate
                        </button>
                        <button onClick={clear} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                            Clear
                        </button>
                    </div>
                    {result && (
                        <div className="mt-4 bg-gray-50 p-4 rounded shadow">
                            <p className="font-semibold">Percentage Value: <span className="text-blue-600">{result}</span></p>
                            <p className="font-semibold">Decimal Value: <span className="text-blue-600">{decimal}</span></p>
                        </div>
                    )}
                </div>
            </div>

            {/* Help Modal */}
            <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="fixed inset-0 bg-black/30" />
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <Dialog.Panel className="w-full max-w-md bg-white rounded-lg p-6">
                        <Dialog.Title className="text-xl font-bold">Percentage Calculator Help</Dialog.Title>
                        <Dialog.Description className="mt-4 text-gray-600">
                            This tool lets you calculate what percentage of a number is. Just input a value and a percentage, and it will show the percentage value and the decimal.
                        </Dialog.Description>
                        <div className="mt-6 text-right">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            >
                                Close
                            </button>
                        </div>
                    </Dialog.Panel>
                </div>
            </Dialog>
        </MathLayout>
    );
};

export default PercentageCalculator;
