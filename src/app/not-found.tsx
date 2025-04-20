import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <Image
            src="/images/404-illustration.png"
            alt="Page not found"
            width={300}
            height={300}
            className="mx-auto"
          />
        </div>
        <h1 className="text-4xl font-bold text-secondary mb-4">Oops! Page Not Found</h1>
        <p className="text-gray-600 mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link href="/" className="btn btn-primary inline-flex items-center">
          <FaArrowLeft className="mr-2" />
          Back to Home
        </Link>
      </div>
    </div>
  );
} 