import React from "react";

const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-4 py-16 px-6 bg-gradient-to-br from-blue-50 via-white to-orange-50 rounded-2xl my-8">
      <div className="bg-orange-100 p-3 rounded-full mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-orange-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
      </div>
      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
        Subscribe & Get <span className="text-orange-600">20% Off</span>
      </h1>
      <p className="md:text-base text-gray-500 pb-4 max-w-md">
        Stay updated with the latest deals, new arrivals, and exclusive offers delivered to your inbox.
      </p>
      <div className="flex items-center justify-between max-w-lg w-full md:h-14 h-12 rounded-full overflow-hidden shadow-lg border border-gray-200">
        <input
          className="h-full outline-none w-full px-6 text-gray-700 bg-white placeholder-gray-400"
          type="email"
          placeholder="Enter your email address"
        />
        <button className="md:px-8 px-6 h-full text-white bg-orange-600 hover:bg-orange-700 transition-colors font-semibold text-sm whitespace-nowrap">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default NewsLetter;
