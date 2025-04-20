"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaChevronRight, FaStar, FaSnowflake } from 'react-icons/fa';

const destinations = [
  {
    id: 1,
    name: 'Srinagar',
    tag: 'City of Lakes',
    image: '/images/destinations/srinagar.jpg',
    description: 'The summer capital of Kashmir with beautiful Dal Lake and gardens',
    slug: '/destinations/srinagar'
  },
  {
    id: 2,
    name: 'Pahalgam',
    tag: 'Valley of Shepherds',
    image: '/images/destinations/pahalgam.jpg',
    description: 'A popular hill station with beautiful meadows and mountains',
    slug: '/destinations/pahalgam'
  },
  {
    id: 3,
    name: 'Gulmarg',
    tag: 'Meadow of Flowers',
    image: '/images/destinations/gulmarg.jpg',
    description: 'Famous for skiing, snowboarding and the world\'s highest gondola',
    slug: '/destinations/gulmarg'
  },
  {
    id: 4,
    name: 'Sonmarg',
    tag: 'Meadow of Gold',
    image: '/images/destinations/sonmarg.jpg',
    description: 'Known for its panoramic views and stunning landscapes',
    slug: '/destinations/sonmarg'
  },
  {
    id: 5,
    name: 'Dal Lake',
    tag: 'Jewel of Kashmir',
    image: '/images/destinations/dallake.jpg',
    description: 'Famous for its houseboats and floating gardens',
    slug: '/destinations/dal-lake'
  },
  {
    id: 6,
    name: 'Doodhpathri',
    tag: 'Valley of Milk',
    image: '/images/destinations/doodhpathri.jpg',
    description: 'A beautiful meadow known for its lush green landscapes',
    slug: '/destinations/doodhpathri'
  }
];

const staggerChildren = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const FeaturedDestinations = () => {
  return (
    <section className="bg-amber-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            Discover Kashmir's Beauty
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
            Explore the most enchanting destinations in Kashmir, each offering a unique experience with breathtaking landscapes and cultural richness
          </motion.p>
        </div>

        {/* Destinations Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {destinations.map((destination) => (
            <motion.div 
              key={destination.id}
              variants={childVariants}
              className="group"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    fill
                    unoptimized={true}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = '/images/placeholder.svg';
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-20">
                    {destination.tag}
                  </div>
                  <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold z-20">{destination.name}</h3>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-gray-600 mb-6">{destination.description}</p>
                  <div className="mt-auto">
                    <Link 
                      href={destination.slug}
                      className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium transition-colors"
                    >
                      Explore 
                      <FaChevronRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Winter Special Promotion */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-indigo-600 to-blue-500 rounded-2xl overflow-hidden shadow-xl relative"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/30 rounded-full"></div>
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white/20 rounded-full"></div>
            <div className="animate-snowfall absolute inset-0"></div>
          </div>
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-8 md:mb-0 md:pr-8">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-semibold mb-4">
                <FaSnowflake className="mr-2 animate-pulse" />
                Limited Time Offer
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Winter Wonderland Special</h3>
              <p className="text-white/90 text-lg mb-8">Experience the magic of Kashmir in winter with our special package. Enjoy snowfall in Gulmarg, cozy houseboat stays, and exclusive winter activities.</p>
              <div className="flex items-center mb-6">
                <div className="flex text-amber-300">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="h-5 w-5" />
                  ))}
                </div>
                <span className="ml-2 text-white font-medium">Rated 4.9 by our customers</span>
              </div>
              <Link 
                href="/packages/winter-special"
                className="inline-block bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
              >
                View Winter Deals
              </Link>
            </div>
            <div className="md:w-1/3 relative h-56 w-full md:h-64">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-xl overflow-hidden">
                <Image 
                  src="/images/winter-special.jpg" 
                  alt="Winter in Kashmir" 
                  fill
                  className="object-cover rounded-xl"
                  unoptimized={true}
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-amber-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                30% OFF
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes snowfall {
          0% {
            background-position: 0px 0px;
          }
          100% {
            background-position: 500px 500px;
          }
        }
        
        .animate-snowfall {
          background-image: radial-gradient(circle, white 1px, transparent 1px);
          background-size: 20px 20px;
          animation: snowfall 30s linear infinite;
        }
      `}</style>
    </section>
  );
}

export default FeaturedDestinations; 