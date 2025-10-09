// app/packages/page.tsx

'use client';

import { PageHero, PackageCard } from '../components';
// This import is the key
import { tours } from '../../lib/tours';

export default function PackagesPage() {
    return (
        <div className="bg-black text-white">
            <PageHero 
                title="Our Packages" 
                subtitle="Curated journeys designed to deliver unforgettable experiences." 
            />
            <div className="container mx-auto py-24 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* We map over the imported 'tours' data */}
                    {tours.map((tour) => (
                        <PackageCard 
                            key={tour.slug} 
                            title={tour.title}
                            duration={tour.duration}
                            description={tour.overview}
                            image={tour.image}
                            // This links each card to its unique detail page
                            href={`/packages/${tour.slug}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}