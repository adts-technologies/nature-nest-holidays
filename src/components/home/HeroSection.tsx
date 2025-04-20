import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUsers, FaMapMarkerAlt } from 'react-icons/fa';

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState('hotels');
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [guests, setGuests] = useState('');

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Nature landscape"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />
      </div>

      {/* Animated Decorative Elements */}
      <motion.div 
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-amber-400/20 blur-3xl z-0"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.2, 0.3]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <motion.div 
        className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl z-0"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white font-medium mb-6">
              Discover the world's beauty
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              Explore Nature's Hidden 
              <span className="relative inline-block mt-2">
                <span className="relative z-10">Treasures</span>
                <motion.span 
                  className="absolute -bottom-2 left-0 h-4 bg-amber-400/70 w-full -z-0"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1 }}
                />
              </span>
            </h1>
            <p className="mt-6 text-xl text-gray-200 max-w-lg">
              Experience unforgettable adventures in the most breathtaking natural destinations across the globe.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors"
              >
                Explore Destinations
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium rounded-lg border border-white/20 transition-colors"
              >
                Watch Video
              </motion.button>
            </div>
          </motion.div>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-white/10 backdrop-blur-lg p-2 rounded-2xl shadow-xl border border-white/20"
          >
            {/* Tabs */}
            <div className="flex space-x-2 mb-6 p-2">
              {['hotels', 'flights', 'cars', 'experiences'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'bg-white text-gray-800 shadow-md'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Search Form */}
            <div className="p-4">
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <label className="block text-white text-sm mb-2">Where</label>
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="text-amber-400 mr-3" />
                    <input
                      type="text"
                      placeholder="Search destinations"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="bg-transparent w-full text-white placeholder-gray-300 focus:outline-none"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                    <label className="block text-white text-sm mb-2">When</label>
                    <div className="flex items-center">
                      <FaCalendarAlt className="text-amber-400 mr-3" />
                      <input
                        type="text"
                        placeholder="Select dates"
                        value={dates}
                        onChange={(e) => setDates(e.target.value)}
                        className="bg-transparent w-full text-white placeholder-gray-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                    <label className="block text-white text-sm mb-2">Guests</label>
                    <div className="flex items-center">
                      <FaUsers className="text-amber-400 mr-3" />
                      <input
                        type="text"
                        placeholder="Add guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="bg-transparent w-full text-white placeholder-gray-300 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full mt-6 py-4 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg flex items-center justify-center space-x-2 transition-colors"
              >
                <FaSearch />
                <span>Search {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
              </motion.button>
            </div>

            {/* Additional Info */}
            <div className="px-6 py-4 bg-white/5 rounded-b-xl">
              <p className="text-white text-sm text-center">
                <span className="text-amber-400 font-medium">✨ Special offer:</span> Get 15% off your first booking with code <span className="font-bold">NATURE15</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Shape Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          className="h-20 w-full text-white" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.73,118.92,162.37,96.16,321.39,56.44Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection; 