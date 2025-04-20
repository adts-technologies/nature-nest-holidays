import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaMapMarkedAlt, FaSearchLocation, FaCalendarAlt, FaMountain } from 'react-icons/fa';

const steps = [
  {
    id: 1,
    title: 'Choose Your Destination',
    description: 'Select from popular Kashmir destinations: Srinagar, Gulmarg, Pahalgam, Sonmarg, Doodhpathri or Dal Lake',
    icon: <FaMapMarkedAlt className="h-10 w-10 text-white" />,
    color: 'bg-blue-500'
  },
  {
    id: 2,
    title: 'Select Your Activities',
    description: 'Choose from various activities like Shikara rides, trekking, skiing, gondola rides, and cultural experiences',
    icon: <FaSearchLocation className="h-10 w-10 text-white" />,
    color: 'bg-amber-500'
  },
  {
    id: 3,
    title: 'Book Your Dates',
    description: 'Select your preferred dates and customize your tour package according to your requirements',
    icon: <FaCalendarAlt className="h-10 w-10 text-white" />,
    color: 'bg-green-500'
  },
  {
    id: 4,
    title: 'Enjoy Your Trip',
    description: 'Our team will handle everything while you relax and enjoy the breathtaking beauty of Kashmir',
    icon: <FaMountain className="h-10 w-10 text-white" />,
    color: 'bg-purple-500'
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent"></div>
        <div className="absolute -right-40 -top-40 w-80 h-80 rounded-full bg-amber-100 opacity-40"></div>
        <div className="absolute -left-40 -bottom-40 w-80 h-80 rounded-full bg-blue-100 opacity-40"></div>
        <div className="absolute left-1/2 top-1/2 w-full h-px bg-gray-200 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            How It Works
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-1 bg-amber-500 mx-auto mb-6"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-3xl mx-auto text-lg"
          >
            Planning your dream Kashmir trip is easy with our simple 4-step process
          </motion.p>
        </div>

        {/* Video Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative mb-20 rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="relative aspect-video">
            <Image 
              src="/images/kashmir-video-thumbnail.jpg" 
              alt="Discover Kashmir" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <button className="w-20 h-20 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full transition-colors">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center transform transition-transform hover:scale-110">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"></path>
                  </svg>
                </div>
              </button>
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-4 rounded-xl">
                <h3 className="text-white text-xl font-bold">Watch How Nature Nest Makes Your Kashmir Trip Unforgettable</h3>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Steps Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-xl shadow-lg p-8 h-full flex flex-col items-center text-center relative z-10">
                <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-lg`}>
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md">
                    <span className="font-bold text-gray-800">{step.id}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{step.title}</h3>
                <p className="text-gray-600 mb-6">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 left-full w-8 h-2 transform -translate-y-1/2 -translate-x-4">
                    <div className="h-0.5 w-full bg-gray-300"></div>
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-gray-300 rotate-45"></div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a 
            href="/contact"
            className="inline-flex items-center bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-medium transition-colors shadow-lg"
          >
            Start Planning Your Trip
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
          <p className="mt-4 text-gray-500">Have questions? Call us at <a href="tel:+919320672872" className="text-amber-600 font-medium">+91 93206 72872</a></p>
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks; 