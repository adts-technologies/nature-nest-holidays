"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaShieldAlt, FaAward, FaMedal, FaLeaf } from 'react-icons/fa';

const partners = [
  { id: 1, name: 'Travel Partner 1', logo: '/images/placeholder.svg' },
  { id: 2, name: 'Travel Partner 2', logo: '/images/placeholder.svg' },
  { id: 3, name: 'Travel Partner 3', logo: '/images/placeholder.svg' },
  { id: 4, name: 'Travel Partner 4', logo: '/images/placeholder.svg' },
  { id: 5, name: 'Travel Partner 5', logo: '/images/placeholder.svg' },
  { id: 6, name: 'Travel Partner 6', logo: '/images/placeholder.svg' },
];

const TrustBadges = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Thousands of Travelers</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We partner with the industry leaders to provide you with safe, enjoyable, and unforgettable travel experiences</p>
        </motion.div>

        {/* Trust indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="bg-blue-100 p-4 rounded-full mb-4">
              <FaShieldAlt className="text-blue-600 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Payments</h3>
            <p className="text-gray-600">Your payments are secure with our 100% secure payment gateway partners</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="bg-amber-100 p-4 rounded-full mb-4">
              <FaAward className="text-amber-600 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Award-Winning Service</h3>
            <p className="text-gray-600">Recognized for exceptional travel experiences and customer satisfaction</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <FaLeaf className="text-green-600 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Eco-Friendly Tourism</h3>
            <p className="text-gray-600">Committed to sustainable practices that preserve natural beauty</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="bg-purple-100 p-4 rounded-full mb-4">
              <FaMedal className="text-purple-600 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Local Guides</h3>
            <p className="text-gray-600">Knowledgeable local guides to enhance your travel experience</p>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-8 mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Certifications</h3>
            <p className="text-gray-600">We maintain the highest standards of service and safety</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center justify-center">
              <div className="relative h-16 w-32">
                <Image
                  src="/images/placeholder.svg"
                  alt="Tourism Certification"
                  fill
                  className="object-contain"
                  unoptimized={true}
                />
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Tourism Certified</p>
                <p className="text-sm text-gray-500">Since 2019</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center justify-center">
              <div className="relative h-16 w-32">
                <Image
                  src="/images/placeholder.svg"
                  alt="Safety Certified"
                  fill
                  className="object-contain"
                  unoptimized={true}
                />
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Safety Certified</p>
                <p className="text-sm text-gray-500">5-Star Rating</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center justify-center">
              <div className="relative h-16 w-32">
                <Image
                  src="/images/placeholder.svg"
                  alt="Eco Tourism"
                  fill
                  className="object-contain"
                  unoptimized={true}
                />
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Eco Tourism</p>
                <p className="text-sm text-gray-500">Gold Member</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Partners logos */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Partners</h3>
          <p className="text-gray-600 mb-8">Trusted by the best in the travel industry</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <div className="relative h-16 w-full">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    unoptimized={true}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges; 