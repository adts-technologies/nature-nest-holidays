"use client";

import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";
import Image from "next/image";

export default function Contact() {
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally send this data to your backend or email service
    // For now, we'll just simulate a successful submission
    
    // Form validation example
    if (!formState.firstName || !formState.email || !formState.message) {
      setFormStatus({
        submitted: false,
        error: true,
        message: "Please fill all required fields."
      });
      return;
    }
    
    // Simulate successful form submission
    setFormStatus({
      submitted: true,
      error: false,
      message: "Thank you for your message! We'll get back to you as soon as possible."
    });
    
    // Reset form after successful submission
    setFormState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[40vh] min-h-[300px] flex items-center" 
        style={{ 
          backgroundImage: "url('/images/tours/kashmir-family-vacation.jpg')" 
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4 md:text-5xl">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Get in touch with our team to start planning your perfect Kashmir experience
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-secondary mb-6">Send us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our team will get back to you within 24 hours
              </p>
              
              {formStatus.submitted ? (
                <div className="bg-green-50 text-green-700 p-6 rounded-lg border border-green-200 flex items-center mb-6">
                  <FaCheckCircle className="w-12 h-12 text-green-500 mr-4" />
                  <div>
                    <h3 className="font-semibold text-lg">Message Sent Successfully!</h3>
                    <p>{formStatus.message}</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {formStatus.error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 mb-6">
                      {formStatus.message}
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="firstName" className="block text-gray-700 mb-2">First Name *</label>
                      <input 
                        type="text" 
                        id="firstName"
                        name="firstName"
                        value={formState.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-gray-700 mb-2">Last Name *</label>
                      <input 
                        type="text" 
                        id="lastName"
                        name="lastName"
                        value={formState.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="email" className="block text-gray-700 mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="service" className="block text-gray-700 mb-2">Service Interested In</label>
                    <select 
                      id="service"
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">Please select a service</option>
                      <option value="Family Tour">Family Tour Package</option>
                      <option value="Couples Tour">Couples Tour Package</option>
                      <option value="Winter Tour">Winter Skiing Tour</option>
                      <option value="Adventure">Adventure Tour</option>
                      <option value="custom">Custom Itinerary</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-gray-700 mb-2">Your Message *</label>
                    <textarea 
                      id="message" 
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="bg-primary text-white py-3 px-6 rounded-md hover:bg-primary-dark transition duration-300 w-full md:w-auto"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">
                Have questions or need more information? Our friendly team is ready to assist you with any inquiries about our services or help you plan your perfect Kashmir adventure.
              </p>

              <div className="space-y-6">
                <div className="flex items-start bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Our Office</h3>
                    <p className="text-gray-600 mt-1">
                      India Kashmir Baramulaa Pattan 193121<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaPhone className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Phone</h3>
                    <p className="text-gray-600 mt-1">
                      <a href="tel:+919320672872" className="hover:text-primary transition duration-300 flex items-center">
                        <span className="mr-2">+91 9320672872</span>
                        <FaWhatsapp className="text-green-500" />
                      </a><br />
                      <a href="tel:+917006783804" className="hover:text-primary transition duration-300">+91 7006783804</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Email</h3>
                    <p className="text-gray-600 mt-1">
                      <a href="mailto:naturenestholidays63@gmail.com" className="hover:text-primary transition duration-300">naturenestholidays63@gmail.com</a><br />
                    </p>
                  </div>
                </div>

                <div className="flex items-start bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaClock className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Working Hours</h3>
                    <p className="text-gray-600 mt-1">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-secondary mb-4">Connect With Us</h3>
                <div className="flex space-x-4">
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition duration-300"
                  >
                    <FaFacebook />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition duration-300"
                  >
                    <FaTwitter />
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition duration-300"
                  >
                    <FaInstagram />
                  </a>
                  <a 
                    href="https://wa.me/919320672872" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition duration-300"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary mb-4">Find Us</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Visit our office in the heart of Srinagar, overlooking the beautiful Dal Lake
            </p>
          </div>
          
          <div className="h-[450px] bg-gray-200 rounded-xl overflow-hidden shadow-md">
            {/* Replace with actual Google Maps embed */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26563.478126657713!2d74.82288433490105!3d34.104025276153366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1855686e35927%3A0x6e447679b3adcf8c!2sDal%20Lake!5e0!3m2!1sen!2sin!4v1717150812146!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about our services and travel in Kashmir
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <details className="bg-white p-6 rounded-lg shadow-sm group">
              <summary className="text-lg font-semibold text-secondary cursor-pointer group-hover:text-primary transition duration-300">
                What is the best time to visit Kashmir?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  The best time to visit Kashmir depends on what you want to experience. Spring (April-June) is ideal for seeing blooming gardens and pleasant weather. Summer (July-August) offers perfect conditions for trekking and outdoor activities. Autumn (September-November) displays stunning fall colors. Winter (December-February) is perfect for snow activities like skiing and experiencing the magical snow-covered landscapes.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm group">
              <summary className="text-lg font-semibold text-secondary cursor-pointer group-hover:text-primary transition duration-300">
                How do I book a tour with Nature Nest Holidays?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Booking a tour with us is simple. You can either fill out the contact form on this page, email us directly at naturenestholidays63@gmail.com, or call us at +91 9320672872. Our team will get back to you within 24 hours to discuss your preferences and help you plan your perfect Kashmir experience.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm group">
              <summary className="text-lg font-semibold text-secondary cursor-pointer group-hover:text-primary transition duration-300">
                Are your tours customizable?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Absolutely! We pride ourselves on creating personalized experiences. While we offer set packages, we're happy to tailor any itinerary to match your preferences, time constraints, and budget. Just let us know what you're looking for, and our expert team will design a custom journey just for you.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm group">
              <summary className="text-lg font-semibold text-secondary cursor-pointer group-hover:text-primary transition duration-300">
                What should I pack for a trip to Kashmir?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Packing for Kashmir depends on the season you're visiting. In general, we recommend bringing layers as temperatures can vary considerably between day and night. For summer, bring light clothes with a light jacket for evenings. For winter, pack warm clothes, thermals, gloves, and a heavy jacket. Don't forget comfortable walking shoes, sunscreen, sunglasses, and any personal medications you might need.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm group">
              <summary className="text-lg font-semibold text-secondary cursor-pointer group-hover:text-primary transition duration-300">
                Is Kashmir safe for tourists?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Yes, Kashmir is safe for tourists. The region has seen significant improvements in security over recent years and welcomes thousands of visitors annually. Tourist areas are well-protected and monitored. However, as with any travel destination, we recommend staying informed about current conditions and following local advice and guidelines for the best experience.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
} 