"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaHotel, FaShieldAlt, FaUserCheck, FaPhoneAlt, FaCalendarCheck, FaQuoteLeft, FaMountain, FaStar } from 'react-icons/fa';
import Link from 'next/link';

const features = [
  {
    id: 1,
    title: '100% Quality Hotels',
    description: 'We partner with the finest hotels and houseboats in Kashmir for your comfort and luxury',
    icon: <FaHotel className="h-6 w-6 md:h-8 md:w-8 text-amber-500" />,
    color: 'bg-amber-50'
  },
  {
    id: 2,
    title: 'Money Safe Guarantee',
    description: 'Your payments are secure with our transparent booking and cancellation policies',
    icon: <FaShieldAlt className="h-6 w-6 md:h-8 md:w-8 text-green-500" />,
    color: 'bg-green-50'
  },
  {
    id: 3,
    title: 'Local Expert Guides',
    description: 'Our team consists of experienced local guides who know every corner of Kashmir',
    icon: <FaUserCheck className="h-6 w-6 md:h-8 md:w-8 text-blue-500" />,
    color: 'bg-blue-50'
  },
  {
    id: 4,
    title: '24/7 Customer Support',
    description: "We're always available to assist you throughout your journey in Kashmir",
    icon: <FaPhoneAlt className="h-6 w-6 md:h-8 md:w-8 text-purple-500" />,
    color: 'bg-purple-50'
  }
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side - Text Content */}
          <div className="w-full lg:w-1/2 lg:pr-8 xl:pr-16 mb-12 lg:mb-0">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15
                  }
                }
              }}
            >
              <motion.div
                variants={fadeIn}
                className="inline-flex items-center rounded-full bg-gradient-to-r from-amber-100 to-amber-200 px-3 py-1.5 md:px-4 md:py-2 mb-4"
              >
                <FaCalendarCheck className="text-amber-600 mr-1.5 h-3.5 w-3.5 md:h-4 md:w-4 md:mr-2" />
                <span className="text-amber-800 font-medium text-xs md:text-sm">Trusted Since 2015</span>
              </motion.div>
              
              <motion.h2 
                variants={fadeIn}
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900 leading-tight"
              >
                Why Choose <span className="text-amber-500 relative inline-block">
                  Nature Nest
                  <svg className="absolute -bottom-1.5 md:-bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0 3C50 0.5 150 0.5 200 3C150 5.5 50 5.5 0 3Z" fill="#F59E0B" />
                  </svg>
                </span>
                <span className="text-amber-500 block md:inline-block mt-1 md:mt-0 md:ml-2">Holidays</span>
              </motion.h2>
              
              <motion.p 
                variants={fadeIn}
                className="text-gray-600 mb-6 md:mb-8 text-base md:text-lg"
              >
                We pride ourselves on creating authentic and memorable Kashmir experiences with attention to every detail of your journey.
              </motion.p>
              
              <div className="space-y-4 md:space-y-6">
                {features.map((feature) => (
                  <motion.div 
                    key={feature.id}
                    variants={fadeIn}
                    className="flex items-start p-3 md:p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <div className={`${feature.color} p-2.5 md:p-4 rounded-xl mr-3 md:mr-5 shadow-sm`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm md:text-base">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                variants={fadeIn}
                className="mt-8 md:mt-10"
              >
                <Link 
                  href="/contact" 
                  className="inline-flex items-center px-5 py-2.5 md:px-6 md:py-3 bg-amber-500 text-white font-medium rounded-lg shadow-md hover:bg-amber-600 transition-colors duration-300 text-sm md:text-base"
                >
                  Plan Your Trip
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Right Side - Image - Hidden on small screens, visible on medium and up */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={scaleIn}
              className="relative z-10"
            >
              {/* Image Container - Hidden on small screens */}
              <div className="hidden md:block relative h-[400px] lg:h-[500px] xl:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <Image 
                  src="/images/tours/kashmir-family-vacation.jpg"
                  alt="Nature Nest Holidays Experience"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                
                {/* Experience Card */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/95 backdrop-blur-sm rounded-xl p-3 md:p-5 shadow-lg w-auto md:w-64 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-100/50 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-3 md:mb-4">
                      <FaMountain className="text-amber-500 mr-1.5 md:mr-2 text-lg md:text-2xl" />
                      <h4 className="text-base md:text-xl font-semibold text-gray-800">Our Impact</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div className="text-center">
                        <div className="text-xl md:text-3xl font-bold text-amber-500">500+</div>
                        <div className="text-gray-600 text-xs md:text-sm">Happy Clients</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl md:text-3xl font-bold text-amber-500">50+</div>
                        <div className="text-gray-600 text-xs md:text-sm">Tour Packages</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl md:text-3xl font-bold text-amber-500">8+</div>
                        <div className="text-gray-600 text-xs md:text-sm">Years Experience</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl md:text-3xl font-bold text-amber-500">4.9</div>
                        <div className="text-gray-600 text-xs md:text-sm flex items-center justify-center">
                          Rating <FaStar className="text-amber-400 ml-1 h-2.5 w-2.5 md:h-3 md:w-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Testimonial Quote */}
                <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-white/95 backdrop-blur-sm p-3 md:p-6 rounded-xl shadow-lg">
                  <div className="flex items-start">
                    <FaQuoteLeft className="h-6 w-6 md:h-10 md:w-10 text-amber-500 mr-2 md:mr-4 mt-1 flex-shrink-0 opacity-80" />
                    <div>
                      <p className="text-gray-800 italic mb-2 md:mb-3 text-sm md:text-lg font-medium leading-snug">"My family and I had the most amazing experience with Nature Nest Holidays. The team was professional, knowledgeable, and truly made our Kashmir trip unforgettable."</p>
                      <div className="font-semibold text-gray-900 text-sm md:text-base">Rahul Sharma, Delhi</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Mobile-only version - Simplified design */}
              <div className="md:hidden relative w-full rounded-xl overflow-hidden shadow-lg border-4 border-white">
                <div className="relative aspect-[4/3] w-full">
                  <Image 
                    src="/images/tours/kashmir-family-vacation.jpg"
                    alt="Nature Nest Holidays Experience"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                </div>
                
                {/* Mobile Testimonial */}
                <div className="bg-white/95 backdrop-blur-sm p-4 relative">
                  <div className="flex items-start">
                    <FaQuoteLeft className="h-5 w-5 text-amber-500 mr-2 mt-1 flex-shrink-0 opacity-80" />
                    <div>
                      <p className="text-gray-800 italic mb-2 text-sm font-medium leading-snug">"The team was professional and truly made our Kashmir trip unforgettable."</p>
                      <div className="font-semibold text-gray-900 text-xs">Rahul Sharma, Delhi</div>
                    </div>
                  </div>
                  
                  {/* Mobile Stats */}
                  <div className="flex justify-between mt-4 pt-3 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-lg font-bold text-amber-500">500+</div>
                      <div className="text-gray-600 text-xs">Happy Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-amber-500">8+</div>
                      <div className="text-gray-600 text-xs">Years Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-amber-500">4.9</div>
                      <div className="text-gray-600 text-xs flex items-center justify-center">
                        Rating <FaStar className="text-amber-400 ml-0.5 h-2.5 w-2.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Elements - Hidden on mobile */}
            <div className="hidden lg:block absolute -top-20 -right-20 w-80 h-80 bg-amber-100 rounded-full opacity-50 blur-3xl"></div>
            <div className="hidden lg:block absolute -bottom-20 -left-20 w-80 h-80 bg-blue-100 rounded-full opacity-50 blur-3xl"></div>
            <div className="hidden lg:flex absolute top-1/2 transform -translate-y-1/2 -left-12 w-24 h-24 bg-white rounded-full shadow-xl items-center justify-center z-20">
              <Image 
                src="/images/mountain-silhouette.svg"
                alt="Mountain Icon"
                width={40}
                height={40}
                className="text-amber-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs; 