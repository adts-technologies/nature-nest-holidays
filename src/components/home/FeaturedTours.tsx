"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaMapMarkerAlt, FaRupeeSign, FaClock, FaAward, FaHeart, FaBed, FaUtensils, FaTaxi, FaMountain } from 'react-icons/fa';

const tours = [
  {
    id: 1,
    title: 'Kashmir Winter Tour',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 23999,
    duration: '5 Nights / 6 Days',
    rating: 4.9,
    reviews: 12,
    image: '/images/tours/gulmarg-snow.jpg',
    featured: true,
    slug: '/tours/kashmir-winter-tour',
    badge: 'Best Seller',
    description: "Experience the magic of snow-covered Gulmarg, one of Asia's premier skiing destinations with breathtaking panoramic views.",
    amenities: ['Accommodation', 'Meals', 'Transportation', 'Guide']
  },
  {
    id: 2,
    title: 'Kashmir Tour For Couples',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 16000,
    duration: '5 Nights / 6 Days',
    rating: 4.8,
    reviews: 8,
    image: '/images/tours/kashmir-tour-for-couples.jpg',
    featured: true,
    slug: '/tours/kashmir-couple-tour',
    badge: 'Romantic',
    description: "Enjoy romantic shikara rides on Dal Lake, cozy houseboat stays, and picturesque Mughal gardens perfect for couples.",
    amenities: ['Accommodation', 'Meals', 'Transportation', 'Romantic Dinner']
  },
  {
    id: 3,
    title: 'Family Tour Package',
    location: 'Srinagar, Jammu and Kashmir 190001',
    price: 25999,
    duration: '7 Nights / 8 Days',
    rating: 4.7,
    reviews: 15,
    image: '/images/tours/kashmir-family-vacation.jpg',
    featured: true,
    slug: '/tours/family-tour',
    badge: 'Family',
    description: 'A comprehensive family-friendly tour covering all major attractions with activities suitable for all age groups.',
    amenities: ['Accommodation', 'Meals', 'Transportation', 'Family Activities']
  },
  {
    id: 4,
    title: 'Ladakh Adventure Tour',
    location: 'Leh, Ladakh',
    price: 35999,
    duration: '8 Nights / 9 Days',
    rating: 4.9,
    reviews: 7,
    image: '/images/tours/ladhak.jpg',
    featured: true,
    slug: '/tours/ladakh-adventure',
    badge: 'Adventure',
    description: 'Explore the breathtaking landscapes of Ladakh including high-altitude lakes, ancient monasteries and majestic mountains.',
    amenities: ['Accommodation', 'Meals', 'Transportation', 'Adventure Activities']
  },
  {
    id: 5,
    title: 'Pahalgam Nature Retreat',
    location: 'Pahalgam, Jammu and Kashmir',
    price: 19999,
    duration: '4 Nights / 5 Days',
    rating: 4.8,
    reviews: 11,
    image: '/images/tours/phalgam.jpg',
    featured: true,
    slug: '/tours/pahalgam-nature-retreat',
    badge: 'Nature',
    description: 'Immerse yourself in the pristine beauty of Pahalgam with its lush meadows, pine forests and crystal-clear rivers.',
    amenities: ['Accommodation', 'Meals', 'Transportation', 'Nature Walks']
  },
  {
    id: 6,
    title: 'Dal Lake Houseboat Stay',
    location: 'Srinagar, Jammu and Kashmir',
    price: 18500,
    duration: '3 Nights / 4 Days',
    rating: 4.6,
    reviews: 9,
    image: '/images/tours/dalLake.jpg',
    featured: true,
    slug: '/tours/dal-lake-houseboat',
    badge: 'Cultural',
    description: "Experience the unique lifestyle of Kashmir with a luxurious stay on a traditional houseboat amid the serene Dal Lake.",
    amenities: ['Houseboat Stay', 'Meals', 'Shikara Rides', 'Cultural Programs']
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
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-amber-50/50 to-transparent"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-amber-50/50"></div>
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-amber-50/40"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
          {tours.filter((tour, index) => index < 6).map((tour) => (
            <motion.div 
              key={tour.id}
              variants={fadeInUp}
              className="group"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col border border-gray-100">
                <div className="relative h-72 overflow-hidden">
                  <Link href={tour.slug}>
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={tour.id === 1}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
                  </Link>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-amber-600 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                    {tour.badge}
                  </div>
                  <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-md hover:shadow-lg transform hover:scale-110">
                    <FaHeart className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center shadow-md">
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
                  <div className="flex items-center mb-3 text-gray-500">
                    <FaMapMarkerAlt className="mr-2 h-4 w-4 text-gray-400" />
                    <span className="text-sm">{tour.location}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tour.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.amenities.map((amenity, index) => {
                      let icon;
                      if (amenity === 'Accommodation') icon = <FaBed className="mr-1" />;
                      else if (amenity === 'Meals') icon = <FaUtensils className="mr-1" />;
                      else if (amenity === 'Transportation') icon = <FaTaxi className="mr-1" />;
                      else icon = <FaMountain className="mr-1" />;
                      
                      return (
                        <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full flex items-center">
                          {icon} {amenity}
                        </span>
                      );
                    })}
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
                        className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-md hover:shadow-lg"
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
        <div className="mt-16 text-center">
          <Link 
            href="/tours"
            className="inline-flex items-center justify-center relative overflow-hidden group bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 shadow-lg hover:shadow-amber-300/30"
          >
            <span className="relative z-10">View All Tour Packages</span>
            <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            <svg className="ml-2 h-5 w-5 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedTours; 