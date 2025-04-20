"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaTimes, FaChevronLeft, FaChevronRight, FaInstagram } from 'react-icons/fa';

const galleryImages = [
  {
    id: 1,
    src: '/images/experiences/dalLake.jpg',
    alt: 'Dal Lake',
    caption: 'Beautiful Dal Lake with traditional Shikaras',
    location: 'Srinagar'
  },
  {
    id: 2,
    src: '/images/experiences/kashmir-winter-tour.jpg',
    alt: 'Gulmarg Snow',
    caption: 'Snow-covered mountains in Gulmarg',
    location: 'Gulmarg'
  },
  {
    id: 3,
    src: '/images/experiences/phalgam.jpg',
    alt: 'Pahalgam Valley',
    caption: 'Scenic view of Pahalgam Valley',
    location: 'Pahalgam'
  },
  {
    id: 4,
    src: '/images/tours/kashmir-tour-for-couples.jpg',
    alt: 'Kashmir Couple Tour',
    caption: 'Romantic getaways for couples in Kashmir',
    location: 'Various locations'
  },
  {
    id: 5,
    src: '/images/experiences/ladhak.jpg',
    alt: 'Ladakh Landscapes',
    caption: 'Breathtaking landscapes of Ladakh',
    location: 'Ladakh'
  },
  {
    id: 6,
    src: '/images/tours/kashmir-family-vacation.jpg',
    alt: 'Family Vacation',
    caption: 'Perfect family vacation destinations in Kashmir',
    location: 'Kashmir'
  },
  {
    id: 7,
    src: '/images/experiences/gulmarg-2.jpg',
    alt: 'Gulmarg Views',
    caption: 'Panoramic views of Gulmarg mountain ranges',
    location: 'Gulmarg'
  },
  {
    id: 8,
    src: '/images/tours/gulmarg-snow.jpg',
    alt: 'Winter in Gulmarg',
    caption: 'Snow-covered paradise for winter activities',
    location: 'Gulmarg'
  }
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigateImage = (direction: 'next' | 'prev') => {
    if (selectedImage === null) return;
    
    if (direction === 'next') {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    } else {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  // Handle keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') navigateImage('next');
      if (e.key === 'ArrowLeft') navigateImage('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center bg-amber-100 rounded-full px-4 py-2 mb-4"
          >
            <FaInstagram className="text-amber-600 mr-2" />
            <span className="text-amber-800 font-medium text-sm">Captured Moments</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            Kashmir Through Our Lens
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
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-3xl mx-auto text-lg"
          >
            Get inspired by snapshots of real travelers experiencing the beauty of Kashmir
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer relative overflow-hidden rounded-xl shadow-md"
              onClick={() => openLightbox(index)}
            >
              <div className="relative h-64 sm:h-72 w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4 w-full">
                  <h3 className="text-white font-semibold mb-1">{image.alt}</h3>
                  <p className="text-white/80 text-sm">{image.location}</p>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <motion.a
            href="/gallery"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center bg-white border-2 border-amber-500 text-amber-600 font-medium px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors duration-300"
          >
            View Full Gallery
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </motion.a>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              {/* Close button */}
              <button 
                className="absolute top-4 right-4 text-white z-50 bg-black/30 rounded-full p-2 hover:bg-black/50 transition-colors"
                onClick={closeLightbox}
              >
                <FaTimes className="w-6 h-6" />
              </button>
              
              {/* Navigation buttons */}
              <button 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white z-50 bg-black/30 rounded-full p-3 hover:bg-black/50 transition-colors hidden md:block"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage('prev');
                }}
              >
                <FaChevronLeft className="w-6 h-6" />
              </button>
              <button 
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white z-50 bg-black/30 rounded-full p-3 hover:bg-black/50 transition-colors hidden md:block"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage('next');
                }}
              >
                <FaChevronRight className="w-6 h-6" />
              </button>
              
              {/* Image container */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl w-full h-[calc(100vh-120px)] mx-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={galleryImages[selectedImage].src}
                    alt={galleryImages[selectedImage].alt}
                    fill
                    className="object-contain"
                  />
                </div>
                
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm text-white p-4">
                  <h3 className="text-xl font-bold">{galleryImages[selectedImage].alt}</h3>
                  <p className="text-white/80">{galleryImages[selectedImage].caption}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GallerySection; 