"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight, FaMountain, FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800">
      {/* Wave Separator */}
      <div className="text-white">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="fill-white">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Company Info */}
          <div className="mb-6">
            <div className="mb-6 flex items-center justify-center md:justify-start">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 mr-3">
                <Image 
                  src="/logo.png" 
                  alt="Nature Nest Holidays"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Nature Nest</h3>
                <p className="text-amber-500 font-medium text-base sm:text-lg">Holidays</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base text-center md:text-left">
              Discover Kashmir's breathtaking natural landscapes with our curated travel experiences that connect you with nature's wonders in the paradise on Earth.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-md text-white">
                <FaFacebookF className="text-xs sm:text-sm" />
              </a>
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-md text-white">
                <FaTwitter className="text-xs sm:text-sm" />
              </a>
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-md text-white">
                <FaInstagram className="text-xs sm:text-sm" />
              </a>
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-md text-white">
                <FaLinkedinIn className="text-xs sm:text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 relative inline-block text-gray-800 text-center md:text-left mx-auto md:mx-0">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 sm:w-16 h-1 bg-amber-500"></span>
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-center md:text-left">
              {[
                {name: "Home", path: "/"},
                {name: "About Us", path: "/about"},
                {name: "Destinations", path: "/destinations"},
                {name: "Packages", path: "/packages"},
                {name: "Contact", path: "/contact"}
              ].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="flex justify-center md:justify-start"
                >
                  <Link href={item.path} className="text-gray-600 hover:text-amber-600 transition-colors duration-300 flex items-center font-medium text-sm sm:text-base">
                    <FaArrowRight className="mr-2 text-amber-500 text-xs" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 relative inline-block text-gray-800 text-center md:text-left mx-auto md:mx-0">
              Popular Destinations
              <span className="absolute -bottom-2 left-0 w-12 sm:w-16 h-1 bg-amber-500"></span>
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-center md:text-left">
              {[
                "Gulmarg, Kashmir",
                "Dal Lake, Srinagar",
                "Pahalgam Valley",
                "Sonmarg",
                "Ladakh"
              ].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="flex justify-center md:justify-start"
                >
                  <Link href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 flex items-center font-medium text-sm sm:text-base">
                    <FaArrowRight className="mr-2 text-amber-500 text-xs" />
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 relative inline-block text-gray-800 text-center md:text-left mx-auto md:mx-0">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 sm:w-16 h-1 bg-amber-500"></span>
            </h3>
            <div className="space-y-4 flex flex-col items-center md:items-start">
              <div className="flex items-start group">
                <div className="text-amber-500 mr-3 mt-1 bg-amber-50 p-2 rounded-full group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <FaMapMarkerAlt />
                </div>
                <p className="text-gray-600 font-medium text-sm sm:text-base">India Kashmir Baramulaa Pattan 193121</p>
              </div>
              <div className="flex items-center group">
                <div className="text-amber-500 mr-3 bg-amber-50 p-2 rounded-full group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <FaPhoneAlt />
                </div>
                <div className="flex flex-col">
                  <a href="tel:+919320672872" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 font-medium text-sm sm:text-base">+91 9320672872</a>
                  <a href="tel:+917006783804" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 font-medium text-sm sm:text-base">+91 7006783804</a>
                </div>
              </div>
              <div className="flex items-center group">
                <div className="text-amber-500 mr-3 bg-amber-50 p-2 rounded-full group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <FaEnvelope />
                </div>
                <a href="mailto:naturenestholidays63@gmail.com" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 font-medium text-sm sm:text-base break-all">naturenestholidays63@gmail.com</a>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="mt-8 bg-amber-50 p-4 rounded-lg shadow-sm border border-amber-100">
              <h4 className="font-medium mb-3 text-amber-600 flex items-center justify-center md:justify-start text-sm sm:text-base">
                <FaLeaf className="mr-2" /> Subscribe to Newsletter
              </h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-white text-gray-700 px-3 sm:px-4 py-2 sm:py-3 rounded-l-md focus:outline-none focus:ring-2 focus:ring-amber-500 w-full border border-amber-200 border-r-0 text-sm"
                />
                <button className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 px-3 sm:px-4 rounded-r-md text-white font-medium flex items-center justify-center">
                  <FaArrowRight />
                </button>
              </div>
              <p className="text-gray-500 text-xs mt-2">Get exclusive offers and updates on new destinations</p>
            </div>
          </div>
        </div>
        
        {/* Decorative Element */}
        <div className="relative mt-10 sm:mt-12 mb-6 sm:mb-8">
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent"></div>
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4">
            <FaMountain className="text-amber-500 h-5 w-5 sm:h-6 sm:w-6" />
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t pt-6 pb-4 mt-4">
          <div className="flex flex-col items-center justify-center text-center mb-6">
            <div className="flex flex-col items-center">
              <div className="mb-2 bg-white rounded-full p-1 shadow-md">
                <Image 
                  src="/adts-circle-logo.png" 
                  alt="ADTS Logo" 
                  width={40} 
                  height={40}
                  className="rounded-full"
                  sizes="40px"
                />
              </div>
              <div className="flex items-center flex-wrap justify-center mt-2">
                <span className="text-xs sm:text-sm text-gray-600 mr-1">Designed and developed by</span>
                <a 
                  href="https://algodream.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-semibold text-amber-500 hover:text-amber-600 transition-all duration-300 relative group text-xs sm:text-sm"
                >
                  <span className="relative">
                    ADTS
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs sm:text-sm">
            <p className="font-medium">© {new Date().getFullYear()} Nature Nest Holidays. All rights reserved. · Website by ADTS Technologies</p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-4 sm:space-x-6">
                <li><Link href="#" className="hover:text-amber-600 transition-colors duration-300 font-medium">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-amber-600 transition-colors duration-300 font-medium">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-amber-600 transition-colors duration-300 font-medium">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 