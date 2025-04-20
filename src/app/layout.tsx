import type { Metadata } from "next";
import "./globals.css";
import { Inter, Poppins } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Load fonts
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Nature Nest Holidays | Explore Nature's Hidden Treasures",
  description: "Experience unforgettable journeys through pristine landscapes, vibrant cultures, and exclusive destinations with Nature Nest Holidays.",
  keywords: "travel, nature, vacation, holidays, destinations, adventure, tourism",
  icons: {
    icon: '/favicon.ico',
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className="min-h-screen w-full m-0 p-0 flex flex-col bg-white text-gray-800 antialiased">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton phoneNumber="+919320672872" message="Hello! I'm interested in booking a Kashmir tour package. Can you provide more details?" />
      </body>
    </html>
  );
}
