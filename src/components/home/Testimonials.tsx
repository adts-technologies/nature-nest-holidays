import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaStar, FaQuoteRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    location: 'Delhi, India',
    avatar: '/images/testimonials/avatar-1.jpg',
    rating: 5,
    text: 'It was a wonderful experience provided by Nature Nest Holidays. The team was really polite and supportive throughout our trip to Kashmir. The hotels, transportation, and activities were all top-notch. We enjoyed every moment and created beautiful memories.',
    tour: 'Family Tour Package'
  },
  {
    id: 2,
    name: 'Priya Patel',
    location: 'Mumbai, India',
    avatar: '/images/testimonials/avatar-2.jpg',
    rating: 5,
    text: 'Our honeymoon in Kashmir was like a dream come true! Nature Nest Holidays arranged everything perfectly. The houseboat stay on Dal Lake was magical, and the visit to Gulmarg was breathtaking. Highly recommend their services for a stress-free vacation.',
    tour: 'Honeymoon Special'
  },
  {
    id: 3,
    name: 'Amit Khanna',
    location: 'Bangalore, India',
    avatar: '/images/testimonials/avatar-3.jpg',
    rating: 4,
    text: 'Kashmir\'s beauty is unmatched, and Nature Nest Holidays made sure we experienced the best of it. The guides were knowledgeable and showed us hidden spots that weren\'t crowded with tourists. The only thing I would change is adding one more day in Pahalgam.',
    tour: 'Premium Kashmir Tour'
  },
  {
    id: 4,
    name: 'Sara Williams',
    location: 'London, UK',
    avatar: '/images/testimonials/avatar-4.jpg',
    rating: 5,
    text: 'As international travelers, we were initially concerned about visiting Kashmir, but Nature Nest Holidays took care of everything. The attention to detail, the warmth of the staff, and the majestic beauty of Kashmir made this trip unforgettable.',
    tour: 'Luxury Kashmir Experience'
  },
  {
    id: 5,
    name: 'Rajesh Verma',
    location: 'Ahmedabad, India',
    avatar: '/images/testimonials/avatar-5.jpg',
    rating: 5,
    text: 'The winter tour to Kashmir was an amazing experience for our whole family. Seeing the snow-covered landscapes of Gulmarg and enjoying the Shikara ride on Dal Lake was magical. The team at Nature Nest Holidays was professional and attentive.',
    tour: 'Kashmir Winter Tour'
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto text-white">
          <path fill="currentColor" fillOpacity="1" d="M0,96L80,117.3C160,139,320,181,480,181.3C640,181,800,139,960,138.7C1120,139,1280,181,1360,202.7L1440,224L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center bg-amber-100 rounded-full px-4 py-2 mb-4"
          >
            <FaStar className="text-amber-500 mr-2" />
            <span className="text-amber-800 font-medium text-sm">Trusted by 500+ Happy Travelers</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            What Our Guests Say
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
            Read authentic reviews from our customers who experienced the magic of Kashmir with us
          </motion.p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-5xl mx-auto">
          {/* Quote Icon */}
          <div className="absolute -top-10 -left-10 text-amber-200 opacity-50">
            <FaQuoteRight className="w-20 h-20" />
          </div>
          
          {/* Main Testimonial */}
          <motion.div 
            key={testimonials[activeIndex].id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center mb-8">
              <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-amber-100">
                  <Image 
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">{testimonials[activeIndex].name}</h3>
                <p className="text-gray-500">{testimonials[activeIndex].location}</p>
                <div className="flex items-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={`h-5 w-5 ${i < testimonials[activeIndex].rating ? 'text-amber-400' : 'text-gray-300'}`} />
                  ))}
                  <span className="ml-2 text-amber-500 font-medium">{testimonials[activeIndex].tour}</span>
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed italic mb-8">"{testimonials[activeIndex].text}"</p>
            
            {/* Navigation */}
            <div className="flex justify-between items-center">
              <div className="flex space-x-1">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${index === activeIndex ? 'bg-amber-500' : 'bg-gray-300'}`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  aria-label="Previous testimonial"
                >
                  <FaChevronLeft className="h-4 w-4 text-gray-700" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center transition-colors"
                  aria-label="Next testimonial"
                >
                  <FaChevronRight className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
          
          {/* Testimonial Cards */}
          <div className="hidden lg:flex justify-center mt-12 space-x-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: index === activeIndex ? 0.7 : 0.4, y: 0 }}
                whileHover={{ opacity: 0.9, y: -5 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer transition-all transform ${
                  index === activeIndex ? 'scale-100' : 'scale-90'
                }`}
              >
                <div className="bg-white rounded-xl shadow-md p-4 w-48 border border-gray-100">
                  <div className="flex items-center mb-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3 border-2 border-amber-100">
                      <Image 
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={`h-3 w-3 ${i < testimonial.rating ? 'text-amber-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-xs line-clamp-2">{testimonial.text.substring(0, 60)}...</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-500 mb-1">4.9/5</div>
            <div className="text-gray-500 text-sm">Average Rating</div>
          </div>
          <div className="h-12 border-l border-gray-300 hidden md:block"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-500 mb-1">500+</div>
            <div className="text-gray-500 text-sm">Happy Customers</div>
          </div>
          <div className="h-12 border-l border-gray-300 hidden md:block"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-500 mb-1">98%</div>
            <div className="text-gray-500 text-sm">Satisfaction Rate</div>
          </div>
          <div className="h-12 border-l border-gray-300 hidden md:block"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-500 mb-1">7+</div>
            <div className="text-gray-500 text-sm">Years Experience</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 