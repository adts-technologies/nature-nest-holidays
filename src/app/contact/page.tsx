import React from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaTripadvisor,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[40vh] min-h-[300px] flex items-center" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')" 
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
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
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold text-secondary mb-6">Send us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our team will get back to you within 24 hours
              </p>
              
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="firstName" className="block text-gray-700 mb-2">First Name *</label>
                    <input 
                      type="text" 
                      id="firstName"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-gray-700 mb-2">Last Name *</label>
                    <input 
                      type="text" 
                      id="lastName"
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
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="service" className="block text-gray-700 mb-2">Service Interested In</label>
                  <select 
                    id="service"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Please select a service</option>
                    <option value="adventure">Adventure Tours</option>
                    <option value="accommodation">Accommodation</option>
                    <option value="custom">Custom Itineraries</option>
                    <option value="eco">Eco-Tourism</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 mb-2">Your Message *</label>
                  <textarea 
                    id="message" 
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
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">
                Have questions or need more information? Our friendly team is ready to assist you with any inquiries about our services or help you plan your perfect Kashmir adventure.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Our Office</h3>
                    <p className="text-gray-600 mt-1">
                      123 Dal Lake Boulevard<br />
                      Srinagar, Jammu and Kashmir 190001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaPhone className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Phone</h3>
                    <p className="text-gray-600 mt-1">
                      <a href="tel:+919876543210" className="hover:text-primary transition duration-300">+91 98765 43210</a><br />
                      <a href="tel:+919876543211" className="hover:text-primary transition duration-300">+91 98765 43211</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-secondary">Email</h3>
                    <p className="text-gray-600 mt-1">
                      <a href="mailto:info@naturenestholidays.com" className="hover:text-primary transition duration-300">info@naturenestholidays.com</a><br />
                      <a href="mailto:bookings@naturenestholidays.com" className="hover:text-primary transition duration-300">bookings@naturenestholidays.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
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

              <div className="mt-10">
                <h3 className="text-lg font-semibold text-secondary mb-4">Follow Us</h3>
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
          
          <div className="h-[400px] bg-gray-200 rounded-xl overflow-hidden">
            {/* Replace with actual Google Maps embed or other map implementation */}
            <div className="w-full h-full flex items-center justify-center bg-gray-300">
              <p className="text-gray-600">Map Placeholder - Google Maps Embed would go here</p>
            </div>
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
            <details className="bg-white p-6 rounded-lg shadow-sm">
              <summary className="text-lg font-semibold text-secondary cursor-pointer">
                What is the best time to visit Kashmir?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  The best time to visit Kashmir depends on what you want to experience. Spring (April-June) is ideal for seeing blooming gardens and pleasant weather. Summer (July-August) offers perfect conditions for trekking and outdoor activities. Autumn (September-November) displays stunning fall colors. Winter (December-February) is perfect for snow activities like skiing and experiencing the magical snow-covered landscapes.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm">
              <summary className="text-lg font-semibold text-secondary cursor-pointer">
                How do I book a tour with Nature Nest Holidays?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Booking a tour with us is simple. You can either fill out the contact form on this page, email us directly at bookings@naturenestholidays.com, or call us at +91 98765 43210. Our team will get back to you within 24 hours to discuss your preferences and help you plan your perfect Kashmir experience.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm">
              <summary className="text-lg font-semibold text-secondary cursor-pointer">
                Are your tours customizable?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Absolutely! We pride ourselves on creating personalized experiences. While we offer set packages, we're happy to tailor any itinerary to match your preferences, time constraints, and budget. Just let us know what you're looking for, and our expert team will design a custom journey just for you.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm">
              <summary className="text-lg font-semibold text-secondary cursor-pointer">
                What should I pack for a trip to Kashmir?
              </summary>
              <div className="mt-4 text-gray-600">
                <p>
                  Packing for Kashmir depends on the season you're visiting. In general, we recommend bringing layers as temperatures can vary considerably between day and night. For summer, bring light clothes with a light jacket for evenings. For winter, pack warm clothes, thermals, gloves, and a heavy jacket. Don't forget comfortable walking shoes, sunscreen, sunglasses, and any personal medications you might need.
                </p>
              </div>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-sm">
              <summary className="text-lg font-semibold text-secondary cursor-pointer">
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