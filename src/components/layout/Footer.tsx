"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Wave Separator */}
      <div className="text-white">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="fill-gray-900">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="mb-6">
            <div className="mb-6 relative h-16 w-40 transition-transform duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg opacity-0 hover:opacity-50 transform scale-105 transition-all duration-300 -z-10"></div>
              <div className="absolute inset-0 shadow-lg shadow-amber-500/10 rounded-lg hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300"></div>
              <Image 
                src="/logo-white.png" 
                alt="Nature Nest Holidays"
                fill
                className="object-contain"
              />
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white">Nature Nest</h3>
              <p className="text-amber-400 font-medium">Holidays</p>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Discover the world's most breathtaking natural destinations with our curated travel experiences that connect you with nature's wonders.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-10 w-10 rounded-full flex items-center justify-center">
                <FaFacebookF />
              </a>
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-10 w-10 rounded-full flex items-center justify-center">
                <FaTwitter />
              </a>
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-10 w-10 rounded-full flex items-center justify-center">
                <FaInstagram />
              </a>
              <a href="#" className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 h-10 w-10 rounded-full flex items-center justify-center">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-amber-500"></span>
            </h3>
            <ul className="space-y-3">
              {["Home", "About Us", "Destinations", "Packages", "Contact"].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href="#" className="text-gray-300 hover:text-amber-400 transition-colors duration-300 flex items-center">
                    <FaArrowRight className="mr-2 text-amber-500 text-xs" />
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              Popular Destinations
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-amber-500"></span>
            </h3>
            <ul className="space-y-3">
              {["Bali, Indonesia", "Santorini, Greece", "Swiss Alps", "Machu Picchu, Peru", "Kyoto, Japan"].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href="#" className="text-gray-300 hover:text-amber-400 transition-colors duration-300 flex items-center">
                    <FaArrowRight className="mr-2 text-amber-500 text-xs" />
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-amber-500"></span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="text-amber-500 mr-3 mt-1">
                  <FaMapMarkerAlt />
                </div>
                <p className="text-gray-300">123 Adventure Lane, Traveler's District, Nature City, 54321</p>
              </div>
              <div className="flex items-center">
                <div className="text-amber-500 mr-3">
                  <FaPhoneAlt />
                </div>
                <p className="text-gray-300">+1 (234) 567-890</p>
              </div>
              <div className="flex items-center">
                <div className="text-amber-500 mr-3">
                  <FaEnvelope />
                </div>
                <p className="text-gray-300">info@naturenestholidays.com</p>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-medium mb-3">Subscribe to Newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-amber-500 w-full"
                />
                <button className="bg-amber-500 hover:bg-amber-600 transition-colors duration-300 px-4 rounded-r-md">
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>
        
        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Nature Nest Holidays. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6">
              <li><Link href="#" className="hover:text-amber-400 transition-colors duration-300">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-amber-400 transition-colors duration-300">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-amber-400 transition-colors duration-300">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 