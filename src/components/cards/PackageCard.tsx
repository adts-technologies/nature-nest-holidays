"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaStar, FaMapMarkerAlt, FaChevronRight } from "react-icons/fa";

interface PackageProps {
  package: {
    id: number;
    title: string;
    image: string;
    duration: string;
    price: number;
    rating: number;
    reviewCount: number;
    category: string;
    location: string;
  };
  index?: number;
}

const PackageCard = ({ package: pkg, index = 0 }: PackageProps) => {
  const { id, title, image, duration, price, rating, reviewCount, category, location } = pkg;
  
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <Image 
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white text-gray-700">
            {category}
          </span>
        </div>
        
        {/* Price Badge */}
        <div className="absolute bottom-4 right-4 z-10">
          <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold bg-amber-500 text-white">
            ₹{price.toLocaleString()}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center text-gray-600 text-sm">
            <FaCalendarAlt className="mr-2 text-amber-500" />
            {duration}
          </div>
          
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <FaStar 
                  key={i} 
                  className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-amber-400' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-1">({reviewCount})</span>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <FaMapMarkerAlt className="mr-2 text-amber-500" />
          {location}
        </div>
        
        <div className="border-t border-gray-100 pt-4 mt-2">
          <Link
            href={`/packages/${id}`}
            className="w-full inline-flex items-center justify-center py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors duration-300"
          >
            View Details
            <FaChevronRight className="ml-1 text-xs" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PackageCard; 