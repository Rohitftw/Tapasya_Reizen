// app/group-travel/page.tsx
'use client';

import { PageHero, PackageCard } from '../components';
import { Users } from 'lucide-react';

export default function GroupTravelPage() {
    const groupTours = [
        { title: "8 Daagse Rondreis Brazil", duration: "8 Days", description: "Experience the rhythm of Brazil, from the vibrant streets of Rio to the breathtaking Iguazu Falls, with a group of like-minded adventurers.", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=2070&auto=format&fit=crop", href: "#" },
        { title: "18 daagse Groepsrondreis Zuid India", duration: "18 Days", description: "Journey through the serene backwaters of Kerala, ancient temples of Tamil Nadu, and the lush landscapes of Southern India.", image: "https://images.unsplash.com/photo-1599330283462-a8b2359c3a64?q=80&w=1974&auto=format&fit=crop", href: "#" },
    ];

    return (
        <div className="bg-black text-white">
            <PageHero title="Group Travel" subtitle="Share the adventure. Discover the world together." />
            <div className="container mx-auto py-24 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {groupTours.map((tour, i) => (
                        <PackageCard key={i} {...tour} />
                    ))}
                </div>
            </div>
        </div>
    );
}