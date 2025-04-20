"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Listen for scroll events
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Packages", path: "/packages" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed w-full top-0 left-0 z-50 m-0 p-0 block">
      {/* Top Contact Bar */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div 
            initial={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 w-full overflow-hidden"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center">
                <div className="hidden md:flex items-center space-x-6 text-sm">
                  <div className="flex items-center hover:text-amber-100 transition-colors">
                    <FaMapMarkerAlt className="mr-2 text-amber-300" />
                    <span>India Kashmir Baramulaa Pattan 193121</span>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <a href="tel:+919320672872" className="flex items-center hover:text-amber-100 transition-colors">
                    <FaPhone className="mr-2 text-amber-300" />
                    <span>+91 9320672872</span>
                  </a>
                  <a href="mailto:naturenestholidays63@gmail.com" className="flex items-center hover:text-amber-100 transition-colors">
                    <FaEnvelope className="mr-2 text-amber-300" />
                    <span>naturenestholidays63@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navigation */}
      <div 
        className={`transition-all duration-300 w-full ${
          isScrolled 
            ? "bg-white py-1 shadow-md" 
            : "bg-white/95 backdrop-blur-sm py-3"
        }`}
      >
        <div 
          className={`container mx-auto px-4 sm:px-6 lg:px-8 relative transition-all duration-300 ${
            isScrolled ? "py-2" : "pt-4 pb-6"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-10 flex items-center group">
              <motion.div 
                className="mr-3 relative"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center p-2 relative">
                  <div 
                    className={`relative drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300 ${
                      isScrolled ? "h-[45px] w-[90px]" : "h-[65px] w-[130px]"
                    }`}
                  >
                    <Image 
                      src="/logo.png" 
                      alt="Nature Nest Holidays" 
                      fill
                      className="object-contain"
                      priority
                    />
                    <div className="absolute inset-0 bg-amber-400 opacity-10 rounded-full blur-xl -z-10"></div>
                  </div>
                </div>
              </motion.div>
              <motion.div className="flex flex-col ml-1">
                <span 
                  className={`font-bold text-gray-900 leading-tight tracking-tight transition-all duration-300 ${
                    isScrolled ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
                  }`}
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">Nature Nest</span>
                </span>
                <span 
                  className={`font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-500 transition-all duration-300 ${
                    isScrolled ? "text-sm sm:text-base" : "text-base sm:text-lg"
                  }`}
                >
                  Holidays
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {menuItems.map((item, index) => (
                <Link 
                  href={item.path} 
                  key={index}
                  className={`relative font-medium text-gray-700 hover:text-amber-600 transition-colors px-1 ${
                    isScrolled ? "text-sm py-1" : "py-2"
                  }`}
                >
                  {item.name}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-amber-500 w-0"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </nav>

            {/* Book Now Button */}
            <div className="hidden md:block">
              <Link 
                href="/contact" 
                className={`bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-md flex items-center ${
                  isScrolled ? "text-sm px-5 py-2" : "px-6 py-2.5"
                }`}
              >
                Book Now
                <svg className={`ml-2 transition-all duration-300 ${isScrolled ? "w-4 h-4" : "w-5 h-5"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-lg focus:outline-none text-amber-600 hover:text-amber-700 transition-colors"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <svg 
                className={`transition-all duration-300 ${isScrolled ? "h-5 w-5" : "h-6 w-6"}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M6 18L18 6M6 6l12 12" 
                  />
                ) : (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M4 6h16M4 12h16M4 18h16" 
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item, index) => (
                <Link 
                  href={item.path} 
                  key={index}
                  className="text-gray-700 hover:text-amber-600 font-medium py-3 px-2 border-b border-gray-100 flex items-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-amber-500 mr-2">•</span>
                  {item.name}
                </Link>
              ))}
              <Link 
                href="/contact"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-4 py-3 rounded-lg font-medium transition-colors text-center mt-2 flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Now
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar; 