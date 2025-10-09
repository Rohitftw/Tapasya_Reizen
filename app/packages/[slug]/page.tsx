// app/packages/[slug]/page.tsx

'use client';

import { tours } from '../../../lib/tours';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

// THE FIX IS HERE: We destructure 'slug' directly from params in the function signature
export default function TourDetailPage({ params: { slug } }: { params: { slug: string } }) {
    // THE FIX IS HERE: Now we can just use 'slug' directly
    const tour = tours.find(t => t.slug === slug);

    if (!tour) {
        return <div className="h-screen flex items-center justify-center text-white bg-black">Tour not found.</div>;
    }

    return (
        <div className="bg-black text-white">
            <section className="relative h-[60vh] flex items-end p-8 md:p-12 text-white">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${tour.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <motion.div 
                    className="relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <p className="text-orange-400 font-semibold">{tour.duration}</p>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-2">{tour.title}</h1>
                </motion.div>
            </section>

            <div className="container mx-auto py-16 md:py-24 px-6 grid lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Itinerary</h2>
                    <div className="mt-8 space-y-8 border-l-2 border-gray-800 ml-3">
                        {tour.itinerary.map((day, i) => (
                            <motion.div 
                                key={day.day} 
                                className="relative pl-8"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <div className="absolute -left-[10px] top-1 w-5 h-5 bg-orange-500 rounded-full border-4 border-black" />
                                <p className="text-sm font-bold text-orange-400">Day {day.day}</p>
                                <h3 className="text-2xl font-semibold mt-1">{day.title}</h3>
                                <p className="mt-3 text-gray-400">{day.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-28 bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                        <p className="text-gray-400 text-lg">From</p>
                        <p className="text-4xl font-bold text-white">{tour.price} <span className="text-lg font-normal text-gray-400">per person</span></p>
                        <div className="my-8 h-px bg-gray-700" />
                        <h3 className="text-xl font-bold text-white">Key Facts</h3>
                        <ul className="mt-4 space-y-3 text-gray-300">
                            {tour.keyFacts.map(fact => (
                                <li key={fact.label} className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-orange-500 flex-shrink-0 mt-1" />
                                    <span><strong>{fact.label}:</strong> {fact.value}</span>
                                </li>
                            ))}
                        </ul>
                        <button className="w-full mt-8 group inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-3 font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600">
                            Book This Tour <ArrowRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}