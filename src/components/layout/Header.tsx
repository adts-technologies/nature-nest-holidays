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
              <div className="flex items-center hover:text-amber-100 transition-colors">
                <FaMapMarkerAlt className="mr-2 text-amber-200" />
                <span>123 Nature Avenue, Green Valley, CA 94123</span>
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
                className={`relative mr-3 ${isScrolled ? "scale-90" : ""} transition-all duration-300`}
                whileHover={{ scale: isScrolled ? 0.95 : 1.05 }}
              >
                <div className="flex items-center p-2 relative">
                  <div className={`relative drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300 ${
                    isScrolled ? "h-[50px] w-[100px]" : "h-[65px] w-[130px]"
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
                className={`flex flex-col ml-1 transition-all duration-300 ${
                  isScrolled ? "scale-90 -ml-1" : ""
                }`}
              >
                <span className={`font-bold text-gray-900 leading-tight tracking-tight ${
                  isScrolled ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
                }`}>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">Nature Nest</span>
                </span>
                <span className={`font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-500 ${
                  isScrolled ? "text-sm sm:text-base" : "text-base sm:text-lg"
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

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 focus:outline-none bg-gray-100 hover:bg-gray-200 rounded-md p-2 transition-colors"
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
            <div className="container mx-auto px-4 py-6">
              <div className="flex items-center justify-center mb-4 bg-green-50 text-green-700 py-2 px-3 rounded-lg text-sm font-medium border border-green-200">
                <FaLeaf className="mr-2 text-green-500" />
                Sustainable Travel Initiative
              </div>
              <nav className="flex flex-col space-y-3">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      href={item.href}
                      className="block font-medium text-gray-800 hover:text-amber-500 transition-all py-3 px-4 border-b border-gray-100 flex items-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="bg-amber-100 text-amber-600 rounded-full w-7 h-7 flex items-center justify-center mr-4 text-xs shadow-sm">
                        {index + 1}
                      </span>
                      <span className="tracking-wide text-base">{item.name}</span>
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.3 }}
                  className="pt-4"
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
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header; 