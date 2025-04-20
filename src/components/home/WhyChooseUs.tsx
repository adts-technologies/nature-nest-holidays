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
    icon: <FaHotel className="h-8 w-8 text-amber-500" />,
    color: 'bg-amber-50'
  },
  {
    id: 2,
    title: 'Money Safe Guarantee',
    description: 'Your payments are secure with our transparent booking and cancellation policies',
    icon: <FaShieldAlt className="h-8 w-8 text-green-500" />,
    color: 'bg-green-50'
  },
  {
    id: 3,
    title: 'Local Expert Guides',
    description: 'Our team consists of experienced local guides who know every corner of Kashmir',
    icon: <FaUserCheck className="h-8 w-8 text-blue-500" />,
    color: 'bg-blue-50'
  },
  {
    id: 4,
    title: '24/7 Customer Support',
    description: "We're always available to assist you throughout your journey in Kashmir",
    icon: <FaPhoneAlt className="h-8 w-8 text-purple-500" />,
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
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side - Text Content */}
          <div className="lg:w-1/2 lg:pr-16 mb-12 lg:mb-0">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2
                  }
                }
              }}
            >
              <motion.div
                variants={fadeIn}
                className="inline-flex items-center rounded-full bg-gradient-to-r from-amber-100 to-amber-200 px-4 py-2 mb-4"
              >
                <FaCalendarCheck className="text-amber-600 mr-2" />
                <span className="text-amber-800 font-medium text-sm">Trusted Since 2015</span>
              </motion.div>
              
              <motion.h2 
                variants={fadeIn}
                className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight"
              >
                Why Choose <br/><span className="text-amber-500 relative">
                  Nature Nest Holidays
                  <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0 3C50 0.5 150 0.5 200 3C150 5.5 50 5.5 0 3Z" fill="#F59E0B" />
                  </svg>
                </span>
              </motion.h2>
              
              <motion.p 
                variants={fadeIn}
                className="text-gray-600 mb-8 text-lg"
              >
                We pride ourselves on creating authentic and memorable Kashmir experiences with attention to every detail of your journey.
              </motion.p>
              
              <div className="space-y-6">
                {features.map((feature) => (
                  <motion.div 
                    key={feature.id}
                    variants={fadeIn}
                    className="flex items-start p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <div className={`${feature.color} p-4 rounded-xl mr-5 shadow-sm`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                variants={fadeIn}
                className="mt-10"
              >
                <Link 
                  href="/contact" 
                  className="inline-flex items-center px-6 py-3 bg-amber-500 text-white font-medium rounded-lg shadow-md hover:bg-amber-600 transition-colors duration-300"
                >
                  Plan Your Trip
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Right Side - Image */}
          <div className="lg:w-1/2 relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              className="relative z-10"
            >
              <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <Image 
                  src="/images/tours/kashmir-family-vacation.jpg"
                  alt="Nature Nest Holidays Experience"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                
                {/* Experience Card */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-lg w-64 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-100/50 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-4">
                      <FaMountain className="text-amber-500 mr-2 text-2xl" />
                      <h4 className="text-xl font-semibold text-gray-800">Our Impact</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-amber-500">500+</div>
                        <div className="text-gray-600 text-sm">Happy Clients</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-amber-500">50+</div>
                        <div className="text-gray-600 text-sm">Tour Packages</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-amber-500">8+</div>
                        <div className="text-gray-600 text-sm">Years Experience</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-amber-500">4.9</div>
                        <div className="text-gray-600 text-sm flex items-center justify-center">
                          Rating <FaStar className="text-amber-400 ml-1 h-3 w-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Testimonial Quote */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg">
                  <div className="flex items-start">
                    <FaQuoteLeft className="h-10 w-10 text-amber-500 mr-4 mt-1 flex-shrink-0 opacity-80" />
                    <div>
                      <p className="text-gray-800 italic mb-3 text-lg font-medium">"My family and I had the most amazing experience with Nature Nest Holidays. The team was professional, knowledgeable, and truly made our Kashmir trip unforgettable."</p>
                      <div className="font-semibold text-gray-900">Rahul Sharma, Delhi</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-amber-100 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-100 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute top-1/2 transform -translate-y-1/2 -left-12 w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center z-20">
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