

"use client";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Breadcrumbs from "@/components/Breadcrumbs"; 

export default function CalculatorLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  
  <h2 className="text-xl font-bold mb-4">Health Calculators</h2>
  const categories = [
    {
      name: "Health Calculators",
      
      name: "  Fitness Calculators",
      calculators: [
        { name: "BMI Calculator", path: "/health-calculators/BMI" },   
        { name: "Calorie Calculator", path: "/health-calculators/Calorie" },           
        { name: "Body fat Calculator", path: "/health-calculators/BodyFat" }, 
        { name: "BMR Calculator", path: "/health-calculators/BMR" },         
        { name: "health weight Calculator", path: "/health-calculators/healthweight" },   
        { name: "Target Heart Rate Calculator", path: "/health-calculators/TargetHeartRate" },  
        { name: "One Rep Max Calculator", path: "/health-calculators/OneRepMax" },  
        { name: "Army Body Fat Calculator", path: "/health-calculators/ArmyBodyFat" },  
        { name: "Ideal Weight Calculator", path: "/health-calculators/IdealWeight" },  
        { name: "Lean Body Mass Calculator", path: "/health-calculators/LeanBodyMass" },      
        { name: "Calories Burned Calculator", path: "/health-calculators/CaloriesBurned" },           
      ],
    },
    {  
      name: "Pregnancy Calculators",
      calculators: [    
        { name: "Periods Calculator", path: "/health-calculators/Periods" },  
        { name: "Conception Calculator", path: "/health-calculators/Conception" }, 
        { name: "Ovulation Calculator", path: "/health-calculators/Ovuulation" }, 
        { name: "Due Date Calculator", path: "/health-calculators/DueDate" },
        { name: "Preganancy Conception Calculator", path: "/health-calculators/PreganancyConception" },
        { name: "Preganancy weight gain Calculator", path: "/health-calculators/preganancyweightganin" },   
        { name: "Preganancy Calculator", path: "/health-calculators/Preganancy" },           
        
        
      ],
    },
    {
      name: "Other Calculators",
      calculators: [
        { name: "Body Surface Area Calculator ", path: "/health-calculators/BodySurfaceArea" }, 
        { name: "Body type Calculator ", path: "/health-calculators/Bodytype" },
        { name: "BAC Calculator ", path: "/health-calculators/BAC" }, 
        { name: "GFR Calculator ", path: "/health-calculators/GFR" },  
        { name: "TDEE Calculator ", path: "/health-calculators/TDEE" },   
        { name: "Fat Intake Calculator ", path: "/health-calculators/fatIntake" },        
        { name: "Protein Calculator ", path: "/health-calculators/ProteinCalculator" },        
        { name: "Carbohydrate Calculator ", path: "/health-calculators/Carbohydrate" },        
        { name: "Macro Calculator ", path: "/health-calculators/Macro" },        
        { name: "Macro Calculator ", path: "/health-calculators/Macro" },        
      ],
    },
   
  ];

  const [selectedCalculator, setSelectedCalculator] = useState("/health-calculators/AutoLoan");

  useEffect(() => {
    if (pathname) {
      setSelectedCalculator(pathname);
    }
  }, [pathname]);

  const handleBackToCategories = () => {
    setSelectedCalculator("/health-calculators");
    router.replace("/Categories");
  };

  // const handleCategoryClick = (path) => {
  //   setSelectedCalculator(path);
  //   router.push(path);
  // };

  const handleCategoryClick = (path) => {
    if (path !== pathname) {
      router.push(path);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-30 ">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 ml-14 py-6 ">
        <div className="flex flex-col lg:flex-row gap-2 relative ">
         

<aside className="w-44 hidden lg:block">
  <div className="w-52 space-y-3 mt-20">
    <Navbar />
   

    <button
      onClick={handleBackToCategories}
      className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 flex items-center justify-center lg:justify-start text-sm"
    >
      ← Back to Categories
    </button>

    {/* Main Header */}
    <h2 className="text-xl font-bold text-gray-900 mt-6 mb-2">Health Calculators</h2>

    {/* Categories */}
    {categories.map((category, idx) => (
      <div key={idx}>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">{category.name}</h3>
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
          <Footer />
        </div>
      </div>
    </div>
  );
}


















