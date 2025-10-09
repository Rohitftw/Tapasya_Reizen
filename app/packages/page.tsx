// app/packages/page.tsx
'use client';

import { PageHero, PackageCard } from '../components';
import { Briefcase } from 'lucide-react';

export default function PackagesPage() {
    const packages = [
        { title: "Essential India Tour", duration: "15 Days", description: "Explore the Golden Triangle, witness the majesty of the Taj Mahal, and immerse yourself in the vibrant culture of India.", image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1974&auto=format&fit=crop", href: "#" },
        { title: "Mystical Nepal Adventure", duration: "12 Days", description: "Trek through Himalayan foothills, discover ancient temples in Kathmandu, and find your inner peace.", image: "https://images.unsplash.com/photo-1544454799-85c1dc36d33def?q=80&w=2070&auto=format&fit=crop", href: "#" },
        { title: "Mystical Nepal Adventure", duration: "12 Days", description: "Trek through Himalayan foothills, discover ancient temples in Kathmandu, and find your inner peace.", image: "https://images.unsplash.com/photo-1544454799-85c1dc36d33def?q=80&w=2070&auto=format&fit=crop", href: "#" },
        { title: "Mystical Nepal Adventure", duration: "12 Days", description: "Trek through Himalayan foothills, discover ancient temples in Kathmandu, and find your inner peace.", image: "https://images.unsplash.com/photo-1544454799-85c1dc36d33def?q=80&w=2070&auto=format&fit=crop", href: "#" },
        { title: "Mystical Nepal Adventure", duration: "12 Days", description: "Trek through Himalayan foothills, discover ancient temples in Kathmandu, and find your inner peace.", image: "https://images.unsplash.com/photo-1544454799-85c1dc36d33def?q=80&w=2070&auto=format&fit=crop", href: "#" },
        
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