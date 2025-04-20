"use client";

import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  phoneNumber, 
  message = "Hello! I'd like to know more about Nature Nest Holiday packages for Kashmir."
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipClosed, setTooltipClosed] = useState(false);
  
  // Show tooltip automatically after 3 seconds, but only if user hasn't manually closed it
  useEffect(() => {
    if (!tooltipClosed) {
      const timer = setTimeout(() => {
        setShowTooltip(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [tooltipClosed]);
  
  const formattedNumber = phoneNumber.replace(/\D/g, '');
  const whatsappLink = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
  
  const toggleTooltip = () => {
    setShowTooltip(!showTooltip);
    if (showTooltip) {
      setTooltipClosed(true);
    }
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-16 sm:bottom-20 right-0 bg-white rounded-lg shadow-lg p-3 sm:p-4 w-60 sm:w-72 text-gray-700 border border-gray-100 animate-fade-in-up">
          <button 
            onClick={toggleTooltip}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            aria-label="Close tooltip"
          >
            <FaTimes className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <div className="mb-2 font-semibold text-green-600 text-base sm:text-lg flex items-center">
            <FaWhatsapp className="mr-2 text-base sm:text-xl" />
            Need assistance?
          </div>
          <p className="text-xs sm:text-sm text-gray-600 mb-3">
            Chat with Nature Nest Holidays on WhatsApp for instant support with your Kashmir travel plans.
          </p>
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded text-xs sm:text-sm font-medium flex items-center justify-center w-full transition-colors"
          >
            <FaWhatsapp className="mr-2" />
            Chat on WhatsApp
          </a>
        </div>
      )}
      
      {/* Main Button */}
      <a 
        href={whatsappLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 transition-all hover:scale-110 animate-pulse-custom"
        onClick={(e) => {
          if (!showTooltip) {
            e.preventDefault();
            setShowTooltip(true);
          }
        }}
      >
        <FaWhatsapp className="w-6 h-6 sm:w-8 sm:h-8" />
      </a>
      
      {/* CSS Animation */}
      <style jsx>{`
        @keyframes pulseCustom {
          0% { box-shadow: 0 0 0 0 rgba(72, 187, 120, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(72, 187, 120, 0); }
          100% { box-shadow: 0 0 0 0 rgba(72, 187, 120, 0); }
        }
        .animate-pulse-custom {
          animation: pulseCustom 2s infinite;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default WhatsAppButton; 