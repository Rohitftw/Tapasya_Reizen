// app/destinations/page.tsx

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
// We'll reuse our PageHero and a modified DestinationCard
import { PageHero } from "../components";
import { Search, MapPin, DollarSign, Activity } from "lucide-react";

// A slightly modified card for the grid layout
const DestinationGridCard = ({ title, location, image, href }: { title: string; location: string; image: string; href: string }) => (
  <motion.div
    className="relative overflow-hidden rounded-2xl group shadow-lg"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    whileHover={{ y: -8, transition: { duration: 0.2 } }}
  >
    <Link href={href}>
      <img src={image} alt={title} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <span className="text-sm font-semibold text-orange-400">{location}</span>
        <h3 className="mt-1 text-2xl font-bold text-white">{title}</h3>
      </div>
    </Link>
  </motion.div>
);

export default function DestinationsPage() {
  const allDestinations = [
    {
      title: "Oasis of the Future",
      location: "DUBAI",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "The Land of Smiles",
      location: "THAILAND",
      image: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?q=80&w=1974&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Safari Spectacle",
      location: "AFRICA",
      image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1974&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Echoes of History",
      location: "ITALY",
      image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?q=80&w=2076&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Tradition Meets Tomorrow",
      location: "JAPAN",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1974&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "The Land of Fire and Ice",
      location: "ICELAND",
      image: "https://images.unsplash.com/photo-1700633067705-79b30ed0fd14?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Ancient Andean Wonders",
      location: "PERU",
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "The Sunburnt Country",
      location: "AUSTRALIA",
      image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
  ];

  return (
    <div className="bg-black text-white">
      <PageHero title="Find Your Journey" subtitle="Explore our curated collection of world-class destinations." />

      {/* Filter Section */}
      <div className="container mx-auto py-12 px-6 -mt-16 relative z-10">
        <div className="bg-gray-900/80 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
              <MapPin size={16} /> Region
            </label>
            <select className="bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option>All</option>
              <option>Asia</option>
              <option>Europe</option>
              <option>Africa</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
              <Activity size={16} /> Travel Style
            </label>
            <select className="bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option>Any</option>
              <option>Adventure</option>
              <option>Relaxation</option>
              <option>Cultural</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
              <DollarSign size={16} /> Price Range
            </label>
            <select className="bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option>All</option>
              <option>Under $2000</option>
              <option>$2000 - $5000</option>
              <option>$5000+</option>
            </select>
          </div>
          <button className="bg-orange-500 text-white font-bold p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors h-full">
            <Search size={20} /> Search
          </button>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allDestinations.map((dest, i) => (
            <DestinationGridCard key={i} {...dest} />
          ))}
        </div>
      </div>
    </div>
  );
}
