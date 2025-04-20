"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt, FaLeaf, FaArrowRight, FaWhatsapp } from "react-icons/fa";

const HeroUpdated = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Error playing video:", error);
      });
    }
  }, []);

  // Animation variants
  const containerVariant = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 70,
        damping: 12
      } 
    },
  };

  const buttonHoverVariant = {
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      transition: { 
        type: "spring", 
        stiffness: 400,
        damping: 10
      }
    }
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/919320672872?text=Hello! I'm interested in booking a Kashmir tour package. Can you provide more details?", "_blank");
  };

  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-50 to-white opacity-95 z-0"></div>
      
      {/* Background decorative elements - adjusted for better small screen appearance */}
      <motion.div 
        className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-amber-100 rounded-full filter blur-3xl opacity-30 -mt-10 -mr-10 md:-mt-20 md:-mr-20"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
          opacity: [0.2, 0.4, 0.2] 
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <motion.div 
        className="absolute bottom-0 left-0 w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-amber-200 rounded-full filter blur-2xl opacity-20 -mb-5 -ml-5 md:-mb-10 md:-ml-10"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, -10, 0],
          opacity: [0.2, 0.3, 0.2] 
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-16 md:py-20 lg:py-24 relative z-10 pb-16 md:pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Hero text content - improved for mobile */}
          <motion.div 
            className="text-left space-y-4 sm:space-y-6 md:space-y-8 order-2 lg:order-1"
            variants={containerVariant}
            initial="hidden"
            animate="show"
          >
            <motion.div
              className="inline-block bg-amber-100 text-amber-600 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-2"
              variants={itemVariant}
            >
              <span className="flex items-center">
                <FaLeaf className="mr-1.5 sm:mr-2" />
                Sustainable Travel Experiences
              </span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariant}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              Explore Nature's Hidden Treasures
            </motion.h1>
            
            <motion.p 
              variants={itemVariant}
              className="text-base sm:text-lg md:text-xl text-gray-700 max-w-xl leading-relaxed"
            >
              Discover breathtaking destinations, authentic experiences, and sustainable travel options that connect you with the world's natural wonders.
            </motion.p>
            
            <motion.div 
              variants={itemVariant}
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-4"
            >
              <motion.button 
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium text-base sm:text-lg shadow-md transition-all duration-300 flex items-center justify-center"
                variants={buttonHoverVariant}
                whileHover="hover"
                animate={{
                  boxShadow: ["0px 0px 0px rgba(72, 187, 120, 0.3)", "0px 0px 15px rgba(72, 187, 120, 0.6)", "0px 0px 0px rgba(72, 187, 120, 0.3)"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              >
                <FaWhatsapp className="mr-2 sm:mr-3 text-xl sm:text-2xl" />
                Message on WhatsApp
              </motion.button>
              
              <motion.button 
                className="bg-white hover:bg-amber-50 text-amber-600 border border-amber-500 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium text-base sm:text-lg shadow-sm transition-all duration-300 flex items-center justify-center"
                variants={buttonHoverVariant}
                whileHover="hover"
              >
                Learn More
                <FaArrowRight className="ml-2 sm:ml-3 inline-block" />
              </motion.button>
            </motion.div>
            
            <motion.div 
              variants={itemVariant}
              className="flex items-center gap-3 sm:gap-4 pt-2 flex-wrap"
            >
              <div className="flex items-center">
                <div className="text-amber-500 mr-2 text-base sm:text-lg">
                  <FaMapMarkerAlt />
                </div>
                <span className="text-gray-700 font-medium text-sm sm:text-base">20+ Countries</span>
              </div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full hidden sm:block"></div>
              <div className="flex items-center">
                <div className="text-amber-500 mr-2 text-base sm:text-lg">
                  <FaCalendarAlt />
                </div>
                <span className="text-gray-700 font-medium text-sm sm:text-base">100+ Tour Packages</span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Video section - responsive improvements */}
          <motion.div 
            className="relative order-1 lg:order-2 -mx-4 sm:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.7, 
              delay: 0.5
            }}
          >
            <div className="relative overflow-hidden rounded-none sm:rounded-2xl shadow-xl">
              <div className="relative aspect-w-16 aspect-h-12 sm:aspect-h-9">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  src="/videos/kashmir-nature.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                
                {/* Simple, elegant gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
                  </div>
                  
              {/* Clean, minimal location label */}
              <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6">
                <div className="flex items-center">
                  <div className="w-1 h-8 sm:h-10 bg-amber-500 mr-3 sm:mr-4"></div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">Kashmir, India</h3>
                    <p className="text-white/80 text-xs sm:text-sm">Discover paradise on earth</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Subtle highlight glow */}
            <div className="absolute -z-10 -inset-1 blur-lg bg-amber-400/20 rounded-3xl hidden sm:block"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroUpdated; 