import React from 'react';

// This component displays product details including applications, a guide, and key benefits.
export default function Uses(){
  return (
    <section className="max-w-7xl my-16 mx-auto bg-gray-300 rounded-2xl shadow-xl border border-gray-200">
      <div className="flex flex-col md:flex-row p-7 md:space-x-8 space-y-8 md:space-y-0">
        {/* Left Column */}
        <div className="flex-1 space-y-12">
          {/* Ideal Applications Section */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">Ideal Applications</h2>
            <ul className="space-y-4 text-lg text-gray-600">
              <li className="flex items-center space-x-3">
                {/* SVG Checkmark icon for better styling */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Indoor/outdoor walls & floors (ceramic, porcelain, stone)</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Heavy & large-format tiles</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Wet areas: bathrooms, kitchens, pools</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Substrates: RCC, plaster, plywood, metal, existing tiles</span>
              </li>
            </ul>
          </div>

          {/* Application Guide Section */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">Application Guide</h2>
            <ul className="space-y-4 text-lg text-gray-600">
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Clean substrate and remove contaminants.</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Mix to a lump-free paste.</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Apply with a notched trowel (3-6 mm).</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Firmly press tiles; use correct spacing.</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Adjust within 15 minutes.</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Seal grout joints after 24 hours.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column - Key Benefits Card */}
        <div className="flex-1 p-8 bg-gray-600 text-white rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold mb-6">Key Benefits</h2>
          <ul className="space-y-6 text-lg">
            <li className="flex items-start space-x-4">
              <span className="text-2xl font-bold leading-none">&bull;</span>
              <div className="flex-1">
                <h3 className="font-semibold text-xl">Superior Adhesion &amp; Crack Resistance:</h3>
                <p className="mt-1 font-light">Polymer-enhanced to resist shrinkage and cracking in heavy-duty environments.</p>
              </div>
            </li>
            <li className="flex items-start space-x-4">
              <span className="text-2xl font-bold leading-none">&bull;</span>
              <div className="flex-1">
                <h3 className="font-semibold text-xl">Waterproof &amp; Weatherproof:</h3>
                <p className="mt-1 font-light">Withstands rain, moisture, and monsoons&mdash;perfect for bathrooms, balconies, and terraces.</p>
              </div>
            </li>
            <li className="flex items-start space-x-4">
              <span className="text-2xl font-bold leading-none">&bull;</span>
              <div className="flex-1">
                <h3 className="font-semibold text-xl">Flexible &amp; Vibration-Resistant:</h3>
                <p className="mt-1 font-light">Absorbs thermal movements and vibrations, safeguarding large-format slabs.</p>
              </div>
            </li>
            <li className="flex items-start space-x-4">
              <span className="text-2xl font-bold leading-none">&bull;</span>
              <div className="flex-1">
                <h3 className="font-semibold text-xl">Non-Sag &amp; Longer Open Time:</h3>
                <p className="mt-1 font-light">Suitable for vertical applications and meticulous placements.</p>
              </div>
            </li>
            <li className="flex items-start space-x-4">
              <span className="text-2xl font-bold leading-none">&bull;</span>
              <div className="flex-1">
                <h3 className="font-semibold text-xl">Simple Application:</h3>
                <p className="mt-1 font-light">Just add water&mdash;no soaking or elaborate prep needed.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};