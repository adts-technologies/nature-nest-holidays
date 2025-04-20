import React from "react";
import type { Metadata } from "next";
import { FaLeaf } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import HeroUpdated from "@/components/home/HeroUpdated";
import AnimatedSection from "@/components/AnimatedSection";
import FeaturedTours from "@/components/home/FeaturedTours";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import BookingForm from "@/components/home/BookingForm";
import GallerySection from "@/components/home/GallerySection";

export const metadata: Metadata = {
  title: "Nature Nest Holidays - Discover Eco-Friendly Adventures",
  description: "Explore sustainable travel experiences and eco-friendly adventures with Nature Nest Holidays. Find your perfect nature getaway today.",
};

export default function Home() {
  // Sample data for experience categories specific to Kashmir
  const experiences = [
  {
    id: 1,
      title: "Himalayan Retreats",
      description: "Experience snowcapped Gulmarg mountains with skiing, gondola rides, and stunning panoramic views.",
      image: "/images/tours/gulmarg-snow.jpg",
      destinations: 8,
  },
  {
    id: 2,
      title: "Dal Lake Cruises",
      description: "Float on traditional Shikara boats among floating gardens and historic houseboats on Kashmir's jewel.",
      image: "/images/experiences/dalLake.jpg",
      destinations: 5,
  },
  {
    id: 3,
      title: "Kashmir Forests",
      description: "Trek through Pahalgam's ancient pine forests alongside crystalline rivers and meadows in bloom.",
      image: "/images/experiences/phalgam.jpg",
      destinations: 6,
  },
  {
    id: 4,
      title: "Ladakh Expeditions",
      description: "Journey through high-altitude deserts, ancient monasteries and the breathtaking landscapes of Ladakh.",
      image: "/images/experiences/ladhak.jpg",
      destinations: 4,
    },
  ];
  
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20">
        <HeroUpdated />
      </section>
      
      {/* Booking Form Section */}
      <section className="py-16 bg-white relative -mt-16 z-20 mb-12">
        <BookingForm />
      </section>
      
      {/* Experience Categories Section */}
      <section className="py-20 bg-amber-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern-bg.png')] opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-block p-2 px-4 bg-amber-100 rounded-full text-amber-800 font-medium text-sm mb-4">EXPLORE KASHMIR</div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Explore by Experience</h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">Discover our carefully curated Kashmir experiences that connect you with nature's wonders.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {experiences.map((experience, index) => (
              <AnimatedSection key={experience.id} delay={index * 0.1}>
                <div className="group bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="relative h-72 w-full overflow-hidden">
                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{experience.title}</h3>
                      <div className="w-12 h-1 bg-amber-500 rounded mb-2 transition-all duration-300 group-hover:w-20"></div>
                      <span className="text-white/90 text-sm font-medium bg-amber-700/60 px-3 py-1 rounded-full backdrop-blur-sm">
                        {experience.destinations} destinations
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-700 mb-4 line-clamp-3">{experience.description}</p>
                    <Link 
                      href="#"
                      className="text-amber-500 hover:text-amber-700 font-semibold flex items-center group-hover:font-bold transition-all"
                    >
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300 group-hover:after:w-full">
                        Explore Experience
                      </span>
                      <svg className="w-5 h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <AnimatedSection>
              <Link 
                href="/experiences"
                className="inline-flex items-center gap-2 bg-amber-500 text-white py-3 px-6 rounded-lg font-medium text-lg hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-amber-300/40"
              >
                View All Experiences
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </Link>
            </AnimatedSection>
          </div>
        </div>
        
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-amber-200 rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-green-200 rounded-full opacity-30 blur-3xl"></div>
      </section>
      
      {/* Featured Tours Section */}
      <section className="py-16 bg-white">
        <FeaturedTours />
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <WhyChooseUs />
      </section>
      
      {/* Gallery Section */}
      <section className="py-16">
        <GallerySection />
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16">
        <Testimonials />
      </section>
      
      {/* About Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right" className="order-2 lg:order-1">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Preserving Kashmir's Paradise</h2>
                <p className="text-lg text-gray-700 mb-6">
                  At Nature Nest Holidays, we believe in responsible tourism that preserves the pristine beauty of Kashmir for generations to come. 
                  Our eco-friendly adventures are designed to showcase the breathtaking landscapes while minimizing our environmental footprint.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Eco-Friendly Houseboats</h3>
                      <p className="text-gray-600">Partnering with Dal Lake houseboats that follow green practices.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
            <div>
                      <h3 className="font-semibold text-gray-900">Empowering Kashmiris</h3>
                      <p className="text-gray-600">Creating opportunities for local artisans and guides.</p>
                    </div>
            </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
          </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Clean Mountain Trails</h3>
                      <p className="text-gray-600">We organize regular clean-ups in Gulmarg and Pahalgam.</p>
          </div>
        </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-2 rounded-full mr-3">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
            <div>
                      <h3 className="font-semibold text-gray-900">Dal Lake Preservation</h3>
                      <p className="text-gray-600">We donate to initiatives protecting Kashmir's iconic waters.</p>
                    </div>
                  </div>
            </div>
              <Link 
                  href="/about" 
                  className="inline-block bg-amber-500 hover:bg-amber-600 text-white py-3 px-6 rounded-lg font-medium text-lg shadow-md transition-all duration-300"
              >
                  Discover Our Green Initiatives
              </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" className="order-1 lg:order-2">
              <div className="relative">
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/experiences/phalgam.jpg"
                    alt="Sustainable Tourism in Kashmir"
                    fill
                    className="object-cover"
                    priority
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
                      <p className="text-gray-800 font-semibold">Responsible Tourism</p>
                      <p className="text-xs text-gray-500">Protecting Kashmir's Beauty</p>
                    </div>
                  </div>
                </div>
          </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Ready for Adventure CTA Section */}
      <section className="py-24 relative overflow-hidden bg-white">
        {/* Background elements */}
        <div className="absolute inset-0 bg-amber-50/30 z-0"></div>
        
        {/* Mountain silhouette background */}
        <div className="absolute bottom-0 w-full z-0 opacity-10">
          <Image 
            src="/images/mountain-silhouette.svg"
            alt="Mountains"
            width={1920}
            height={300}
            className="w-full"
          />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full opacity-20 blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl translate-y-1/2 -translate-x-1/3"></div>
        
        {/* Small decorative dots */}
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-amber-400 rounded-full animate-twinkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.2,
                animationDuration: `${Math.random() * 4 + 2}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                Ready for Your Next Adventure?
              </h2>
              <div className="w-24 h-1 bg-amber-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Join our community of conscious travelers and discover Kashmir's natural wonders with us.
                Sign up today and get exclusive access to our special offers and eco-friendly travel tips.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link 
                  href="/packages" 
                  className="group bg-amber-500 hover:bg-amber-600 text-white py-4 px-8 rounded-lg font-medium text-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
                >
                  Browse Packages
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
                <Link 
                  href="/contact" 
                  className="group bg-transparent hover:bg-amber-50 border-2 border-amber-500 text-amber-500 py-4 px-8 rounded-lg font-medium text-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
                >
                  Contact Us
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
