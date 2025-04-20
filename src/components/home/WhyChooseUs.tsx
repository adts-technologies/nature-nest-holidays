"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaHotel, FaShieldAlt, FaUserCheck, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa';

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
                className="inline-flex items-center rounded-full bg-amber-100 px-4 py-2 mb-4"
              >
                <FaCalendarCheck className="text-amber-600 mr-2" />
                <span className="text-amber-800 font-medium text-sm">Trusted Since 2015</span>
              </motion.div>
              
              <motion.h2 
                variants={fadeIn}
                className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight"
              >
                Why Choose <br/><span className="text-amber-500">Nature Nest Holidays</span>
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
                    className="flex items-start"
                  >
                    <div className={`${feature.color} p-3 rounded-xl mr-4`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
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
              <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="/images/why-choose-us.jpg"
                  alt="Nature Nest Holidays Experience"
                  fill
                  className="object-cover"
                  unoptimized={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Testimonial Quote */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-6 rounded-xl">
                  <div className="flex items-start">
                    <svg className="h-8 w-8 text-amber-500 mr-3 mt-1" fill="currentColor" viewBox="0 0 32 32">
                      <path d="M10 8v6c0 2.2-1.8 4-4 4H4c-.6 0-1 .4-1 1v3c0 .6.4 1 1 1h2c3.3 0 6-2.7 6-6v-9c0-.6-.4-1-1-1H6c-.6 0-1 .4-1 1v3c0 .6.4 1 1 1h3c.6 0 1-.4 1-1zm14 0v6c0 2.2-1.8 4-4 4h-2c-.6 0-1 .4-1 1v3c0 .6.4 1 1 1h2c3.3 0 6-2.7 6-6v-9c0-.6-.4-1-1-1h-5c-.6 0-1 .4-1 1v3c0 .6.4 1 1 1h3c.6 0 1-.4 1-1z" />
                    </svg>
                    <div>
                      <p className="text-gray-800 italic mb-3">My family and I had the most amazing experience with Nature Nest Holidays. The team was professional, knowledgeable, and truly made our Kashmir trip unforgettable.</p>
                      <div className="font-semibold text-gray-900">Rahul Sharma, Delhi</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-100 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-100 rounded-full opacity-50 blur-xl"></div>
            
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -top-8 -right-8 bg-white shadow-xl rounded-xl p-6 w-64"
            >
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
                  <div className="text-3xl font-bold text-amber-500">7+</div>
                  <div className="text-gray-600 text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-500">4.9</div>
                  <div className="text-gray-600 text-sm">Rating</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs; 