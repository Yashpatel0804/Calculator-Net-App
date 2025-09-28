'use client';

import { Calculator, Check, Users, Code, Award, Target, Clock, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function AboutUs() {
  // Team members data
  const teamMembers = [
    {
      name: 'Alex Morgan',
      role: 'Founder & Lead Developer',
      bio: 'Mathematics enthusiast with over 10 years of software development experience.',
      avatar: '👨‍💻',
    },
    {
      name: 'Sarah Chen',
      role: 'UI/UX Designer',
      bio: 'Passionate about creating intuitive user experiences for complex tools.',
      avatar: '👩‍🎨',
    },
    {
      name: 'Marcus Johnson',
      role: 'Mathematics Expert',
      bio: 'PhD in Applied Mathematics with a focus on computational algorithms.',
      avatar: '👨‍🔬',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-[calc(100px+4rem)] sm:pb-40">
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 px-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">About Us</h1>
              <p className="text-lg sm:text-xl opacity-90 max-w-3xl">
                We're a team of mathematics enthusiasts and developers dedicated to creating
                accurate and easy-to-use calculators for everyone.
              </p>
            </div>
            <div className="hidden md:flex mt-10 md:mt-0 justify-center">
              <div className="w-48 h-48 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-white/10  rounded-full "></div>
                <Calculator className="w-24 h-24 text-white" />
              </div>
            </div>
          </div>
        </div>
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-[40px] sm:h-[60px]">
            <path fill="#F9FAFB" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </div>
          
          <div className="md:flex md:items-center md:gap-12">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">How It All Started</h3>
                <p className="text-gray-600 mb-4">
                  The journey began in 2008 when our founder, a mathematics teacher, realized that students needed better tools to visualize and solve complex problems. What started as a simple calculator for basic operations has grown into a comprehensive suite of calculation tools.
                </p>
                <p className="text-gray-600">
                  Over the years, we've expanded our offerings to cover a wide range of mathematical, financial, and scientific calculations while maintaining our commitment to accuracy and ease of use.
                </p>
              </div>
            </div>
            
            <div className="md:w-1/2">
              <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-gray-600 mb-4">
                  We believe that accurate calculations should be accessible to everyone. Our mission is to provide free, reliable, and easy-to-use calculators that help people solve everyday problems.
                </p>
                <p className="text-gray-600">
                  Whether you're a student trying to understand math concepts, a professional making important financial decisions, or someone planning a home renovation project, our calculators are designed to make your life easier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Our Values</h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Accuracy</h3>
              <p className="text-sm text-gray-600">
                We prioritize precision in all our calculators, ensuring you get reliable results every time.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Accessibility</h3>
              <p className="text-sm text-gray-600">
                Our tools are designed to be user-friendly and accessible to people of all technical backgrounds.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Innovation</h3>
              <p className="text-sm text-gray-600">
                We continuously improve our calculators and develop new tools to meet evolving needs.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartHandshake className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Community</h3>
              <p className="text-sm text-gray-600">
                We value user feedback and actively incorporate suggestions to better serve our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-blue-400 to-blue-500 h-24 flex items-center justify-center">
                  <span className="text-6xl">{member.avatar}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-blue-500 font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Ready to Start Calculating?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Explore our comprehensive collection of calculators designed to make your calculations quick and accurate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/Categories" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300">
              Explore Calculators
            </Link>
            <Link href="/contact" className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-8 rounded-lg transition duration-300">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 