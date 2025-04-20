"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaStar, FaMapMarkerAlt, FaSearch, FaFilter } from "react-icons/fa";
import DestinationCard from "@/components/cards/DestinationCard";

// Sample data - in a real app, this would come from a database or API
const destinations = [
  {
    id: 1,
    name: "Srinagar",
    image: "https://images.unsplash.com/photo-1566837497312-7be7830ae9b1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Experience the beauty of Dal Lake and Mughal Gardens.",
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: 2,
    name: "Gulmarg",
    image: "https://images.unsplash.com/photo-1624180673565-ccb32139a526?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Enjoy skiing, snowboarding, and beautiful meadows.",
    rating: 4.8,
    reviewCount: 112,
  },
  {
    id: 3,
    name: "Pahalgam",
    image: "https://images.unsplash.com/photo-1592993054125-8199973caf1c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Discover the valley of shepherds and scenic rivers.",
    rating: 4.7,
    reviewCount: 96,
  },
  {
    id: 4,
    name: "Sonmarg",
    image: "https://images.unsplash.com/photo-1664525556457-6e5a0f7e9b4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Explore the meadow of gold with stunning glaciers.",
    rating: 4.8,
    reviewCount: 87,
  },
  {
    id: 5,
    name: "Doodhpathri",
    image: "https://images.unsplash.com/photo-1593189231687-aab803bbcb0b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Visit the Valley of Milk with lush green meadows.",
    rating: 4.6,
    reviewCount: 72,
  },
  {
    id: 6,
    name: "Yusmarg",
    image: "https://images.unsplash.com/photo-1586022773643-d2716843aa49?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Experience the serenity of this meadow surrounded by mountains.",
    rating: 4.5,
    reviewCount: 65,
  },
  {
    id: 7,
    name: "Gurez Valley",
    image: "https://images.unsplash.com/photo-1574155376612-bfa4ed8aabfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Discover the hidden gem in northern Kashmir.",
    rating: 4.7,
    reviewCount: 58,
  },
  {
    id: 8,
    name: "Aru Valley",
    image: "https://images.unsplash.com/photo-1474418397713-7ede21d49118?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    description: "Explore this picturesque valley near Pahalgam.",
    rating: 4.6,
    reviewCount: 62,
  },
];

export default function Destinations() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDestinations, setFilteredDestinations] = useState(destinations);

  useEffect(() => {
    setIsLoaded(true);
    
    // Filter destinations based on search term
    const results = destinations.filter(destination =>
      destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDestinations(results);
  }, [searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Container animation for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  // Card animation for individual destination cards
  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[50vh] min-h-[400px] flex items-center overflow-hidden" 
      >
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1589474462483-72a60ba9d1bb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80"
            alt="Kashmir landscapes"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-mountain-dark/50 to-mountain-dark/70"></div>
        </div>

        <motion.div 
          className="container relative z-10 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            className="inline-block px-4 py-1 rounded-full bg-sunrise-orange/90 text-white text-sm font-medium uppercase tracking-wider mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Explore Kashmir
          </motion.span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">
            Explore Kashmir's Beautiful Destinations
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            Discover the most picturesque and memorable places that Kashmir has to offer.
          </p>
        </motion.div>
      </section>

      {/* Search and Filter Bar */}
      <section className="py-8 bg-warmGray-100 border-b border-warmGray-200 sticky top-20 z-20">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="Search destinations..."
                className="form-input pr-10 pl-10 py-3 w-full"
                value={searchTerm}
                onChange={handleSearch}
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-warmGray-900/50" />
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-warmGray-900/70 hidden md:inline-block">
                Filter by:
              </span>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-sm btn-outline flex items-center gap-1">
                  <FaFilter className="text-xs" />
                  <span>All</span>
                </button>
                <button className="btn btn-sm btn-outline">Popular</button>
                <button className="btn btn-sm btn-outline">Adventure</button>
                <button className="btn btn-sm btn-outline">Scenic</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 bg-warmGray-100">
        <div className="container">
          <motion.div 
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            {filteredDestinations.map((destination) => (
              <motion.div key={destination.id} variants={cardVariants}>
                <DestinationCard destination={destination} />
              </motion.div>
            ))}
            
            {filteredDestinations.length === 0 && (
              <div className="col-span-full text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-2xl font-semibold mb-2">No destinations found</h3>
                <p className="text-warmGray-900/70">Try adjusting your search or explore our other destinations.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-nature-gradient text-white">
        <div className="container">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-6 text-white">Ready to Explore Kashmir?</h2>
            <p className="text-lg mb-8 text-white/90">
              Contact us to book your customized tour package to these beautiful destinations and create memories that last a lifetime.
            </p>
            <Link href="/contact" className="btn bg-white text-mountain-dark hover:bg-warmGray-100 shadow-lg">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 