import React from 'react';

// This component displays the company's commitment to environmental responsibility, transparency, and technology.
export default function Commitment(){
  return (
    <section className="bg-gray-600 text-white min-h-4xl py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Content - Title and Subtitle */}
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Our Commitment Explained</h1>
          <p className="text-base md:text-lg mt-4 max-w-6xl mx-auto opacity-80">
            Excellent product quality, complete openness, and a focus on environmental responsibility have been our foundational principles from the start. We've earned a vast and loyal customer base worldwide for a reason.
          </p>
        </div>

        {/* Cards Section */}
        <div className="container mx-auto mt-16 px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Environmental Responsibility */}
            <div className="bg-gray-200 text-gray-700 p-8 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <div className="icon-circle bg-gray-600 rounded-full flex items-center justify-center mb-6">
                {/* Environmental Icon */}
                <svg className="icon text-white h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2a10 10 0 100 20 10 10 0 000-20zM9 13l2 2 4-4m-2 8a9 9 0 110-18 9 9 0 010 18z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">Environmental Responsibility</h3>
              <p className="text-sm text-gray-600">
                As an eco-conscious producer, we use sustainable manufacturing practices that help to reduce our carbon footprint.
              </p>
            </div>

            {/* Card 2: Transparency */}
            <div className="bg-gray-200 text-gray-700 p-8 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <div className="icon-circle bg-gray-600 rounded-full flex items-center justify-center mb-6">
                {/* Transparency Icon */}
                <svg className="icon text-white h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">Transparency</h3>
              <p className="text-sm text-gray-600">
                We maintain complete openness in our operations, from production planning to logistics, which is a key part of our identity.
              </p>
            </div>

            {/* Card 3: Advanced Technology */}
            <div className="bg-gray-200 text-gray-700 p-8 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <div className="icon-circle bg-gray-600 rounded-full flex items-center justify-center mb-6">
                {/* Advanced Technology Icon */}
                <svg className="icon text-white h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-3-3v6m-4-10v-.5a.5.5 0 011 0V5a.5.5 0 01-1 0zm0 0h-.5a.5.5 0 010-1H9a.5.5 0 010 1zm0 0v.5a.5.5 0 01-1 0V9a.5.5 0 011 0zm0 0h-.5a.5.5 0 010-1H11a.5.5 0 010 1z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">Advanced Technology</h3>
              <p className="text-sm text-gray-600">
                By using the latest technology and smart machinery, we are able to manufacture high-quality products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
