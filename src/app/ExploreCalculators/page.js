"use client"; // Ensures this component runs client-side

import Navbar from "@/components/Navbar"; // Correct path to Navbar
import Breadcrumbs from "@/components/Breadcrumbs"; // Correct path to Breadcrumbs
import Footer from "@/components/Footer"; // Correct path to Footer
import Link from "next/link"; // For navigation

export default function Page() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <Navbar /> {/* Include Navbar */}
            <Breadcrumbs /> {/* Include Breadcrumbs */}

            <div className="mt-24 ml-20">
            <   Link href="/other-calculators" className="text-blue-500 font-bold text-2xl hover:underline">
                    Other Calculator
                </Link><br></br>
                <Link href="/other-calculators/DateCalculator" className="text-black hover:underline">
                    Date Calculator
                </Link><br></br>
                <Link href="/other-calculators/CalculateHours" className="text-black hover:underline">
                    Hours Calculator
                </Link><br></br>
                <Link href="other-calculators/GPAcalculator" className="text-black hover:underline">
                    GPA Calculator
                </Link><br></br>
                <Link href="/other-calculators/IPSubnetcalculator" className="text-black hover:underline">
                    IPSubnet Calculator
                </Link><br></br>
                <Link href="/other-calculators/IPSubnetcalculator" className="text-black hover:underline">
                    IPSubnet Calculator
                </Link><br></br>
                <Link href="/other-calculators/Brasizecalculator" className="text-black hover:underline">
                    Bra size Calculator
                </Link><br></br>
            </div>

            <Footer /> {/* Include Footer */}
        </div>
    );
}