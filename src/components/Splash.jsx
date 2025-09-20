import { useState } from 'react';

export default function ModernSplash({ onNext }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full mx-auto">
        {/* Modern coffee icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-amber-100 p-5 rounded-full">
            <svg className="w-16 h-16 text-amber-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.172 5.172a6 6 0 018.656 0 6 6 0 010 8.656 6 6 0 01-8.656 0 6 6 0 010-8.656z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M10 6a4 4 0 100 8 4 4 0 000-8zM6 10a4 4 0 118 0 4 4 0 01-8 0z" clipRule="evenodd" />
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </div>
        </div>
        
        {/* App title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Brew Perfect</h1>
        
        {/* Tagline */}
        <p className="text-gray-600 text-center mb-8">Craft your perfect coffee experience</p>
        
        {/* Features list */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center">
            <div className="bg-amber-100 p-2 rounded-full mr-3">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-gray-700">Personalized recommendations</span>
          </div>
          
          <div className="flex items-center">
            <div className="bg-amber-100 p-2 rounded-full mr-3">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-gray-700">Track your favorites</span>
          </div>
          
          <div className="flex items-center">
            <div className="bg-amber-100 p-2 rounded-full mr-3">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-gray-700">Discover new blends</span>
          </div>
        </div>
        
        {/* Get Started button */}
        <button
          onClick={onNext}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl shadow-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50"
        >
          Get Started
          <svg 
            className={`w-5 h-5 inline-block ml-2 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
        
        {/* Footer note */}
        <p className="text-xs text-center text-gray-500 mt-6">Start your journey to the perfect cup</p>
      </div>
    </div>
  );
}