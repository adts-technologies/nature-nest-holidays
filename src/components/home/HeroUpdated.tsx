"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt, FaUserFriends, FaSearch, FaLeaf, FaArrowRight } from "react-icons/fa";

const HeroUpdated = () => {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [travelers, setTravelers] = useState("2");

  // Animation variants
  const containerVariant = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 70,
        damping: 12
      } 
    },
  };

  const buttonHoverVariant = {
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      transition: { 
        type: "spring", 
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-50 to-white opacity-95 z-0"></div>
      
      {/* Background decorative elements */}
      <motion.div 
        className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full filter blur-3xl opacity-30 -mt-20 -mr-20"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
          opacity: [0.2, 0.4, 0.2] 
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <motion.div 
        className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200 rounded-full filter blur-2xl opacity-20 -mb-10 -ml-10"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, -10, 0],
          opacity: [0.2, 0.3, 0.2] 
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2
        }}
      />

      <motion.div
        className="absolute top-1/3 left-1/4 w-12 h-12 bg-amber-300 rounded-full filter blur-md opacity-20"
        animate={{ 
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2] 
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-amber-400 rounded-full filter blur-md opacity-10"
        animate={{ 
          y: [0, 30, 0],
          opacity: [0.1, 0.3, 0.1] 
        }}
        transition={{ 
          duration: 12,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 4
        }}
      />

      <div className="container mx-auto px-4 py-20 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Hero text content */}
          <motion.div 
            className="text-left space-y-8"
            variants={containerVariant}
            initial="hidden"
            animate="show"
          >
            <motion.div
              className="inline-block bg-amber-100 text-amber-600 px-4 py-2 rounded-full text-sm font-medium mb-2"
              variants={itemVariant}
            >
              <span className="flex items-center">
                <FaLeaf className="mr-2" />
                Sustainable Travel Experiences
              </span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariant}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              Explore Nature's Hidden Treasures
            </motion.h1>
            
            <motion.p 
              variants={itemVariant}
              className="text-lg md:text-xl text-gray-700 max-w-xl leading-relaxed"
            >
              Discover breathtaking destinations, authentic experiences, and sustainable travel options that connect you with the world's natural wonders.
            </motion.p>
            
            <motion.div 
              variants={itemVariant}
              className="flex flex-wrap gap-5 pt-4"
            >
              <motion.button 
                className="bg-amber-500 text-white px-8 py-4 rounded-lg font-medium text-lg shadow-md transition-all duration-300 flex items-center"
                variants={buttonHoverVariant}
                whileHover="hover"
              >
                Browse Packages
                <FaArrowRight className="ml-2" />
              </motion.button>
              
              <motion.button 
                className="bg-white text-amber-600 border border-amber-500 px-8 py-4 rounded-lg font-medium text-lg shadow-sm transition-all duration-300"
                variants={buttonHoverVariant}
                whileHover="hover"
              >
                Learn More
              </motion.button>
            </motion.div>
            
            <motion.div 
              variants={itemVariant}
              className="flex items-center gap-4 pt-2"
            >
              <div className="flex items-center">
                <div className="text-amber-500 mr-2 text-lg">
                  <FaMapMarkerAlt />
                </div>
                <span className="text-gray-700 font-medium">20+ Countries</span>
              </div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
              <div className="flex items-center">
                <div className="text-amber-500 mr-2 text-lg">
                  <FaCalendarAlt />
                </div>
                <span className="text-gray-700 font-medium">100+ Tour Packages</span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Search form */}
          <motion.div 
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.7, 
              delay: 0.8,
              type: "spring",
              stiffness: 50,
              damping: 14
            }}
            whileHover={{ 
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              transition: { duration: 0.3 }
            }}
          >
            <div className="p-8 md:p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-10">Find Your Adventure</h3>

              <div className="space-y-6">
                <div>
                  <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                    Destination
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaMapMarkerAlt className="text-amber-500" />
                    </div>
                    <input
                      type="text"
                      id="destination"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Where do you want to go?"
                      className="w-full pl-11 pr-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors duration-300"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="check-in" className="block text-sm font-medium text-gray-700 mb-2">
                      Check In
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaCalendarAlt className="text-amber-500" />
                      </div>
                      <input
                        type="date"
                        id="check-in"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors duration-300"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="check-out" className="block text-sm font-medium text-gray-700 mb-2">
                      Check Out
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaCalendarAlt className="text-amber-500" />
                      </div>
                      <input
                        type="date"
                        id="check-out"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors duration-300"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="travelers" className="block text-sm font-medium text-gray-700 mb-2">
                    Travelers
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaUserFriends className="text-amber-500" />
                    </div>
                    <select
                      id="travelers"
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors duration-300 bg-white"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5+ People</option>
                    </select>
                  </div>
                </div>
                
                <motion.button 
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-lg font-medium text-lg mt-4 flex items-center justify-center space-x-3 shadow-md transition-all duration-300"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaSearch />
                  <span>Find Perfect Getaway</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroUpdated; 