// app/permutation-combination/page.jsx
"use client";

import { useState } from "react";
import MathLayout from "@/components/MathLayout";


export default function PermutationCombinationCalculator() {
  const [n, setN] = useState(0);
  const [r, setR] = useState(0);
  const [permutation, setPermutation] = useState(null);
  const [combination, setCombination] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const calculate = async () => {
    if (r > n || n < 0 || r < 0) {
      setErrorMessage("Ensure 0 <= r <= n and values are non-negative.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/perm-comb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ n, r }),
      });

      if (response.ok) {
        const data = await response.json();
        setPermutation(data.permutation);
        setCombination(data.combination);
        setErrorMessage(""); // Clear any previous error messages
      } else {
        const errorData = await response.json();
        setErrorMessage(errorData.error || "An error occurred");
      }
    } catch (error) {
      setErrorMessage("Failed to communicate with the server.");
    }
  };

  const clear = () => {
    setN(0);
    setR(0);
    setPermutation(null);
    setCombination(null);
    setErrorMessage("");
  };

  return (
    <MathLayout>
        <div className="flex-1 -ml-12">
        <div className="bg-white text-black w-72 p-6 rounded-lg shadow-md max-w-lg mx-auto ">
      <h1 className="text-base font-bold mb-4">Permutation  & Combination Calculator</h1>

      <div className="space-y-4 max-w-md">
        <div>
          <label className="block font-medium">Total Amount in a Set (n)</label>
          <input
            type="number"
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Amount in each Sub-Set (r)</label>
          <input
            type="number"
            value={r}
            onChange={(e) => setR(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div className="flex gap-2">
          <button onClick={calculate} className="bg-blue-600 text-white px-4 py-2 rounded">
            Calculate
          </button>
          <button onClick={clear} className="bg-red-500  text-white px-4 py-2 rounded">
            Clear
          </button>
        </div>

        {permutation !== null && combination !== null && (
          <div className="bg-white p-4 rounded mt-4">
            <h2 className="text-lg font-semibold mb-2">Result</h2>
            <p>
              Permutations, <strong>nP<sub>r</sub></strong> = {n}! / ({n} - {r})! = <span className="text-green-700 font-bold">{permutation}</span>
            </p>
            <p className="mt-2">
              Combinations, <strong>nC<sub>r</sub></strong> = {n}! / ({r}! × ({n} - {r})!) = <span className="text-green-700 font-bold">{combination}</span>
            </p>
          </div>
        )}
      </div>
      </div>

        {/* permulation content here */}
        <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1   mt-4 mx-auto max-w-xl">
        <h4 className='font-bold'>Combinations (C):</h4>
        <p> the number of ways to choose items where the order does not matter.</p>
        <p>Combinations are a type of selection problem where order does not matter. They are closely related to permutations, but unlike permutations where the arrangement is important, combinations focus purely on which items are selected, regardless of the sequence.</p>
        <p>Combinations are commonly represented using notations like nCr, C(n, r), or using the binomial coefficient format:
          (n/r)
        This calculator focuses on combinations without replacement, meaning that once an item is selected, it cannot be selected again. Repetition is not allowed in these calculations.</p>
        <p> Suppose you’re choosing 2 strikers from a team of 11 players. The key difference here is that both players will play the same role, and the order in which they are selected doesn't matter.</p>
        <p>Labeling the team members as:
        A B C D E F G H I J K — 11 players</p>
        <p>If you select A and B, it doesn't matter whether you chose A first or B first—they’ll both be strikers either way. So A, B and B, A are considered the same combination.</p>
        </div>
      </div>

      {/* permulation content here */}
      <div className="bg-white p-4 text-gray-800 rounded-lg shadow-lg text-sm w-full grid-cols-1 ml-4  mb-10 mx-auto max-w-xl">
      <h2 className='font-bold'>What is Permutation & Combination calculator?</h2>
      <p>A permutation is all about arranging items in a specific sequence. The position of each element matters. If you're forming a password or organizing race results, changing the order results in a different outcome. For example, ABC is not the same as CAB.</p>
      <p>A combination, on the other hand, is about selecting items without paying attention to the order. If you're choosing a group of people for a team or selecting ingredients for a recipe, the arrangement doesn’t make a difference. Selecting apple, banana, cherry is the same as cherry, banana, apple.</p>
      <h4 className='font-bold'>Permutation(P):</h4>
      <p>the number of ways to arrange items where the order matters</p>
      <p>This calculator is designed to handle a classic type of permutation problem: selecting and arranging r items from a total of n elements where no item is reused. This concept is often called an r-permutation of n, and it's represented in various ways such as nPr, P(n, r), or simply permutation(n, r).</p>
      <p>Imagine you're choosing two distinct roles—say, a team captain and a goalkeeper—from a soccer team of 11 players. One person can’t fill both roles, so each pick must be a different person.</p>
      <p>Let’s label the players:
      A B C D E F G H I J K — 11 total members</p>
      <li>First pick (Captain): You have 11 options. Let's say you choose A.</li>
      <li>Second pick (Goalkeeper): Since A is now excluded, you have only 10 remaining options.</li>
      <p>So, the total number of ways to assign the two roles is: 11×10=110</p>
      <p>This example shows how the number of choices decreases with each selection. If you were assigning all 11 players to unique positions, the full permutation would be:
      11!=11×10×9×…×1</p>
      <h4 className='font-bold'>When to use permutation:</h4>
      <p>Use permutations when the arrangement or sequence of items matters. Any time a problem is asking about ways to order, rank, arrange, or schedule, it’s likely a permutation problem.</p>
      <li>Types of Permutation:</li>
      <li>1. Permutations Without Replacement (Most Common)</li>
      <li>2. Permutations With Replacement</li>
      <li>3. Permutations of Repeated Elements</li>

      </div>
    </MathLayout>
  );
}