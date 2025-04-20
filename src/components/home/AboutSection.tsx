"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCheck, FaChevronRight, FaQuoteLeft } from "react-icons/fa";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

const fadeInDelay = (delay) => ({
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      delay
    }
  }
});

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const AboutSection = () => {
  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div 
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full border-8 border-amber-50 z-0"
        animate={{
          y: [0, 15, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full border-8 border-amber-50 z-0"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Floating dots */}
      <div className="absolute top-1/4 right-1/4 w-40 h-40 dot-pattern opacity-20 rounded-full"></div>
      <div className="absolute bottom-1/3 left-1/4 w-32 h-32 dot-pattern opacity-20 rounded-full"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.div variants={fadeIn} className="inline-block">
            <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-sm font-medium text-amber-600 shadow-sm mb-4">
              About Us
            </span>
          </motion.div>
          
          <motion.h2 
            variants={fadeInDelay(0.1)}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6"
          >
            We Provide the Best <span className="gradient-text">Travel Experience</span>
          </motion.h2>
          
          <motion.p 
            variants={fadeInDelay(0.2)}
            className="text-lg text-gray-600 mx-auto"
          >
            Nature Nest Holidays is a premier travel agency committed to providing 
            exceptional travel experiences that showcase natural beauty and 
            cultural richness across stunning destinations.
          </motion.p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-[420px] md:h-[520px] rounded-2xl overflow-hidden shadow-xl img-hover-zoom">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/20 to-transparent z-10"></div>
              <Image
                src="https://images.unsplash.com/photo-1594802698737-0dc6d035c775?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Beautiful view of Kashmir"
                fill
                className="object-cover"
              />
              
              {/* Quote overlay */}
              <div className="absolute bottom-10 left-10 right-10 z-20 text-white">
                <FaQuoteLeft className="text-amber-400 text-3xl mb-4 opacity-80" />
                <p className="italic text-xl mb-4 font-light">
                  "The journey of a thousand miles begins with a single step."
                </p>
                <p className="font-medium text-amber-200">- Lao Tzu</p>
              </div>
            </div>
            
            {/* Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute -bottom-12 -right-12 md:-bottom-8 md:-right-8 bg-white rounded-2xl shadow-xl p-8 max-w-xs backdrop-blur-sm border border-gray-100"
            >
              <div className="grid grid-cols-2 gap-6 text-center">
                <div className="p-3">
                  <div className="font-bold text-3xl text-amber-500 mb-1">10+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="p-3">
                  <div className="font-bold text-3xl text-amber-500 mb-1">5K+</div>
                  <div className="text-sm text-gray-600">Happy Travelers</div>
                </div>
                <div className="p-3">
                  <div className="font-bold text-3xl text-amber-500 mb-1">50+</div>
                  <div className="text-sm text-gray-600">Destinations</div>
                </div>
                <div className="p-3">
                  <div className="font-bold text-3xl text-amber-500 mb-1">100%</div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              With our deep local knowledge and passion for travel, we curate journeys 
              that create lasting memories. Our expert team focuses on providing authentic experiences
              that connect travelers with the heart and soul of each destination.
            </p>
            
            <div className="mb-10">
              <div className="fancy-divider mb-10"></div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {[
                  "Personalized Itineraries",
                  "Expert Local Guides",
                  "Quality Accommodations",
                  "24/7 Customer Support",
                  "Sustainable Tourism",
                  "Authentic Experiences"
                ].map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-center"
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                  >
                    <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0 shadow-md">
                      <FaCheck className="text-white text-xs" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            <div className="bg-amber-50 p-8 rounded-xl mb-10 border-l-4 border-amber-500">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To create unforgettable travel experiences that respect local cultures, 
                preserve natural environments, and provide authentic connections between 
                travelers and destinations.
              </p>
            </div>
            
            <Link
              href="/about"
              className="inline-flex items-center px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:translate-y-[-2px] btn-icon-right"
            >
              Learn More About Us
              <FaChevronRight className="ml-2 text-sm" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection; 