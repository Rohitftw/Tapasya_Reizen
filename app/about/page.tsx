// app/about/page.tsx

'use client';

import { motion } from 'framer-motion';
import { PageHero } from '../components';
import { Globe, Heart, Compass } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="bg-black text-white">
            <PageHero 
                title="Our Story" 
                subtitle="We believe travel is more than just seeing new places—it's about creating lasting memories and transformative experiences." 
            />

            {/* Section 1: The Mission */}
            <div className="container mx-auto py-24 px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div 
                    initial={{ opacity: 0, x: -50 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true, amount: 0.3 }} 
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <h2 className="text-4xl font-bold tracking-tighter text-white">Crafting Journeys, Not Just Trips.</h2>
                    <p className="mt-6 text-gray-400">
                        At Tapasya Reizen, our philosophy is simple: travel should be personal, transformative, and uniquely yours. We move beyond standard itineraries to build bespoke journeys that resonate with your sense of adventure. Our expertise lies in creating tailor-made trips that guarantee reliability, quality, and above all, unforgettable memories.
                    </p>
                </motion.div>
                <motion.div 
                    className="h-96 md:h-[500px] rounded-2xl" 
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523908511403-7fc7b25592f4?q=80&w=1994&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    initial={{ opacity: 0, scale: 0.9 }} 
                    whileInView={{ opacity: 1, scale: 1 }} 
                    viewport={{ once: true, amount: 0.3 }} 
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                />
            </div>

            {/* Section 2: Core Values */}
            <div className="bg-gray-900/50 py-24">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold tracking-tighter text-white">Our Core Values</h2>
                    <div className="grid md:grid-cols-3 gap-12 mt-16 max-w-5xl mx-auto">
                        <motion.div initial={{ opacity: 0, y:50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col items-center">
                            <div className="bg-orange-500/10 p-4 rounded-full border-2 border-orange-500/30"><Compass size={32} className="text-orange-500"/></div>
                            <h3 className="mt-4 text-2xl font-bold">Authenticity</h3>
                            <p className="mt-2 text-gray-400">Real experiences, genuine connections, and immersive cultural encounters are at the heart of every trip.</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y:50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-col items-center">
                            <div className="bg-orange-500/10 p-4 rounded-full border-2 border-orange-500/30"><Heart size={32} className="text-orange-500"/></div>
                            <h3 className="mt-4 text-2xl font-bold">Personal Touch</h3>
                            <p className="mt-2 text-gray-400">We are travelers at heart. Your journey is crafted with the same passion and care we'd give our own.</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y:50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="flex flex-col items-center">
                            <div className="bg-orange-500/10 p-4 rounded-full border-2 border-orange-500/30"><Globe size={32} className="text-orange-500"/></div>
                            <h3 className="mt-4 text-2xl font-bold">Responsibility</h3>
                            <p className="mt-2 text-gray-400">We are committed to responsible travel that respects local communities and protects our planet.</p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Section 3: The Founder's Story */}
            <div className="container mx-auto py-24 px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div 
                    className="h-96 md:h-[500px] rounded-2xl md:order-2"
                    style={{ backgroundImage: `url('/owner-photo.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    initial={{ opacity: 0, scale: 0.9 }} 
                    whileInView={{ opacity: 1, scale: 1 }} 
                    viewport={{ once: true, amount: 0.3 }} 
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                />
                <motion.div 
                    className="md:order-1" 
                    initial={{ opacity: 0, x: 50 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true, amount: 0.3 }} 
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <span className="font-semibold text-orange-500">A Message from the Founder</span>
                    <h2 className="text-4xl font-bold tracking-tighter text-white">The Soul of the Journey</h2>
                    <p className="mt-6 text-gray-400">
                        "The name 'Tapasya' comes from a deep, meditative journey—a reflection of my own travels and the discovery that a journey is as much about inner exploration as it is about the outer world. After years in tourism management, I founded Tapasya Reizen not just as a business, but as a calling to share this passion. We're your partners in discovery, dedicated to making your travel dreams a reality."
                    </p>
                </motion.div>
            </div>

             {/* Section 4: Call to Action */}
             <div className="container mx-auto text-center py-16 px-6">
                <h2 className="text-3xl font-bold text-white">Ready to Write Your Own Story?</h2>
                <Link href="/destinations" className="mt-6 inline-block bg-orange-500 text-white font-bold px-8 py-3 rounded-full hover:bg-orange-600 transition-colors">
                    Explore Our Destinations
                </Link>
             </div>
        </div>
    );
}