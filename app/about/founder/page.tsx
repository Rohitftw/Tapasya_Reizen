// app/about/founder/page.tsx

'use client';

import { motion } from 'framer-motion';
// Note the path is '../../components' because this file is two folders deep
import { PageHero } from '../../components';

export default function FounderPage() {
    return (
        <div className="bg-black text-white">
            <PageHero 
                title="A Message from the Founder" 
                subtitle="The soul of our journey begins with a passion for discovery." 
            />

            <div className="container mx-auto py-24 px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                    {/* The Founder's Photo */}
                    <motion.div 
                        className="w-full h-full flex items-center justify-center" 
                        initial={{ opacity: 0, scale: 0.8 }} 
                        whileInView={{ opacity: 1, scale: 1 }} 
                        viewport={{ once: true, amount: 0.5 }} 
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <img 
                            src="/owner-photo.png" 
                            alt="Founder of Tapasya Reizen" 
                            className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-full border-4 border-orange-500/50 shadow-2xl shadow-orange-500/10" 
                        />
                    </motion.div>

                    {/* The Founder's Story */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true, amount: 0.5 }} 
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h2 className="text-4xl font-bold tracking-tight text-white">The Soul of the Journey</h2>
                        <p className="mt-6 text-gray-400">
                            "The name 'Tapasya' comes from a deep, meditative journey—a reflection of my own travels and the discovery that a journey is as much about inner exploration as it is about the outer world. After years in tourism management, I founded Tapasya Reizen not just as a business, but as a calling to share this passion.
                        </p>
                        <p className="mt-4 text-gray-400">
                            We're your partners in discovery, dedicated to making your travel dreams a reality. Every itinerary is crafted with the care and excitement I'd want for my own adventure."
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}