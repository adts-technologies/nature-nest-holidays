"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaChevronRight } from "react-icons/fa";

const CallToAction = () => {
  return (
    <section className="py-16 sm:py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Ready to Experience the Beauty of Kashmir?
          </motion.h2>
          
          <motion.p 
            className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Let us help you plan your perfect trip to Kashmir. Contact us today to start your journey 
            to one of the most beautiful places on earth.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link 
              href="/packages" 
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-center sm:text-left font-medium"
            >
              Browse Tour Packages
            </Link>
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-white border border-gray-200 hover:border-amber-500 text-gray-800 hover:text-amber-600 rounded-lg shadow-sm hover:shadow transition-all duration-300 flex items-center justify-center font-medium"
            >
              Contact Us
              <FaChevronRight className="ml-2 text-sm" />
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Dots Pattern */}
      <div className="absolute left-0 right-0 bottom-0 h-20 overflow-hidden z-0 opacity-50 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(#F59E0B 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>
    </section>
  );
};

export default CallToAction; 