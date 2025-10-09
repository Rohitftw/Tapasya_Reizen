// app/packages/page.tsx
"use client";

import { PageHero, PackageCard } from "../components";
import { Briefcase } from "lucide-react";

export default function PackagesPage() {
  const packages = [
    {
      title: "Essential India Tour",
      duration: "15 Days",
      description: "Explore the Golden Triangle, witness the majesty of the Taj Mahal, and immerse yourself in the vibrant culture of India.",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1974&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Mystical Nepal Adventure",
      duration: "8 Days",
      description:
        "Experience the spiritual heart of the Himalayas. Explore Kathmandu’s ancient temples, Pokhara’s serene lakes, and breathtaking mountain views.",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Chardham Yatra",
      duration: "12 Days",
      description: "Embark on a sacred pilgrimage through Yamunotri, Gangotri, Kedarnath, and Badrinath — the four holy shrines of Uttarakhand.",
      image: "https://images.unsplash.com/photo-1649147313351-c86537fda0eb?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "North India Explorer",
      duration: "9 Days",
      description:
        "A scenic adventure across North India. Visit Delhi, Agra, Amritsar, Shimla, and Manali — from the Golden Temple to snow-clad peaks.",
      image: "https://images.unsplash.com/photo-1597167231350-d057a45dc868?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Hindu Heritage Trail",
      duration: "7 Days",
      description:
        "Uncover India’s spiritual roots. Journey through Varanasi, Rishikesh, and Haridwar — witness the Ganga Aarti and explore centuries-old temples.",
      image: "https://images.unsplash.com/photo-1565354785692-9e7523e5a87b?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
    {
      title: "Everest Base Camp Trek",
      duration: "14 Days",
      description:
        "Conquer the path to the world’s highest peak. A thrilling Himalayan adventure filled with Sherpa culture, rugged trails, and unforgettable views.",
      image: "https://images.unsplash.com/photo-1715745682520-1cb7cba43d1d?q=80&w=2070&auto=format&fit=crop",
      href: "#",
    },
  ];

  return (
    <div className="bg-black text-white">
      <PageHero title="Our Packages" subtitle="Curated journeys designed to deliver unforgettable experiences." />
      <div className="container mx-auto py-24 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <PackageCard key={i} {...pkg} />
          ))}
        </div>
      </div>
    </div>
  );
}
