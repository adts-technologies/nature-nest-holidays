"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaMapMarkerAlt, FaRupeeSign, FaClock, FaAward, FaHeart } from 'react-icons/fa';

const tours = [
  {
    id: 1,
    title: 'Kashmir Winter Tour',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 23999,
    duration: '5 Nights / 6 Days',
    rating: 4.9,
    reviews: 12,
    image: '/images/tours/winter-tour.jpg',
    featured: true,
    slug: '/tours/kashmir-winter-tour',
    badge: 'Best Seller'
  },
  {
    id: 2,
    title: 'Kashmir Tour For Couples',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 16000,
    duration: '5 Nights / 6 Days',
    rating: 4.8,
    reviews: 8,
    image: '/images/tours/couple-tour.jpg',
    featured: true,
    slug: '/tours/kashmir-couple-tour',
    badge: 'Romantic'
  },
  {
    id: 3,
    title: 'Family Tour Package',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 25999,
    duration: '7 Nights / 8 Days',
    rating: 4.7,
    reviews: 15,
    image: '/images/tours/family-tour.jpg',
    featured: true,
    slug: '/tours/family-tour',
    badge: 'Family'
  },
  {
    id: 4,
    title: 'Luxury Kashmir Experience',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 45999,
    duration: '6 Nights / 7 Days',
    rating: 4.9,
    reviews: 7,
    image: '/images/tours/luxury-tour.jpg',
    featured: false,
    slug: '/tours/luxury-kashmir',
    badge: 'Luxury'
  }
];

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const FeaturedTours = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-amber-100 px-4 py-2 mb-4">
            <FaAward className="text-amber-600 mr-2" />
            <span className="text-amber-800 font-medium text-sm">Hand-picked Tour Packages</span>
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            Featured Kashmir Tours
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
            Discover our most popular tour packages designed to give you unforgettable experiences in the paradise on earth
          </motion.p>
        </div>

        {/* Tours Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {tours.filter(tour => tour.featured).map((tour) => (
            <motion.div 
              key={tour.id}
              variants={fadeInUp}
              className="group"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col border border-gray-100">
                <div className="relative h-64 overflow-hidden">
                  <Link href={tour.slug}>
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      fill
                      unoptimized={true}
                    />
                  </Link>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-amber-600 px-3 py-1 rounded-full text-xs font-semibold">
                    {tour.badge}
                  </div>
                  <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-400 hover:text-red-500 transition-colors">
                    <FaHeart className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                    <FaClock className="mr-1 h-3 w-3" />
                    {tour.duration}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center mb-2 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={`h-4 w-4 ${i < Math.floor(tour.rating) ? 'text-amber-400' : 'text-gray-300'}`} />
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">
                      {tour.rating} ({tour.reviews} reviews)
                    </span>
                  </div>
                  <Link href={tour.slug}>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-amber-600 transition-colors">{tour.title}</h3>
                  </Link>
                  <div className="flex items-center mb-4 text-gray-500">
                    <FaMapMarkerAlt className="mr-2 h-4 w-4 text-gray-400" />
                    <span className="text-sm">{tour.location}</span>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="text-gray-800">
                        <span className="text-xs text-gray-500">Starting from</span>
                        <div className="flex items-center">
                          <FaRupeeSign className="h-4 w-4 text-amber-600" />
                          <span className="font-bold text-xl">{tour.price.toLocaleString()}</span>
                          <span className="text-gray-500 text-sm ml-1">per person</span>
                        </div>
                      </div>
                      <Link 
                        href={tour.slug}
                        className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link 
            href="/tours"
            className="inline-flex items-center justify-center bg-white border-2 border-amber-500 hover:bg-amber-50 text-amber-600 px-8 py-3 rounded-lg text-lg font-medium transition-colors"
          >
            View All Tour Packages
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedTours; 