import React from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const MainBanner = () => {
  return (
    <div className="w-full pt-20 px-4 md:px-16 lg:px-24 xl:px-32">
      <div className="text-center mb-6 mt-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
          Your personalised career path! <br />
          waiting for you
        </h1>
      </div>

      <div className="flex justify-center gap-4 mb-10">
        <Link
          to="/form"
          className="px-8 py-3 bg-primary hover:bg-primary-dull text-black text-lg rounded-full transition"
        >
          Explore now
        </Link>

        <Link
          to="/form"
          className="px-8 py-3 border border-primary text-primary hover:bg-primary text-lg rounded-full transition"
        >
          Exploration
        </Link>
      </div>

      <img src={assets.download} alt="Career Banner" className="w-full mb-12 rounded-lg shadow-md" />

      <section className="mt-12 px-4 md:px-16 lg:px-24 xl:px-32">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">How It Works</h2>
        <p className="text-lg text-gray-600 mb-4 text-center">Three simple steps to accelerate your career growth:</p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white shadow rounded">
            <h3 className="text-lg font-semibold mb-2">1. Professional Onboarding</h3>
            <p className="text-sm text-gray-700">Share your industry and expertise for personalized guidance.</p>
          </div>
          <div className="p-6 bg-white shadow rounded">
            <h3 className="text-lg font-semibold mb-2">2. Craft Your Documents</h3>
            <p className="text-sm text-gray-700">Create ATS-optimized resumes and compelling cover letters.</p>
          </div>
          <div className="p-6 bg-white shadow rounded">
            <h3 className="text-lg font-semibold mb-2">3. Prepare for Interviews</h3>
            <p className="text-sm text-gray-700">Practice with AI-powered mock interviews tailored to your role.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainBanner;
