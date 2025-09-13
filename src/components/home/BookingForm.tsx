"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaSearch, FaPhone, FaWhatsapp, FaEnvelope, FaArrowRight, FaAngleRight } from 'react-icons/fa';

const destinations = [
  { id: 1, name: 'Srinagar' },
  { id: 2, name: 'Gulmarg' },
  { id: 3, name: 'Pahalgam' },
  { id: 4, name: 'Sonmarg' },
  { id: 5, name: 'Doodhpathri' },
  { id: 6, name: 'Dal Lake' },
];

const packageTypes = [
  { id: 1, name: 'Family Tour' },
  { id: 2, name: 'Honeymoon Special' },
  { id: 3, name: 'Adventure Tour' },
  { id: 4, name: 'Luxury Experience' },
  { id: 5, name: 'Winter Special' },
  { id: 6, name: 'Cultural Tour' },
];

const BookingForm = () => {
  const [formState, setFormState] = useState({
    destination: '',
    packageType: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    name: '',
    phone: '',
    email: '',
  });

  const [formStep, setFormStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect if user is on mobile device
  useEffect(() => {
    const checkIfMobile = () => {
      const userAgent = typeof window.navigator === 'undefined' ? '' : navigator.userAgent;
      const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
      setIsMobile(mobileRegex.test(userAgent));
    };
    
    checkIfMobile();
    
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const nextStep = () => {
    setFormStep(2);
  };

  const prevStep = () => {
    setFormStep(1);
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative z-10 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
      >
        {/* Header with decorative elements */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 py-6 sm:py-8 px-4 sm:px-8 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white opacity-10"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-amber-400 opacity-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center mb-2">
              <span className="w-1.5 h-8 bg-white rounded-full mr-3"></span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">Book Your Dream Vacation</h3>
            </div>
            <p className="text-amber-100 ml-4 text-base sm:text-lg">Find the perfect package for your Kashmir adventure</p>
          </div>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8 lg:p-10">
            {/* Step indicator */}
            <div className="mb-6 sm:mb-8 flex justify-center">
              <div className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${formStep === 1 ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-500'} font-semibold`}>1</div>
                <div className={`w-12 sm:w-16 h-1 ${formStep === 1 ? 'bg-amber-300' : 'bg-amber-500'}`}></div>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${formStep === 2 ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-500'} font-semibold`}>2</div>
              </div>
            </div>
            
            {formStep === 1 ? (
              <div className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="destination" className="block text-sm font-semibold text-gray-700 mb-2 pl-1">
                      Destination
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaMapMarkerAlt className="text-amber-500" />
                      </div>
                      <select
                        id="destination"
                        name="destination"
                        value={formState.destination}
                        onChange={handleChange}
                        required
                        className="block w-full pl-12 pr-10 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm appearance-none bg-white"
                      >
                        <option value="" disabled>Select destination</option>
                        {destinations.map(dest => (
                          <option key={dest.id} value={dest.name}>{dest.name}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4">
                        <FaAngleRight className="text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="packageType" className="block text-sm font-semibold text-gray-700 mb-2 pl-1">
                      Package Type
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-amber-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19 14C19 14.5304 18.7893 15.0391 18.4142 15.4142C18.0391 15.7893 17.5304 16 17 16H8L4 20V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5H17C17.5304 5 18.0391 5.21071 18.4142 5.58579C18.7893 5.96086 19 6.46957 19 7V14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <select
                        id="packageType"
                        name="packageType"
                        value={formState.packageType}
                        onChange={handleChange}
                        required
                        className="block w-full pl-12 pr-10 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm appearance-none bg-white"
                      >
                        <option value="" disabled>Select package type</option>
                        {packageTypes.map(pkg => (
                          <option key={pkg.id} value={pkg.name}>{pkg.name}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4">
                        <FaAngleRight className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
                  <div>
                    <label htmlFor="checkIn" className="block text-sm font-semibold text-gray-700 mb-2 pl-1 flex items-center">
                      Check In {isMobile && <span className="ml-1 text-xs text-amber-500">(Tap to select)</span>}
                    </label>
                    <div className="relative" onClick={() => {
                      document.getElementById('checkIn')?.focus();
                      document.getElementById('checkIn')?.click();
                    }}>
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaCalendarAlt className="text-amber-500" />
                      </div>
                      <input
                        type="date"
                        id="checkIn"
                        name="checkIn"
                        value={formState.checkIn}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="block w-full pl-12 pr-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm appearance-none text-gray-700 bg-white"
                        style={{
                          WebkitAppearance: 'none',
                          MozAppearance: 'none'
                        }}
                        placeholder="Select date"
                      />
                      {formState.checkIn && isMobile && (
                        <div className="absolute inset-y-0 left-0 pl-12 flex items-center pointer-events-none w-full">
                          <span className="text-gray-700">{formatDate(formState.checkIn)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="checkOut" className="block text-sm font-semibold text-gray-700 mb-2 pl-1 flex items-center">
                      Check Out {isMobile && <span className="ml-1 text-xs text-amber-500">(Tap to select)</span>}
                    </label>
                    <div className="relative" onClick={() => {
                      document.getElementById('checkOut')?.focus();
                      document.getElementById('checkOut')?.click();
                    }}>
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaCalendarAlt className="text-amber-500" />
                      </div>
                      <input
                        type="date"
                        id="checkOut"
                        name="checkOut"
                        value={formState.checkOut}
                        onChange={handleChange}
                        min={formState.checkIn || new Date().toISOString().split('T')[0]}
                        required
                        className="block w-full pl-12 pr-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm appearance-none text-gray-700 bg-white"
                        style={{
                          WebkitAppearance: 'none',
                          MozAppearance: 'none'
                        }}
                        placeholder="Select date"
                      />
                      {formState.checkOut && isMobile && (
                        <div className="absolute inset-y-0 left-0 pl-12 flex items-center pointer-events-none w-full">
                          <span className="text-gray-700">{formatDate(formState.checkOut)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="guests" className="block text-sm font-semibold text-gray-700 mb-2 pl-1">
                      Guests
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaUsers className="text-amber-500" />
                      </div>
                      <select
                        id="guests"
                        name="guests"
                        value={formState.guests}
                        onChange={handleChange}
                        required
                        className="block w-full pl-12 pr-10 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm appearance-none bg-white"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                        <option value="10+">More than 10</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4">
                        <FaAngleRight className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 sm:pt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={nextStep}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3 sm:py-4 px-6 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center"
                  >
                    Continue to Personal Details
                    <FaArrowRight className="ml-2" />
                  </motion.button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2 pl-1">
                      Your Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-amber-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                        className="block w-full pl-12 py-3.5 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2 pl-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FaPhone className="text-amber-500 h-4 w-4" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        required
                        placeholder="Enter your phone number"
                        className="block w-full pl-12 py-3.5 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2 pl-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaEnvelope className="text-amber-500 h-4 w-4" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                      className="block w-full pl-12 py-3.5 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors shadow-sm"
                    />
                  </div>
                </div>

                <div className="bg-amber-50 p-4 rounded-xl mt-6 border border-amber-100">
                  <h4 className="text-gray-800 font-semibold flex items-center">
                    <svg className="h-5 w-5 text-amber-500 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Booking Summary
                  </h4>
                  <div className="mt-3 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Destination:</span>
                      <span className="font-medium text-gray-800">{formState.destination || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Package Type:</span>
                      <span className="font-medium text-gray-800">{formState.packageType || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check In - Check Out:</span>
                      <span className="font-medium text-gray-800">
                        {formState.checkIn ? new Date(formState.checkIn).toLocaleDateString() : 'Not selected'} 
                        {formState.checkOut ? ` - ${new Date(formState.checkOut).toLocaleDateString()}` : ''}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Guests:</span>
                      <span className="font-medium text-gray-800">{formState.guests}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4 pt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3.5 px-6 rounded-xl transition-all duration-300 shadow-sm"
                  >
                    Back
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        Book Now
                        <FaSearch className="ml-2" />
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            )}
          </form>
        ) : (
          <div className="p-10 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="h-10 w-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Booking Request Submitted!</h3>
            <p className="text-gray-600 mb-8 max-w-lg mx-auto">
              Thank you for your booking request. Our team will contact you shortly to confirm your reservation and provide further details about your Kashmir adventure.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4">
                <a href="tel:+919876543210" className="flex items-center text-amber-600 hover:text-amber-700 font-medium text-sm">
                  <FaPhone className="mr-2" />
                  Call us: +91 9876 543 210
                </a>
                <a href="https://wa.me/919876543210" className="flex items-center text-green-600 hover:text-green-700 font-medium text-sm">
                  <FaWhatsapp className="mr-2" />
                  WhatsApp
                </a>
              </div>
              <div>
                <button 
                  onClick={() => {
                    setFormState({
                      destination: '',
                      packageType: '',
                      checkIn: '',
                      checkOut: '',
                      guests: '2',
                      name: '',
                      phone: '',
                      email: '',
                    });
                    setFormStep(1);
                    setIsSubmitted(false);
                  }}
                  className="text-amber-600 hover:text-amber-700 font-medium underline"
                >
                  Book another trip
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default BookingForm; 