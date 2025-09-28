'use client';
import Link from 'next/link';
import FinancialLayout from "@/components/FinancialLayout";

const calculators = {
  
 
};

export default function RealEstateHome() {
  return (
    <FinancialLayout>
        <div className='flex -ml-12'>
      <div className="max-w-4xl mx-auto p-6 bg-white w-full mr-8 mb-5 text-black">
        <h1 className="text-base font-bold mb-3 ">Real Estate Calculators</h1>
        <p className="mb-6 text-sm text-gray-700">
        Real estate decisions often involve complex math—whether you're buying, renting, investing, or building. To make things easier, we’ve created a collection of real estate calculators designed to help you crunch the numbers and plan confidently. Below is a curated list of calculators for both financial and construction-related needs. If you don't see the tool you need, feel free to reach out—we’re always open to building new solutions for the community.
        </p>
        <h2 className="text-lg font-semibold mb-4">Financial</h2>
        <li>Mortgage Calculator – Explore different mortgage options or compare terms and interest rates.</li>
        <li>Home Affordability Calculator – Estimate how much house you can afford based on your income and expenses.</li>
        <li>Mortgage Payoff Planner – See how extra or lump-sum payments could reduce your mortgage term.</li>
        <li>Refinance Analyzer – Run the numbers on refinancing your home loan and weigh the benefits.</li>
        <li>FHA Loan Estimator – Break down potential payments and qualification options for FHA-backed mortgages.</li>
        <li>VA Mortgage Estimator – Designed for veterans, this tool helps calculate VA loan costs and benefits.</li>
        <li>Down Payment Helper – Plan your home purchase by calculating ideal down payment amounts and related costs.</li>
        <li>APR Breakdown Tool – Understand the full cost of a loan by factoring in fees and points.</li>
        <li>Rental Property Calculator – Evaluate rental investments using cash flow, ROI, and cap rate metrics.</li>
        <li>Rent Budget Calculator – Estimate affordable rent based on your financial situation.</li>
        <li>Rent vs. Buy Evaluator – Weigh the pros and cons of renting versus owning in your specific scenario.</li>

        <h2 className="text-lg font-semibold mb-4">Other</h2>
        <li>Area Estimator – Quickly calculate the total area of any land or property layout for planning or comparison purposes.</li>
        <li>Concrete Volume Tool – Figure out how much concrete is required for foundations, slabs, or other construction elements.</li>
        <li>BTU Needs Estimator – Determine the appropriate British Thermal Units (BTUs) necessary for heating or cooling spaces efficiently.</li>
        <li>Stair Builder Helper – Instantly compute stair dimensions like rise, run, and total height based on your design specs.</li>
        <li>Tile Coverage Calculator – Estimate the number of tiles required to cover floors, walls, or roofing for any surface area.</li>
        <li>Square Foot Calculator – Get a precise square footage measurement for rooms, buildings, or entire properties.</li>
        <li>Roofing Materials Estimator – Assess total roof area and estimate the quantity of shingles or materials needed for a roofing job.</li>

        {Object.entries(calculators).map(([category, items]) => (
          <div key={category} className="mb-8">
            <h2 className="text-xl font-semibold mb-2">{category}</h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {items.map(({ name, path }) => (
                <li key={name}>
                  <Link href={path} className="text-blue-600 hover:underline">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </div>
    </FinancialLayout>
  );
}    