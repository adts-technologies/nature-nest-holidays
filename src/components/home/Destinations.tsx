"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Sample destination data
const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    description: "Tropical paradise with pristine beaches and rich culture",
    image: "/images/destinations/bali.jpg",
    price: "$899",
    rating: 4.8,
    reviews: 324,
    category: "beaches"
  },
  {
    id: 2,
    name: "Swiss Alps",
    description: "Majestic mountain peaks and world-class skiing resorts",
    image: "/images/destinations/swiss-alps.jpg",
    price: "$1,299",
    rating: 4.9,
    reviews: 267,
    category: "mountains"
  },
  {
    id: 3,
    name: "Kyoto, Japan",
    description: "Ancient temples and gardens steeped in tradition",
    image: "/images/destinations/kyoto.jpg",
    price: "$1,099",
    rating: 4.7,
    reviews: 189,
    category: "culture"
  },
  {
    id: 4,
    name: "Santorini, Greece",
    description: "Stunning white-washed buildings with blue domes",
    image: "/images/destinations/santorini.jpg",
    price: "$1,199",
    rating: 4.9,
    reviews: 411,
    category: "beaches"
  },
  {
    id: 5,
    name: "Amazon Rainforest",
    description: "Explore the world's largest tropical rainforest",
    image: "/images/destinations/amazon.jpg",
    price: "$1,499",
    rating: 4.6,
    reviews: 156,
    category: "adventure"
  },
  {
    id: 6,
    name: "Serengeti, Tanzania",
    description: "Witness the great migration on an unforgettable safari",
    image: "/images/destinations/serengeti.jpg",
    price: "$2,299",
    rating: 4.8,
    reviews: 203,
    category: "adventure"
  }
];

// Categories for filter
const categories = [
  { id: "all", name: "All Destinations" },
  { id: "beaches", name: "Beaches" },
  { id: "mountains", name: "Mountains" },
  { id: "culture", name: "Culture" },
  { id: "adventure", name: "Adventure" }
];

const DestinationCard = ({ destination }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80"></div>
        <div className="absolute right-4 top-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-amber-600 font-medium">
          {destination.price}
        </div>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-2 flex items-center">
          <div className="flex items-center text-amber-500 mr-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
            <span className="font-medium">{destination.rating}</span>
          </div>
          <span className="text-gray-500 text-sm">({destination.reviews} reviews)</span>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-amber-600 transition-colors">
          {destination.name}
        </h3>
        
        <p className="text-gray-600 mb-4 flex-grow">{destination.description}</p>
        
        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="inline-block py-1 px-2 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
            {categories.find(cat => cat.id === destination.category)?.name || 'Popular'}
          </span>
          
          <button className="text-amber-600 font-medium group-hover:text-amber-700 transition-colors flex items-center">
            Explore
            <svg
              className="w-4 h-4 ml-1 group-hover:ml-2 transition-all"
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
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Destinations = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  
  const filteredDestinations = activeCategory === "all" 
    ? destinations 
    : destinations.filter(dest => dest.category === activeCategory);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-600 text-sm font-medium mb-4"
          >
            Popular Destinations
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
          >
            Discover Our Top <span className="text-amber-500">Travel Destinations</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 leading-relaxed"
          >
            From pristine beaches to majestic mountains, we offer curated experiences in the world's most breathtaking locations.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-amber-500 text-white"
                  : "bg-white text-gray-600 hover:bg-amber-100"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map(destination => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <button className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg flex items-center">
            View All Destinations
            <svg
              className="w-4 h-4 ml-2"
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
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Destinations; 