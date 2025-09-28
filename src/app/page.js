

"use client";
import Link from 'next/link';
import Image from 'next/image';
import { Calculator, Clock, BarChart2, Percent, Key, CreditCard, Activity, RefreshCw } from 'lucide-react';

export default function HomePage() {
  // Featured calculators to display on the home page
  const featuredCalculators = [
    { name: 'Basic Calculator', path: '/Basic-Calculators', icon: <Calculator className="w-10 h-10 text-blue-500 mb-2" /> },
    { name: 'Age Calculator', path: '/AgeCalculator', icon: <Clock className="w-10 h-10 text-blue-500 mb-2" /> },
    { name: 'GPA Calculator', path: '/GPAcalculator', icon: <BarChart2 className="w-10 h-10 text-blue-500 mb-2" /> },
    { name: 'Percentage Calculator', path: '/Percentage', icon: <Percent className="w-10 h-10 text-blue-500 mb-2" /> },
    { name: 'Random Password', path: '/Randompassword', icon: <Key className="w-10 h-10 text-blue-500 mb-2" /> },
    { name: 'Circle Calculator', path: '/CircleCalculator', icon: <RefreshCw className="w-10 h-10 text-blue-500 mb-2" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative pt-24 pb-10 px-4 md:pt-32 md:pb-16 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center md:text-left md:flex md:items-center md:justify-between">
            <div className="md:max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">All-In-One Calculator Solution</h1>
              <p className="text-xl opacity-90 mb-8">Your comprehensive toolkit for all types of calculations - from basic math to advanced formulas</p>
              <Link href="/Categories" className="inline-block bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
                Explore Calculators
              </Link>
            </div>
            <div className="hidden md:block md:w-1/3">
              <div className="relative w-72 h-72 mx-auto mt-8 md:mt-0">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl flex items-center justify-center">
                  <Calculator className="w-32 h-32 text-white/90" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-[60px]">
            <path fill="#F9FAFB" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Featured Calculators Section */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Popular Calculators</h2>
          <p className="text-center text-gray-600 mb-10">Quick access to our most used tools</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCalculators.map((calc, index) => (
              <Link key={index} href={calc.path} className="group">
                <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition duration-300 border border-gray-100 h-full flex flex-col items-center justify-center">
                  {calc.icon}
                  <h3 className="text-xl font-semibold text-gray-800 group-hover:text-blue-500">{calc.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Why Use Our Calculators</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-500 mb-3">
                <Activity className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Accurate Results</h3>
              <p className="text-gray-600">Get precise calculations for all your mathematical and statistical needs</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-500 mb-3">
                <RefreshCw className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Easy to Use</h3>
              <p className="text-gray-600">Simple interface designed for speed and convenience</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-500 mb-3">
                <CreditCard className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">100% Free</h3>
              <p className="text-gray-600">All calculators are completely free to use with no limitations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 px-4 text-center mb-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Calculate?</h2>
          <p className="text-lg text-gray-600 mb-8">Browse our complete collection of calculator tools</p>
          <Link href="/Categories" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300">
            View All Categories
          </Link>
        </div>
      </section>
    </div>
  );
} 
