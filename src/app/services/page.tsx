import React from "react";
import Image from "next/image";
import { FaMountain, FaHotel, FaRoute, FaLeaf } from "react-icons/fa";
import Link from "next/link";

const ServiceCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition duration-300">
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6 mx-auto">
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-xl font-bold mb-4 text-center text-secondary">{title}</h3>
    <p className="text-gray-600 text-center mb-6">{description}</p>
    <div className="text-center">
      <Link href="/contact" className="inline-block text-primary font-semibold hover:text-primary-dark transition duration-300">
        Learn More →
      </Link>
    </div>
  </div>
);

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[50vh] min-h-[400px] flex items-center" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')" 
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container relative z-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4 md:text-5xl">Our Services</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover our comprehensive range of travel services designed to create your perfect Kashmir experience.
          </p>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-secondary">What We Offer</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At Nature Nest Holidays, we provide a comprehensive range of services to ensure your journey through Kashmir is seamless, memorable, and tailored to your preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <ServiceCard
              icon={FaMountain}
              title="Adventure Tours"
              description="Experience the thrill of Kashmir's mountains with our carefully crafted adventure packages, from trekking to mountaineering and skiing."
            />

            <ServiceCard
              icon={FaHotel}
              title="Accommodation"
              description="From luxury houseboats on Dal Lake to mountain lodges and authentic homestays, we offer diverse accommodation options to suit every preference."
            />

            <ServiceCard
              icon={FaRoute}
              title="Custom Itineraries"
              description="Let us design a personalized journey based on your interests, timeframe, and budget, with unique experiences off the beaten path."
            />

            <ServiceCard
              icon={FaLeaf}
              title="Eco-Tourism"
              description="Explore Kashmir's natural beauty while minimizing environmental impact with our sustainable, conservation-focused eco-tours."
            />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-secondary">Our Featured Experiences</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Discover our most popular and immersive experiences that showcase the best of Kashmir's natural splendor and cultural richness.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1536324762102-4b9b26b1919a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Dal Lake Houseboat Stay"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-secondary">Dal Lake Houseboat Stay</h3>
                <p className="text-gray-600 mb-4">
                  Experience the unique charm of Kashmir's iconic houseboats, floating on the serene waters of Dal Lake with panoramic views of the surrounding mountains.
                </p>
                <ul className="text-gray-600 mb-4 space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Luxury houseboat accommodation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Traditional Kashmiri cuisine</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Shikara boat rides at sunrise and sunset</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Floating market tours</span>
                  </li>
                </ul>
                <div className="text-center mt-6">
                  <Link href="/contact" className="inline-block bg-primary text-white py-2 px-6 rounded-full hover:bg-primary-dark transition duration-300">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1598432546968-2d5ebe09433c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Great Lakes Trek"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-secondary">Kashmir Great Lakes Trek</h3>
                <p className="text-gray-600 mb-4">
                  Embark on an unforgettable 7-day trekking adventure through the breathtaking landscapes of Kashmir's alpine lakes, meadows, and mountain passes.
                </p>
                <ul className="text-gray-600 mb-4 space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Expert local trekking guides</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>High-quality camping equipment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Freshly prepared meals throughout</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Environmental conservation practices</span>
                  </li>
                </ul>
                <div className="text-center mt-6">
                  <Link href="/contact" className="inline-block bg-primary text-white py-2 px-6 rounded-full hover:bg-primary-dark transition duration-300">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1528150177508-7cc0c36cda5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Cultural Immersion"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-secondary">Cultural Immersion</h3>
                <p className="text-gray-600 mb-4">
                  Dive deep into Kashmir's rich cultural heritage with an immersive experience that connects you with local artisans, traditions, and communities.
                </p>
                <ul className="text-gray-600 mb-4 space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Village homestays with local families</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Traditional craft workshops</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Kashmiri cooking classes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Folk music and dance performances</span>
                  </li>
                </ul>
                <div className="text-center mt-6">
                  <Link href="/contact" className="inline-block bg-primary text-white py-2 px-6 rounded-full hover:bg-primary-dark transition duration-300">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-secondary">How We Work</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our streamlined process ensures your Kashmir adventure is perfectly planned from initial consultation to your return home.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-xl font-bold mb-6 mx-auto relative z-10">
                1
              </div>
              <div className="hidden lg:block absolute top-8 left-1/2 w-full h-1 bg-primary/20"></div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-secondary">Consultation</h3>
                <p className="text-gray-600">
                  We begin with understanding your travel preferences, interests, budget, and timeline to create the perfect itinerary.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-xl font-bold mb-6 mx-auto relative z-10">
                2
              </div>
              <div className="hidden lg:block absolute top-8 left-1/2 w-full h-1 bg-primary/20"></div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-secondary">Custom Planning</h3>
                <p className="text-gray-600">
                  Our experts design a tailored itinerary with carefully selected experiences, accommodations, and activities.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-xl font-bold mb-6 mx-auto relative z-10">
                3
              </div>
              <div className="hidden lg:block absolute top-8 left-1/2 w-full h-1 bg-primary/20"></div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-secondary">Experience</h3>
                <p className="text-gray-600">
                  Enjoy your Kashmir journey with our dedicated support and expert guides ensuring a seamless, memorable adventure.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-xl font-bold mb-6 mx-auto relative z-10">
                4
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-secondary">Follow-Up</h3>
                <p className="text-gray-600">
                  We gather your feedback after your journey to continuously improve and stay connected for your future adventures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="text-center text-white max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Ready to Experience Kashmir?</h2>
            <p className="text-lg mb-8">
              Contact us today to start planning your personalized journey through the paradise on Earth. Our team is ready to create an unforgettable adventure tailored just for you.
            </p>
            <Link href="/contact" className="inline-block bg-primary text-white py-3 px-8 rounded-full text-lg font-semibold hover:bg-primary-dark transition duration-300">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 