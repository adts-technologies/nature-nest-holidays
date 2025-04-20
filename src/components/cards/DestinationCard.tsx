"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import Link from "next/link";

interface DestinationCardProps {
  destination: {
    id: number;
    name: string;
    image: string;
    description: string;
    rating: number;
    location: string;
    reviewCount?: number;
  };
  index?: number;
}

const DestinationCard = ({ destination, index = 0 }: DestinationCardProps) => {
  const { id, name, image, description, rating, location, reviewCount = 24 } = destination;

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
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Location Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white text-gray-700">
            <FaMapMarkerAlt className="mr-1 text-amber-500" />
            {location}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-500 text-white">
            <FaStar className="mr-1 text-white" />
            {rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-4 h-10">{description}</p>
        
        <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {reviewCount} reviews
          </div>
          <Link 
            href={`/destinations/${id}`}
            className="inline-flex items-center text-sm font-medium text-amber-500 hover:text-amber-600 transition-colors"
          >
            Explore
            <svg 
              className="ml-1 w-4 h-4" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M14 5l7 7m0 0l-7 7m7-7H3" 
              />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard; 