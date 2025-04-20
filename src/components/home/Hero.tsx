"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaLeaf, FaMountain, FaTree, FaGlobeAmericas, FaRegCompass, FaRupeeSign, FaClock, FaRoute, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Image from "next/image";

const Hero = () => {
  const [isFormFocused, setIsFormFocused] = useState(false);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  return (
    <div className="relative min-h-[100vh] flex flex-col">
      {/* Background Image Parallax Effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative h-full w-full">
          <Image
            src="/images/hero-bg.jpg"
            alt="Kashmir landscape"
            fill
            className="object-cover scale-[1.02] translate-y-[-1%]"
            priority
            style={{ transform: "scale(1.05)" }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-amber-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-[15%] right-[10%] text-white opacity-30"
          initial={{ opacity: 0, y: 20, rotate: -5 }}
          animate={{ opacity: 0.3, y: 0, rotate: 0 }}
          transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
        >
          <FaMountain className="w-20 h-20" />
        </motion.div>
        
        <motion.div 
          className="absolute bottom-[25%] left-[8%] text-amber-200 opacity-20 hidden lg:block"
          initial={{ opacity: 0, y: 20, rotate: 10 }}
          animate={{ opacity: 0.2, y: 0, rotate: 0 }}
          transition={{ delay: 1.1, duration: 1, ease: "easeOut" }}
        >
          <FaTree className="w-16 h-16" />
        </motion.div>
        
        <motion.div 
          className="absolute top-[30%] left-[15%] text-amber-100 opacity-10 hidden lg:block"
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 0.1, scale: 1, rotate: 0 }}
          transition={{ delay: 1.3, duration: 1.5, ease: "easeOut" }}
        >
          <FaGlobeAmericas className="w-32 h-32" />
        </motion.div>

        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Hero Text Section */}
          <motion.div 
            className="lg:col-span-6 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div 
              className="inline-flex items-center rounded-full bg-gradient-to-r from-amber-100/90 to-amber-100/80 px-5 py-2.5 mb-7 shadow-lg backdrop-blur-sm"
              variants={fadeInUp}
            >
              <FaLeaf className="text-amber-600 mr-2.5" />
              <span className="text-amber-800 font-medium tracking-wide text-sm">Authentic Kashmir Experiences</span>
            </motion.div>

            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-md leading-tight"
              variants={fadeInUp}
            >
              <span className="block mb-2">Discover</span>
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 text-transparent bg-clip-text relative inline-block">
                Paradise on Earth
                <svg 
                  className="absolute -bottom-4 left-0 w-full h-3 text-amber-500/30" 
                  viewBox="0 0 100 15" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M0,15 Q25,0 50,15 Q75,0 100,15" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p 
              className="text-lg text-white/90 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed drop-shadow-sm font-light"
              variants={fadeInUp}
            >
              Experience the breathtaking beauty of Kashmir with our expert-guided tours to Gulmarg, Pahalgam, Sonmarg, and the mesmerizing Dal Lake.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start"
              variants={fadeInUp}
            >
              <motion.a 
                href="/packages" 
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group relative overflow-hidden"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center">
                  Explore Kashmir Tours
                  <svg 
                    className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </motion.a>
              <motion.a 
                href="/about" 
                className="backdrop-blur-md bg-white/10 hover:bg-white/15 text-white border border-white/20 px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center relative overflow-hidden"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center">
                  <FaRegCompass className="mr-2" />
                  About Us
                </span>
              </motion.a>
            </motion.div>

            {/* Featured Package Card */}
            <motion.div 
              className="mt-10 bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/20 shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-amber-500/90 to-amber-600/90 py-3 px-5">
                <h3 className="text-white font-bold text-lg">Featured Tour Package</h3>
              </div>
              <div className="p-5 text-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <FaClock className="text-amber-400 mr-2" />
                      <span className="font-medium">Duration:</span>
                      <span className="ml-2">5 Nights / 6 Days</span>
                    </div>
                    <div className="flex items-center">
                      <FaRoute className="text-amber-400 mr-2" />
                      <span className="font-medium">Route:</span>
                      <span className="ml-2">Srinagar to Srinagar</span>
                    </div>
                    <div className="flex items-center">
                      <FaRupeeSign className="text-amber-400 mr-2" />
                      <span className="font-medium">Price:</span>
                      <span className="ml-2">₹16,000 per person</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-white/90 mb-3">Book now and get a complimentary Shikara ride on Dal Lake!</p>
                    <div className="flex items-center">
                      <FaPhoneAlt className="text-amber-400 mr-2" />
                      <a href="tel:+919320672872" className="text-white/90 hover:text-white transition-colors">+91 9320672872</a>
                    </div>
                    <div className="flex items-center">
                      <FaPhoneAlt className="text-amber-400 mr-2" />
                      <a href="tel:+917006783804" className="text-white/90 hover:text-white transition-colors">+91 7006783804</a>
                    </div>
                    <div className="flex items-center">
                      <FaEnvelope className="text-amber-400 mr-2" />
                      <a href="mailto:naturenestholidays63@gmail.com" className="text-white/90 hover:text-white transition-colors text-sm">naturenestholidays63@gmail.com</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="flex items-center justify-center lg:justify-start space-x-8 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <div className="flex items-center text-white/90">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mr-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/50 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-white">6+</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider">Top Destinations</div>
                </div>
              </div>
              <div className="flex items-center text-white/90">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mr-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/50 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-white">25+</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider">Tour Packages</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Search Form Section */}
          <div className="lg:col-span-5 lg:col-start-8 flex justify-center lg:justify-end items-center">
            <motion.div 
              className={`bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md relative transition-all duration-300 ${isFormFocused ? 'shadow-amber-500/20' : ''}`}
              initial={{ opacity: 0, x: 30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <div className="absolute -top-3 -right-3 bg-amber-500 text-white text-xs py-1 px-3 rounded-full shadow-md">
                20% Off Honeymoon Packages
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Plan Your Kashmir Trip</h2>
              
              <form onFocus={() => setIsFormFocused(true)} onBlur={() => setIsFormFocused(false)}>
                <div className="mb-5">
                  <label className="block text-gray-700 text-sm font-medium mb-2">Where in Kashmir?</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaMapMarkerAlt className="text-amber-500" />
                    </div>
                    <select className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-white/95 appearance-none">
                      <option>Any Destination</option>
                      <option>Gulmarg</option>
                      <option>Pahalgam</option>
                      <option>Sonmarg</option>
                      <option>Doodhpathri</option>
                      <option>Dal Lake</option>
                      <option>Srinagar</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Arrival Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaCalendarAlt className="text-amber-500" />
                      </div>
                      <input
                        type="text"
                        placeholder="dd-mm-yyyy"
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-white/95"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Departure</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaCalendarAlt className="text-amber-500" />
                      </div>
                      <input
                        type="text"
                        placeholder="dd-mm-yyyy"
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-white/95"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-7">
                  <label className="block text-gray-700 text-sm font-medium mb-2">Tour Package</label>
                  <select className="w-full pl-4 pr-8 py-3.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-white/95 appearance-none">
                    <option>Standard Package (3 Days)</option>
                    <option selected>5 Nights / 6 Days Tour (₹16,000)</option>
                    <option>Premium Package (5 Days)</option>
                    <option>Luxury Package (7 Days)</option>
                    <option>Honeymoon Special</option>
                    <option>Family Adventure</option>
                    <option>Custom Tour</option>
                  </select>
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-4 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative flex items-center">
                    <FaSearch className="mr-2" />
                    Find Kashmir Tours
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-20 -mb-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-full">
          <path fill="#fffbeb" fillOpacity="1" d="M0,224L60,213.3C120,203,240,181,360,192C480,203,600,245,720,229.3C840,213,960,139,1080,128C1200,117,1320,171,1380,197.3L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
        </svg>
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-amber-500/30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -Math.random() * 100 - 50],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;