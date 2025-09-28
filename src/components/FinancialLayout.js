"use client";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Breadcrumbs from "@/components/Breadcrumbs"; 

export default function CalculatorLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  
  <h2 className="text-xl font-bold mb-4">Financial Calculators</h2>
  const categories = [
    {
      name: "Financial Calculators",
      
      name: "Tax and Salary",
      calculators: [
        { name: "Salary Calculator", path: "/financial-calculators/AutoLoan" }, 
        { name: "Marriage Tax Calculator", path: "/financial-calculators/Marriagetax" },
        { name: "Estate Calculator", path: "/financial-calculators/EstateCalculator" },
        { name: "Take-home-paycheck Calculator", path: "/financial-calculators/paycheck" }, 
        { name: "Income tax Calculator", path: "/financial-calculators/Incometax" }, 
      ],
    },
    {  
      name: "Moratge and Real Estate",
      calculators: [    
        { name: "Mortage Calculator", path: "/financial-calculators/MortageCalculator" },    
        { name: "Amortization Calculator", path: "/financial-calculators/Amortization" },  
        { name: "Mortage Pay Off Calculator", path: "/financial-calculators/MortagePayOff" },   
        { name: "House Affordability Calculator", path: "/financial-calculators/HouseAffordability" }, 
        { name: "Rent Calculator", path: "/financial-calculators/rentcalculator" },   
        { name: "Dept to income Calculator", path: "/financial-calculators/Depttoincome" },     
        { name: "Real Estate Calculator", path: "/financial-calculators/RealEstate" },    
        { name: "Refinance Calculator ", path: "/financial-calculators/RefinanceCalculator" }, 
        { name: "Rental Property Calculator ", path: "/financial-calculators/RentalProperty" },
        { name: "ARP Calculator ", path: "/financial-calculators/APRCalculator" },     
        { name: "FHA Calculator ", path: "/financial-calculators/FHACalculator" },   
        { name: "VA Calculator ", path: "/financial-calculators/VAMortage" },      
        { name: "Down Payment Calculator ", path: "/financial-calculators/DownPayment" },  
        { name: "Rent vs Buy Calculator ", path: "/financial-calculators/RentvsBuy" },              
                   
      ],
    },
    {
      name: "Auto Calculators",
      calculators: [
        { name: "Auto Loan Calculator", path: "/financial-calculators/AutoLoan" }, 
        { name: "Auto Lease Calculator", path: "/financial-calculators/AutoLeaseCalculator" },
        { name: "Cash Back Calculator", path: "/financial-calculators/CashBack" }, 
       
      ],
    },
    {
      name: "Investment Calculators",
      calculators: [
        { name: "Interest Calculator ", path: "/financial-calculators/InteresttCalculator" },        
        { name: "Investment Calculator ", path: "/financial-calculators/InvestmentCalculator" },
        { name: "Finance Calculator ", path: "/financial-calculators/FinanceCalculator" },      
        { name: "Compound Interest Calculator ", path: "/financial-calculators/CompoundInterest" }, 
        { name: "Interest Rate Calculator ", path: "/financial-calculators/InterestRate" }, 
        { name: "Savings Calculator ", path: "/financial-calculators/Savings" },       
        { name: "Simple Interest Calculator ", path: "/financial-calculators/SimpleInterest" },         
        { name: "CD Calculator ", path: "/financial-calculators/CD" },    
        { name: "ROI Calculator ", path: "/financial-calculators/ROI" },  
        { name: "Future Value Calculator ", path: "/financial-calculators/FutureValue" },         
        { name: "Bond Calculator ", path: "/financial-calculators/Bond" }, 
        { name: "Average Return Calculator ", path: "/financial-calculators/AverageReturn" },   
        { name: "IRR Calculator ", path: "/financial-calculators/IRR" }, 
        { name: "Payback Period Calculator ", path: "/financial-calculators/PaybackPeriod" }, 
        { name: "present value Calculator ", path: "/financial-calculators/presentvalue" },   
      ],
    },
    {
      name: "Retirement Calculators",
      calculators: [
        { name: "IRA Calculator ", path: "/financial-calculators/IRACalculator" },  
        { name: "Roth IRA Calculator ", path: "/financial-calculators/RothIRA" }, 
        { name: "Annunity Payout Calculator ", path: "/financial-calculators/AnnunityPayout" },    
        { name: "Annunity Calculator ", path: "/financial-calculators/AnnunityCalculator" },    
        { name: "RMD Calculator ", path: "/financial-calculators/RMDCalculator" }, 
          
       
      ],
    },
    {
      name: "Other Calculators",
      calculators: [
        { name: "Loan Calculator ", path: "/financial-calculators/LoanCalculator" },  
        { name: "Currency Calculator ", path: "/financial-calculators/CurrencyCalculator" }, 
        { name: "Payment Calculator ", path: "/financial-calculators/PaymentCalculator" },    
        { name: "Inflation Calculator ", path: "/financial-calculators/InflationCalculator" },    
        { name: "Sales Tax Calculator ", path: "/financial-calculators/SalesTax" }, 
        { name: "Credit Card Calculator ", path: "/financial-calculators/CreditCard" }, 
        { name: "Credit Card Payoff Calculator ", path: "/financial-calculators/CreditCardPayoff" }, 
        { name: "Debt Pay Off Calculator ", path: "/financial-calculators/DebtPayOff" }, 
        { name: "Debt Consodilation Calculator ", path: "/financial-calculators/DebtConsodilation" }, 
        { name: "Re payment Calculator ", path: "/financial-calculators/Repayment" }, 
        { name: "College Cost Calculator ", path: "/financial-calculators/CollegeCost" }, 
        { name: "Vat Calculator ", path: "/financial-calculators/VatCalculator" }, 
        { name: "Depreciation Calculator ", path: "/financial-calculators/DepreciationCalculator" }, 
        { name: "Discount Calculator ", path: "/financial-calculators/DiscountCalculator" }, 
        { name: "Boat Loan Calculator ", path: "/financial-calculators/BoatLoan" }, 
        { name: "Personal Loan Calculator ", path: "/financial-calculators/PersonalLoan" }, 
        { name: "Buisness Loan Calculator ", path: "/financial-calculators/BuisnessLoan" }, 
        { name: "Lease Calculator ", path: "/financial-calculators/Lease" }, 
        { name: "Commisson  Calculator ", path: "/financial-calculators/Commisson" }, 
        { name: "Commisson  Calculator ", path: "/financial-calculators/Commisson" }, 


       
      ],
    },
  ];

  const [selectedCalculator, setSelectedCalculator] = useState("/financial-calculators/AutoLoan");

  useEffect(() => {
    if (pathname) {
      setSelectedCalculator(pathname);
    }
  }, [pathname]);

  const handleBackToCategories = () => {
    setSelectedCalculator("/financial-calculators");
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
          {/* Left Sidebar - Categories - Fixed */}
          {/* <aside className="w-44 hidden lg:block">
            <div className=" w-52 space-y-3 mt-20">
              <Navbar />
              <Breadcrumbs />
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
          </aside> */}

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
    <h2 className="text-xl font-bold text-gray-900 mt-6 mb-2">Financial Calculators</h2>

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