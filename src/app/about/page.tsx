"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaMedal, FaUsers, FaSmile, FaLeaf, FaHiking, FaHandshake, FaMountain } from "react-icons/fa";
import TestimonialCard from "@/components/cards/TestimonialCard";

// Sample data for testimonials
const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    avatar: "/images/testimonials/avatar-1.jpg",
    rating: 5,
    comment: "Our family trip to Kashmir was absolutely amazing! Nature Nest Holidays arranged everything perfectly. The accommodations were excellent, and our guide was knowledgeable and friendly.",
    location: "Delhi, India",
  },
  {
    id: 2,
    name: "Priya Patel",
    avatar: "/images/testimonials/avatar-2.jpg",
    rating: 5,
    comment: "The honeymoon package exceeded our expectations. Every detail was taken care of, and we had the most romantic time in the beautiful valleys of Kashmir. Would highly recommend!",
    location: "Mumbai, India",
  },
  {
    id: 3,
    name: "Anand Kapoor",
    avatar: "/images/testimonials/avatar-3.jpg",
    rating: 4,
    comment: "Great trekking experience! The team was professional and safety was their priority. The views were breathtaking and worth every bit of the effort.",
    location: "Bangalore, India",
  },
];

// Sample data for team members
const teamMembers = [
  {
    id: 1,
    name: "Aryan Khan",
    position: "Founder & CEO",
    image: "/images/team/team-1.jpg",
    bio: "Born and raised in Kashmir, Aryan has over 15 years of experience in the tourism industry.",
  },
  {
    id: 2,
    name: "Noor Ahmed",
    position: "Head of Operations",
    image: "/images/team/team-2.jpg",
    bio: "Noor ensures that every tour runs smoothly and exceeds our clients' expectations.",
  },
  {
    id: 3,
    name: "Meera Kaul",
    position: "Lead Travel Consultant",
    image: "/images/team/team-3.jpg",
    bio: "Meera specializes in creating custom itineraries tailored to our clients' preferences.",
  },
  {
    id: 4,
    name: "Farooq Mir",
    position: "Senior Guide",
    image: "/images/team/team-4.jpg",
    bio: "With extensive knowledge of Kashmir's geography and culture, Farooq is our most requested guide.",
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[50vh] min-h-[400px] flex items-center" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1565006895737-5576cd31193c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')" 
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container relative z-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4 md:text-5xl">About Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover the story behind Nature Nest Holidays and our passion for showcasing the natural beauty of Kashmir.
          </p>
        </div>
      </section>

      {/* About Us Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-secondary">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2010, Nature Nest Holidays began with a simple yet profound vision: to introduce travelers to the unparalleled natural beauty of Kashmir while promoting sustainable tourism practices that preserve its pristine environment for generations to come.
              </p>
              <p className="text-gray-600 mb-4">
                Our journey started when a group of local enthusiasts, deeply in love with their homeland's landscapes, decided to share Kashmir's hidden treasures with the world. What began as small guided tours has now evolved into a full-service travel agency specializing in eco-friendly adventures across the Kashmir Valley, Ladakh, and beyond.
              </p>
              <p className="text-gray-600 mb-4">
                Over the years, we've expanded our offerings while staying true to our core values of environmental stewardship, authentic cultural experiences, and supporting local communities. Today, we're proud to have hosted thousands of guests from around the world, creating unforgettable memories while making a positive impact on the region we call home.
              </p>
            </div>
            <div className="aspect-w-4 aspect-h-3 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1566837169667-f2631a35b048?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                alt="Nature Nest Holidays Team"
                width={800}
                height={600}
                className="object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-beige">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-subtitle">What sets Nature Nest Holidays apart from other tour operators</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-primary rounded-full text-white">
                <FaLeaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary">Sustainable Tourism</h3>
              <p className="text-gray-600">
                We design our tours to minimize environmental impact while maximizing authentic experiences, ensuring Kashmir's natural beauty remains pristine for future generations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-primary rounded-full text-white">
                <FaHiking className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary">Adventure & Discovery</h3>
              <p className="text-gray-600">
                We believe in the transformative power of adventure and strive to create journeys that allow travelers to discover both the landscape and themselves.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-primary rounded-full text-white">
                <FaHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary">Community Support</h3>
              <p className="text-gray-600">
                We partner with local communities, employing local guides and supporting small businesses to ensure tourism benefits the people who call Kashmir home.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-primary rounded-full text-white">
                <FaMountain className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary">Authentic Experiences</h3>
              <p className="text-gray-600">
                We go beyond typical tourist routes to offer genuine connections with Kashmir's nature, culture, and people through immersive, thoughtfully crafted experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">The passionate individuals behind Nature Nest Holidays</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-lg overflow-hidden shadow-md">
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-xl text-secondary">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-beige">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">Hear from travelers who have experienced our services</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Explore Kashmir with Us?</h2>
            <p className="text-xl mb-8">
              Contact our team today to start planning your perfect Kashmir adventure.
            </p>
            <Link href="/contact" className="btn bg-white text-primary hover:bg-gray-100">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 