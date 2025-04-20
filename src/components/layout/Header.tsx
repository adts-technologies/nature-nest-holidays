"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt, FaLeaf } from "react-icons/fa";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "Packages", href: "/packages" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hideTopBar, setHideTopBar] = useState(false);

  // Handle scroll event with improved behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if we should hide the top bar (after scrolling down 100px)
      if (currentScrollY > 100) {
        setHideTopBar(true);
      } else {
        setHideTopBar(false);
      }
      
      // Determine if the navbar should have the scrolled style
      if (currentScrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 m-0 p-0 block">
      {/* Top Bar - with transition for hiding */}
      <div 
        className={`bg-gradient-to-r from-amber-500 to-amber-600 text-white transition-all duration-300 transform ${
          hideTopBar ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        } hidden md:block overflow-hidden`}
        style={{ height: hideTopBar ? "0px" : "auto" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2.5">
            <div className="flex items-center space-x-6 text-sm">
              <div className="text-white/80 flex items-center hover:text-white transition-colors">
                <FaMapMarkerAlt className="mr-2" />
                <span>India Kashmir Baramulaa Pattan 193121</span>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="tel:+919320672872" className="flex items-center hover:text-amber-100 transition-colors">
                <FaPhone className="mr-2 text-amber-200" />
                <span>+91 9320672872</span>
              </a>
              <a href="tel:+917006783804" className="flex items-center hover:text-amber-100 transition-colors">
                <FaPhone className="mr-2 text-amber-200" />
                <span>+91 7006783804</span>
              </a>
              <a href="mailto:naturenestholidays63@gmail.com" className="flex items-center hover:text-amber-100 transition-colors">
                <FaEnvelope className="mr-2 text-amber-200" />
                <span>naturenestholidays63@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - with enhanced scroll transition */}
      <div 
        className={`transition-all duration-300 ${
          isScrolled 
            ? "bg-white shadow-lg py-2" 
            : hideTopBar 
              ? "bg-white/95 backdrop-blur-md py-3" 
              : "bg-white/90 backdrop-blur-sm py-3"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center py-2">
            {/* Logo - condensed on scroll */}
            <Link href="/" className="flex items-center group">
              <motion.div
                className={`relative mr-2 ${isScrolled ? "scale-90" : ""} transition-all duration-300`}
                whileHover={{ scale: isScrolled ? 0.95 : 1.05 }}
              >
                <div className="flex items-center p-1 sm:p-2 relative">
                  <div className={`relative drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300 ${
                    isScrolled ? "h-[40px] w-[80px] sm:h-[50px] sm:w-[100px]" : "h-[45px] w-[90px] sm:h-[65px] sm:w-[130px]"
                  }`}>
                    <Image 
                      src="/logo.png" 
                      alt="Nature Nest Holidays"
                      fill
                      className="object-contain"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-amber-500 opacity-10 rounded-full blur-xl -z-10"></div>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                className={`flex flex-col ml-0 sm:ml-1 transition-all duration-300 ${
                  isScrolled ? "scale-90 -ml-1" : ""
                }`}
              >
                <span className={`font-bold text-gray-900 leading-tight tracking-tight ${
                  isScrolled ? "text-lg sm:text-xl md:text-2xl" : "text-xl sm:text-2xl md:text-3xl"
                }`}>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">Nature Nest</span>
                </span>
                <span className={`font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-500 ${
                  isScrolled ? "text-xs sm:text-sm md:text-base" : "text-sm sm:text-base md:text-lg"
                }`}>
                  Holidays
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  whileHover={{ y: -2 }}
                >
                  <Link
                    href={item.href}
                    className={`relative font-medium text-gray-800 hover:text-amber-500 transition-all duration-300 py-2 px-1 text-[15px] tracking-wide after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/contact"
                  className={`bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center rounded-lg ${
                    isScrolled ? "px-6 py-2" : "px-7 py-2.5"
                  }`}
                >
                  Book Now
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </Link>
              </motion.div>
            </nav>

            {/* Mobile Menu Button - Improved */}
            <div className="lg:hidden flex items-center">
              <a href="tel:+919320672872" className="mr-4 p-2 rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors">
                <FaPhone className="h-4 w-4" />
              </a>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-amber-600 focus:outline-none bg-amber-50 hover:bg-amber-100 rounded-lg p-2.5 transition-colors shadow-sm"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <FaTimes className="h-5 w-5" />
                ) : (
                  <FaBars className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Enhanced Design */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="container mx-auto px-4 py-5">
              <div className="grid grid-cols-1 gap-3">
                {/* Contact information for mobile */}
                <div className="bg-amber-50 rounded-xl p-4 mb-3">
                  <h3 className="font-medium text-amber-800 mb-3 text-sm uppercase tracking-wider">Contact Us</h3>
                  <div className="space-y-2.5 text-sm">
                    <a href="tel:+919320672872" className="flex items-center text-gray-700 hover:text-amber-600">
                      <FaPhone className="mr-3 text-amber-500" />
                      <span>+91 9320672872</span>
                    </a>
                    <a href="tel:+917006783804" className="flex items-center text-gray-700 hover:text-amber-600">
                      <FaPhone className="mr-3 text-amber-500" />
                      <span>+91 7006783804</span>
                    </a>
                    <a href="mailto:naturenestholidays63@gmail.com" className="flex items-center text-gray-700 hover:text-amber-600">
                      <FaEnvelope className="mr-3 text-amber-500" />
                      <span>naturenestholidays63@gmail.com</span>
                    </a>
                    <div className="flex items-center text-gray-700">
                      <FaMapMarkerAlt className="mr-3 text-amber-500 flex-shrink-0" />
                      <span>India Kashmir Baramulaa Pattan 193121</span>
                    </div>
                  </div>
                </div>
                
                <nav className="flex flex-col space-y-1">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        className="block font-medium text-gray-800 hover:text-amber-500 transition-all py-3 px-4 rounded-lg hover:bg-amber-50 flex items-center justify-between"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span className="tracking-wide text-base">{item.name}</span>
                        <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.2 }}
                  className="pt-2"
                >
                  <Link
                    href="/contact"
                    className="inline-block w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-3.5 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="mr-2">Book Now</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header; 