"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaCompass, FaHotel, FaShieldAlt, FaUmbrellaBeach, FaArrowRight } from "react-icons/fa";

// Card component
interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="modern-card bg-white p-10 hover-lift group"
    >
      <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 text-4xl shadow-sm">
        {icon}
      </div>
      
      <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-amber-500 transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 mb-8 text-lg">{description}</p>
      
      <button className="text-amber-500 font-medium flex items-center group-hover:text-amber-600 transition-colors btn-icon-right">
        Learn More
        <FaArrowRight className="ml-2 text-sm" />
      </button>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: <FaCompass />,
      title: "Guided Tours",
      description: "Explore exotic destinations with our experienced local guides who know all the hidden gems.",
    },
    {
      icon: <FaHotel />,
      title: "Premium Accommodations",
      description: "Stay in carefully selected accommodations that blend comfort, authenticity, and sustainability.",
    },
    {
      icon: <FaUmbrellaBeach />,
      title: "Custom Packages",
      description: "Create your dream vacation with personalized itineraries tailored to your preferences and budget.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe Travels",
      description: "Your safety is our priority. Travel with confidence knowing we've taken care of all the details.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-full h-48 bg-amber-50 opacity-70 -skew-y-3 -translate-y-16 z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-48 bg-amber-50 opacity-70 skew-y-3 translate-y-16 z-0"></div>
      
      {/* Animated circles */}
      <motion.div 
        className="absolute top-40 right-40 w-96 h-96 rounded-full border-4 border-dashed border-amber-200 opacity-10 z-0"
        animate={{ rotate: 360 }}
        transition={{ 
          duration: 60,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div 
        className="absolute bottom-40 left-40 w-80 h-80 rounded-full border-4 border-dashed border-amber-300 opacity-10 z-0"
        animate={{ rotate: -360 }}
        transition={{ 
          duration: 50,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Floating dots */}
      <div className="absolute top-1/3 left-1/5 w-48 h-48 dot-pattern opacity-10 rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/5 w-56 h-56 dot-pattern opacity-10 rounded-full"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block py-2 px-5 rounded-full bg-amber-100 text-amber-600 text-sm font-medium mb-6 shadow-sm">
            Our Services
          </span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            How We Make Your <span className="gradient-text">Travel Experience</span> Exceptional
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            We go beyond the ordinary to create unforgettable journeys that combine 
            adventure, comfort, and authentic experiences.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
              <div className="relative h-64 md:h-full rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/images/customer-support.jpg"
                  alt="Customer Support"
                  fill
                  className="object-cover"
                  onError={(e) => {
                    // Fallback for missing image
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
                  }}
                />
              </div>
              
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold text-gray-800 mb-5">
                  Need Assistance with Your Trip?
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  Our travel experts are available 24/7 to help you plan your perfect getaway.
                  We'll take care of all the details while you focus on creating memories.
                </p>
                
                <div className="flex flex-wrap gap-5">
                  <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg hover:translate-y-[-2px] duration-300">
                    Contact Us Now
                  </button>
                  <button className="px-8 py-4 border border-gray-300 hover:border-amber-300 text-gray-700 font-medium rounded-lg transition-colors hover:translate-y-[-2px] duration-300">
                    View FAQ
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -bottom-10 right-1/4 w-40 h-40 bg-amber-100 rounded-full opacity-30 blur-2xl"></div>
          <div className="absolute -top-10 left-1/4 w-56 h-56 bg-amber-200 rounded-full opacity-20 blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 