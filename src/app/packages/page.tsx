"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFilter, FaSearch } from "react-icons/fa";
import PackageCard from "@/components/cards/PackageCard";

// Sample data - in a real app, this would come from a database or API
const packages = [
  {
    id: 1,
    title: "Kashmir Family Tour",
    image: "/images/packages/family-tour.jpg",
    duration: "5 Days / 4 Nights",
    price: 24999,
    rating: 4.9,
    reviewCount: 45,
    category: "Family Tour",
  },
  {
    id: 2,
    title: "Romantic Kashmir Honeymoon",
    image: "/images/packages/honeymoon.jpg",
    duration: "6 Days / 5 Nights",
    price: 29999,
    rating: 4.8,
    reviewCount: 36,
    category: "Honeymoon",
  },
  {
    id: 3,
    title: "Kashmir Adventure Trek",
    image: "/images/packages/trekking.jpg",
    duration: "7 Days / 6 Nights",
    price: 34999,
    rating: 4.7,
    reviewCount: 28,
    category: "Adventure",
  },
  {
    id: 4,
    title: "Srinagar - Gulmarg - Pahalgam Tour",
    image: "/images/packages/sgp-tour.jpg",
    duration: "6 Days / 5 Nights",
    price: 27999,
    rating: 4.8,
    reviewCount: 42,
    category: "Family Tour",
  },
  {
    id: 5,
    title: "Dal Lake Houseboat Stay",
    image: "/images/packages/houseboat.jpg",
    duration: "3 Days / 2 Nights",
    price: 15999,
    rating: 4.6,
    reviewCount: 37,
    category: "Luxury",
  },
  {
    id: 6,
    title: "Kashmir Winter Wonderland",
    image: "/images/packages/winter.jpg",
    duration: "5 Days / 4 Nights",
    price: 28999,
    rating: 4.9,
    reviewCount: 29,
    category: "Winter Special",
  },
  {
    id: 7,
    title: "Tulip Festival Special",
    image: "/images/packages/tulip.jpg",
    duration: "4 Days / 3 Nights",
    price: 22999,
    rating: 4.7,
    reviewCount: 31,
    category: "Seasonal",
  },
  {
    id: 8,
    title: "Kashmir Photography Tour",
    image: "/images/packages/photography.jpg",
    duration: "7 Days / 6 Nights",
    price: 32999,
    rating: 4.8,
    reviewCount: 24,
    category: "Special Interest",
  },
  {
    id: 9,
    title: "Budget Kashmir Exploration",
    image: "/images/packages/budget.jpg",
    duration: "5 Days / 4 Nights",
    price: 18999,
    rating: 4.5,
    reviewCount: 52,
    category: "Budget",
  },
];

export default function Packages() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-[40vh] min-h-[300px] flex items-center" style={{ backgroundImage: "url('/images/packages/packages-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container relative z-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4 md:text-5xl">
            Tour Packages
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Choose from our carefully crafted tour packages for an unforgettable Kashmir experience.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="relative max-w-md w-full">
              <input
                type="text"
                placeholder="Search packages..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="flex items-center">
                <FaFilter className="mr-2 text-primary" />
                <span className="mr-2 font-medium">Filter by:</span>
              </div>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">All Categories</option>
                <option value="family-tour">Family Tour</option>
                <option value="honeymoon">Honeymoon</option>
                <option value="adventure">Adventure</option>
                <option value="luxury">Luxury</option>
                <option value="budget">Budget</option>
                <option value="winter-special">Winter Special</option>
                <option value="seasonal">Seasonal</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Price Range</option>
                <option value="0-20000">₹0 - ₹20,000</option>
                <option value="20000-30000">₹20,000 - ₹30,000</option>
                <option value="30000-40000">₹30,000 - ₹40,000</option>
                <option value="40000+">₹40,000+</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Duration</option>
                <option value="1-3">1-3 Days</option>
                <option value="4-6">4-6 Days</option>
                <option value="7+">7+ Days</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} package={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Package */}
      <section className="py-16 bg-beige">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-secondary">Can't Find What You're Looking For?</h2>
            <p className="text-lg mb-8">
              We specialize in creating custom tour packages tailored to your specific requirements and preferences.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Request Custom Package
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 