"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaStar, FaQuoteRight } from "react-icons/fa";

interface TestimonialCardProps {
  testimonial: {
    id: number;
    name: string;
    avatar: string;
    rating: number;
    comment: string;
    location: string;
    date: string;
  };
  index?: number;
}

const TestimonialCard = ({ testimonial, index = 0 }: TestimonialCardProps) => {
  const { name, avatar, rating, comment, location, date } = testimonial;

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 sm:p-8 relative overflow-hidden transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Quote icon */}
      <div className="absolute top-5 right-5 text-amber-100">
        <FaQuoteRight className="w-8 h-8" />
      </div>

      {/* Testimonial Content */}
      <div className="relative z-10">
        {/* Stars */}
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar 
              key={i} 
              className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-200'}`} 
            />
          ))}
        </div>
        
        {/* Comment */}
        <blockquote className="text-gray-600 mb-6 line-clamp-4">
          "{comment}"
        </blockquote>
        
        {/* User Info */}
        <div className="flex items-center pt-4 border-t border-gray-100">
          <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
            <Image
              src={avatar}
              alt={name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{name}</h4>
            <div className="flex items-center text-sm text-gray-500">
              <span>{location}</span>
              <span className="mx-2">•</span>
              <span>{date}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard; 