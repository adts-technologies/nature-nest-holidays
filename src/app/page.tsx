import React from "react";
import type { Metadata } from "next";
import { FaLeaf } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import HeroUpdated from "@/components/home/HeroUpdated";
import AnimatedSection from "@/components/AnimatedSection";
import FeaturedDestinations from "@/components/home/FeaturedDestinations";
import FeaturedTours from "@/components/home/FeaturedTours";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export const metadata: Metadata = {
  title: "Nature Nest Holidays - Discover Eco-Friendly Adventures",
  description: "Explore sustainable travel experiences and eco-friendly adventures with Nature Nest Holidays. Find your perfect nature getaway today.",
};

export default function Home() {
  // Sample data for experience categories
  const experiences = [
  {
    id: 1,
      title: "Mountain Retreats",
      description: "Discover serene mountain getaways with breathtaking views and fresh air.",
      image: "/images/mountain.jpg",
      destinations: 24,
  },
  {
    id: 2,
      title: "Coastal Escapes",
      description: "Experience the beauty of pristine beaches and coastal adventures.",
      image: "/images/beach.jpg",
      destinations: 18,
  },
  {
    id: 3,
      title: "Forest Adventures",
      description: "Immerse yourself in lush forests and connect with nature.",
      image: "/images/forest.jpg",
      destinations: 15,
  },
  {
    id: 4,
      title: "Desert Expeditions",
      description: "Explore the mystical beauty of desert landscapes and starlit skies.",
      image: "/images/desert.jpg",
      destinations: 10,
    },
  ];
  
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20">
        <HeroUpdated />
      </section>
      
      {/* Experience Categories Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore by Experience</h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">Discover our carefully curated experiences that connect you with nature's wonders.</p>
          </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {experiences.map((experience, index) => (
              <AnimatedSection key={experience.id} delay={index * 0.1}>
                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-48 w-full">
                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      unoptimized={true}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{experience.title}</h3>
                    <p className="text-gray-600 mb-4">{experience.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-amber-600 font-medium">{experience.destinations} destinations</span>
                      <Link 
                        href={`/experiences/${experience.id}`}
                        className="text-amber-500 hover:text-amber-700 font-medium flex items-center"
                      >
                        Explore
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Destinations Section */}
      <section className="py-16">
        <FeaturedDestinations />
      </section>
      
      {/* About Us Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right" className="order-2 lg:order-1">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Sustainable Travel for Conscious Explorers</h2>
                <p className="text-lg text-gray-700 mb-6">
                  At Nature Nest Holidays, we believe in responsible tourism that preserves the beauty of our natural world for generations to come. 
                  Our eco-friendly adventures are designed to minimize environmental impact while maximizing authentic experiences.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Carbon-Neutral Tours</h3>
                      <p className="text-gray-600">All our packages include carbon offset contributions.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
            <div>
                      <h3 className="font-semibold text-gray-900">Local Communities</h3>
                      <p className="text-gray-600">We support local businesses and communities.</p>
                    </div>
            </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
          </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Waste Reduction</h3>
                      <p className="text-gray-600">Our tours implement strict waste management policies.</p>
          </div>
        </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
            <div>
                      <h3 className="font-semibold text-gray-900">Conservation Efforts</h3>
                      <p className="text-gray-600">A portion of proceeds goes to conservation projects.</p>
                    </div>
                  </div>
            </div>
              <Link 
                  href="/about" 
                  className="inline-block bg-amber-500 hover:bg-amber-600 text-white py-3 px-6 rounded-lg font-medium text-lg shadow-md transition-all duration-300"
              >
                  Learn About Our Mission
              </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" className="order-1 lg:order-2">
              <div className="relative">
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/about-us.jpg"
                    alt="Sustainable Travel"
                    fill
                    className="object-cover"
                    unoptimized={true}
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="bg-green-100 p-2 rounded-full">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-800 font-semibold">Certified Eco-Friendly</p>
                      <p className="text-xs text-gray-500">Green Tourism Certified</p>
                    </div>
                  </div>
                </div>
          </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Featured Tours Section */}
      <section className="py-16 bg-amber-50">
        <FeaturedTours />
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-16">
        <WhyChooseUs />
      </section>
      
      {/* Call to Action Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for Your Next Adventure?</h2>
              <p className="text-lg text-gray-300 mb-8">
                Join our community of conscious travelers and discover the world's natural wonders with us.
                Sign up today and get exclusive access to our special offers and eco-friendly travel tips.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link 
                  href="/packages" 
                  className="bg-amber-500 hover:bg-amber-600 text-white py-3 px-8 rounded-lg font-medium text-lg shadow-md transition-all duration-300"
                >
                  Browse Packages
                </Link>
                <Link 
                  href="/contact" 
                  className="bg-transparent hover:bg-white/10 border border-white text-white py-3 px-8 rounded-lg font-medium text-lg transition-all duration-300"
                >
                  Contact Us
                </Link>
          </div>
          </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
