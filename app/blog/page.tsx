// app/blog/page.tsx

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { PageHero } from '../components';
import { ArrowRight } from 'lucide-react';

// A dedicated component for the alternating layout
const BlogPostItem = ({ image, category, title, excerpt, imageSide = 'left' }: { image: string, category: string, title: string, excerpt: string, imageSide?: 'left' | 'right' }) => {
    const imageOrder = imageSide === 'left' ? 'md:order-1' : 'md:order-2';
    const textOrder = imageSide === 'left' ? 'md:order-2' : 'md:order-1';
    
    return (
        <motion.div 
            className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <div className={`h-96 rounded-2xl overflow-hidden group ${imageOrder}`}>
                <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className={textOrder}>
                <p className="text-sm font-semibold text-orange-500">{category}</p>
                <h2 className="mt-2 text-4xl font-bold tracking-tighter text-white hover:text-orange-400 transition-colors">
                    <Link href="#">{title}</Link>
                </h2>
                <p className="mt-4 text-gray-400">{excerpt}</p>
                <Link href="#" className="group mt-6 inline-flex items-center gap-1 font-bold text-orange-500">
                    Read Story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </div>
        </motion.div>
    );
};


export default function BlogPage() {
    const allPosts = [
        { image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1974&auto=format&fit=crop", category: "GUIDES", title: "The Ultimate Guide to Packing Light for a 2-Week Trip", excerpt: "Discover the secrets to minimalist travel without sacrificing style or essentials. Your back will thank you." },
        { image: "https://images.unsplash.com/photo-1533105079780-52b9be4ac20c?q=80&w=2070&auto=format&fit=crop", category: "FOOD & DRINK", title: "A Culinary Tour of Rome: Beyond Pizza and Pasta", excerpt: "Explore the hidden trattorias and local markets that make Rome a world-class food destination." },
        { image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?q=80&w=2070&auto=format&fit=crop", category: "SOLO TRAVEL", title: "Why Your First Solo Trip Should Be to Thailand", excerpt: "From bustling Bangkok to serene beaches, we break down why Thailand is the perfect gateway to solo adventure." },
        { image: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?q=80&w=1974&auto=format&fit=crop", category: "CULTURE", title: "Navigating the Souks of Marrakech Like a Pro", excerpt: "A guide to the art of haggling, the best stalls to visit, and how to find authentic treasures in the Red City." },
    ];

    return (
        <div className="bg-black text-white">
            <PageHero title="Travel Stories" subtitle="Inspiration for your next journey, from our experts to you." />
            
            <div className="container mx-auto py-24 px-6 space-y-24">
                {allPosts.map((post, i) => (
                    <BlogPostItem key={i} {...post} imageSide={i % 2 === 0 ? 'left' : 'right'} />
                ))}
            </div>
        </div>
    );
}