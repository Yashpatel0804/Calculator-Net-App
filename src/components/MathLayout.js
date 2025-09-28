"use client";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function CalculatorLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const categories = [
    {
      name: "Math Calculators",
      calculators: [
        { name: "Percentage Calculator", path: "/math-calculators/Percentage"},
        { name: "Random Number Calculator", path: "/math-calculators/Randomnumber"},
        { name: "Exponent Calculator", path: "/math-calculators/ExponentCalculator"},
        { name: "Log Calculator", path: "/math-calculators/LogCalculator"},
        { name: "Root Calculator", path: "/math-calculators/RootCalculator"},
        { name: "Factor Calculator", path: "/math-calculators/FactorCalculator"},
        { name: "Rounding Calculator", path: "/math-calculators/RoundingCalculator"},
        { name: "Binary Calculator", path: "/math-calculators/BinaryCalculator"},
        { name: "Hex Calculator", path: "/math-calculators/HexCalculator"},
        { name: "Scientific Notation Calculator", path: "/math-calculators/ScientificNotationCalculator"},
        { name: "Scientific Calculator", path: "/math-calculators/Scientificcalculator"},
        { name: "Big Number Calculator", path: "/math-calculators/BigNumbercalculator"},
        { name: "Matrix Calculator", path: "/math-calculators/MatrixCalculator"},
        { name: "Quadratic Calculator", path: "/math-calculators/QuadraticCalculator"},
        { name: "Least Common Factor Calculator", path: "/math-calculators/LCMcalculator"},
        { name: "Greatest Common Factor Calculator", path: "/math-calculators/GCFcalculator"},
        { name: "Ratio Calculator", path: "/math-calculators/RatioCalculator"},
        { name: "Half Life Calculator", path: "/math-calculators/HalfLifeCalculator"},
        { name: "Percentage Error Calculator", path: "/math-calculators/PercentageError"},
        { name: "Slope Calculator", path: "/math-calculators/Slope"},
      ],
    },
    {
      name: "Statistics Calculators",
      calculators: [
        { name: "Standard Deviation Calculator", path: "/math-calculators/Standard-deviation" },
        { name: "Mean Median Mode Calculator", path: "/math-calculators/MeanMedianMode" },
        { name: "Sample Size Calculator", path: "/math-calculators/SampleSize" },
        { name: "Confidence Interval Calculator", path: "/math-calculators/ConfidenceInterval" },
        { name: "Probability Events Calculator", path: "/math-calculators/ProbabilityTwoEvents" },
        { name: "Permulation and Combination Calculator", path: "/math-calculators/Permulation" },
        { name: "Statistics Calculator", path: "/math-calculators/StatisticsCalculator" },
        { name: " Sequence Calculator", path: "/math-calculators/SequencsCalculator" },   
        { name: "Z-score Calculator", path: "/math-calculators/Z-scoreCalculator" }, 
       
      ],
    },
    {
      name: "Geometric Calculators",
      calculators: [
        { name: "Circle Calculator", path: "/math-calculators/CircleCalculator" },
        { name: "Pythagorean Calculator", path: "/math-calculators/Pythagoreantheoremcalculator" },
        { name: "Triangle Calculator", path: "/math-calculators/TriangleCalculator" },
        // { name: "Area Calculator", path: "/math-calculators/AreaCalculator" },
        // { name: "Volume Calculator", path: "/math-calculators/VolumeCalculator" },
        // { name: "Distance Calculator", path: "/math-calculators/DistanceCalculator" },
        // { name: "Angle Calculator", path: "/math-calculators/AngleCalculator" },
        { name: "Right Triangle Calculator", path: "/math-calculators/RightTriangle" },
       
      ],
    },
  ];

  const [selectedCalculator, setSelectedCalculator] = useState("/math-calculators/Percentage");

  useEffect(() => {
    if (pathname) {
      setSelectedCalculator(pathname);
    }
  }, [pathname]);

  const handleBackToCategories = () => {
    setSelectedCalculator("/math-calculators");
    router.push("/Categories");
  };

  const handleCategoryClick = (path) => {
    setSelectedCalculator(path);
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-gray-30 ">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-6 ">
        <div className="flex flex-col lg:flex-row gap-2 relative ">
          {/* Left Sidebar - Categories - Fixed */}
          <aside className="w-44 hidden lg:block">
            <div className=" w-52 space-y-3 mt-20">
              <Navbar />
              <button
                onClick={handleBackToCategories}
                className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 flex items-center justify-center lg:justify-start text-sm"
              >
                ← Back to Categories
              </button>
              {categories.map((category, idx) => (
                <div key={idx}>
                  <h2 className="text-md font-bold text-gray-800 mt-4 mb-2">{category.name}</h2>
                  <ul className="space-y-1">
                    {category.calculators.map((item, index) => (
                      <li key={index}>
                        <button
                          onClick={() => handleCategoryClick(item.path)}
                          className="w-full p-2 text-left bg-white text-gray-800 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                        >
                          {item.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>

          {/* Mobile Sidebar */}
          <aside className="w-full lg:hidden space-y-3 mb-4">
            <button
              onClick={handleBackToCategories}
              className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 flex items-center justify-center text-sm"
            >
              ← Back to Categories
            </button>
            {categories.map((category, idx) => (
              <div key={idx}>
                <h2 className="text-md font-bold text-gray-800 mt-4 mb-2">{category.name}</h2>
                <ul className="space-y-1">
                  {category.calculators.map((item, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleCategoryClick(item.path)}
                        className="w-full p-2 text-left bg-white text-gray-800 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          {/* Main Content */}
          <main className="flex-1 lg:ml-24">
            <div className="flex flex-col lg:flex-row mt-20">
              <div className="flex-1 flex justify-start pl-0">
                {children}
              </div>
              <aside className="w-full lg:w-64 mt-6 lg:mt-0 lg:ml-16 space-y-4">
                <div className="bg-gray-200 rounded-md shadow-lg p-4 h-40 -ml-8 flex items-center justify-center transition-transform transform hover:scale-105">
                  <p className="text-gray-600 text-lg">Advertisement</p>
                </div>
                <div className="bg-white rounded-md shadow-lg p-4 mt-10 -ml-8">
                  <h2 className="text-lg font-semibold text-gray-800 mb-3">Related Calculators</h2>
                  <ul className="space-y-1 text-blue-600 text-sm">
                    <li><a href="/DateCalculator" className="hover:underline hover:text-blue-800">Date Calculator</a></li>
                    <li><a href="/CalculateHours" className="hover:underline hover:text-blue-800">Time Calculator</a></li>
                    <li><a href="/gpa-calculator" className="hover:underline hover:text-blue-800">GPA Calculator</a></li>
                    <li><a href="/AgeCalculator" className="hover:underline hover:text-blue-800">Age Calculator</a></li>
                    <li><a href="/BMI-Calculator" className="hover:underline hover:text-blue-800">BMI Calculator</a></li>
                    <li><a href="/LoanCalculator" className="hover:underline hover:text-blue-800">Loan Calculator</a></li>
                    <li><a href="/TaxCalculator" className="hover:underline hover:text-blue-800">Tax Calculator</a></li>
                    <li><a href="/MortgageCalculator" className="hover:underline hover:text-blue-800">Mortgage Calculator</a></li>
                    <li><a href="/SalaryCalculator" className="hover:underline hover:text-blue-800">Salary Calculator</a></li>
                    <li><a href="/more-calculators" className="hover:underline hover:text-blue-800">More Calculators</a></li>
                  </ul>
                </div>
              </aside>
            </div>
          </main>
          <Footer/>
        </div>
      </div>
    </div>
  );
}