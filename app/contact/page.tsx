// app/contact/page.tsx

'use client';

import { motion } from 'framer-motion';
import { PageHero } from '../components';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="bg-black text-white">
            <PageHero 
                title="Get In Touch" 
                subtitle="Have a question or ready to plan your next adventure? We're here to help." 
            />

            <div className="container mx-auto py-24 px-6">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    
                    {/* Left Column: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h2 className="text-3xl font-bold tracking-tight">Contact Information</h2>
                        <p className="mt-4 text-gray-400">
                            Reach out to us directly through any of the channels below, or use the form to send us a message. We aim to respond to all inquiries within 24 business hours.
                        </p>

                        <div className="mt-12 space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-800 p-3 rounded-full">
                                    <Mail className="h-6 w-6 text-orange-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold">Email Us</h3>
                                    <p className="text-gray-400">Send your questions to our team.</p>
                                    <a href="mailto:contact@tapasyareizen.nl" className="text-orange-500 hover:underline">contact@tapasyareizen.nl</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-800 p-3 rounded-full">
                                    <Phone className="h-6 w-6 text-orange-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold">Call Us</h3>
                                    <p className="text-gray-400">Mon - Fri, 9am - 5pm.</p>
                                    <a href="tel:+31123456789" className="text-orange-500 hover:underline">+31 123 456 789</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-800 p-3 rounded-full">
                                    <MapPin className="h-6 w-6 text-orange-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold">Our Office</h3>
                                    <p className="text-gray-400">123 Travel Lane, Amsterdam, NL</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    >
                        <form className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                                <input type="text" id="name" name="name" className="w-full bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" />
                            </div>
                             <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                <input type="email" id="email" name="email" className="w-full bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" />
                            </div>
                             <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                                <input type="text" id="subject" name="subject" className="w-full bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Your Message</label>
                                <textarea id="message" name="message" rows={5} className="w-full bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"></textarea>
                            </div>
                            <button type="submit" className="w-full group inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-3 font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600">
                                Send Message <Send className="h-5 w-5" />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}