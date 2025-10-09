// app/components.tsx

"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, Star, Globe, Send, Paperclip, ChevronDown, Compass, Heart } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";

// --- Reusable Building Blocks ---

export const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className="text-sm font-medium text-gray-300 transition-colors hover:text-white">
        {children}
    </Link>
);

// UPDATED: DropdownLink now accepts an 'href' prop and uses a <Link> for the title
export const DropdownLink = ({ title, href, children }: { title: string; href: string; children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
            <Link href={href} className="flex items-center gap-1 text-sm font-medium text-gray-300 transition-colors hover:text-white">
                {title}
                <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </Link>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-2 w-max bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-lg shadow-xl z-20"
                    >
                        <div className="flex flex-col p-2">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export const DropdownItem = ({ href, children, isPdf = false }: { href: string; children: ReactNode; isPdf?: boolean }) => {
    if (isPdf) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 text-sm text-gray-300 hover:bg-orange-500/20 hover:text-white rounded-md"
            >
                {children}
            </a>
        );
    }
    return (
        <Link href={href} className="block px-4 py-2 text-sm text-gray-300 hover:bg-orange-500/20 hover:text-white rounded-md">
            {children}
        </Link>
    );
};

export const MagneticIcon = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        setPosition({ x, y });
    };
    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };
    const { x, y } = position;
    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className="p-2"
        >
            {children}
        </motion.div>
    );
};

export const AccordionItem = ({ question, answer }: { question: string; answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <motion.div className="border-b border-gray-800 py-6" layout>
            <motion.button
                className="flex w-full items-center justify-between text-left"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ color: "#f97316" }}
            >
                <span className="text-lg font-medium text-white">{question}</span>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                    <ChevronDown className="h-6 w-6 text-gray-500" />
                </motion.div>
            </motion.button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: "16px" }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="text-gray-400">{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export const TestimonialCard = ({ quote, name, trip }: { quote: string; name: string; trip: string }) => (
    <div className="flex-shrink-0 w-[350px] md:w-[450px] border border-white/10 bg-black p-8 rounded-2xl mx-4">
        <div className="flex mb-4">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-orange-500 fill-orange-500" />
            ))}
        </div>
        <p className="text-gray-300 mb-6 italic">"{quote}"</p>
        <div>
            <p className="font-bold text-white">{name}</p>
            <p className="text-sm text-gray-400">{trip}</p>
        </div>
    </div>
);

export const DestinationCard = ({ title, location, image }: { title: string; location: string; image: string }) => (
    <motion.div
        className="relative h-[450px] w-[350px] flex-shrink-0 overflow-hidden rounded-2xl p-8"
        style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 300 }}
    >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end text-white">
            <span className="text-sm font-semibold text-orange-400">{location}</span>
            <h3 className="mt-1 text-3xl font-bold">{title}</h3>
        </div>
    </motion.div>
);

export const BlogCard = ({ image, category, title, excerpt }: { image: string; category: string; title: string; excerpt: string }) => (
    <motion.div
        className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
    >
        <img src={image} alt={title} className="w-full h-56 object-cover" />
        <div className="p-6">
            <p className="text-sm font-semibold text-orange-500">{category}</p>
            <h3 className="mt-2 text-xl font-bold text-white hover:text-orange-400 transition-colors">
                <a href="#">{title}</a>
            </h3>
            <p className="mt-3 text-gray-400 text-sm">{excerpt}</p>
            <a href="#" className="group mt-4 inline-flex items-center gap-1 text-sm font-bold text-orange-500">
                Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
        </div>
    </motion.div>
);

export const PackageCard = ({
    title,
    duration,
    description,
    image,
    href,
}: {
    title: string;
    duration: string;
    description: string;
    image: string;
    href: string;
}) => (
    <motion.div
        className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden group"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
    >
        <div className="overflow-hidden h-56">
            <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-6">
            <p className="text-sm font-semibold text-orange-500">{duration}</p>
            <h3 className="mt-2 text-xl font-bold text-white">{title}</h3>
            <p className="mt-3 text-gray-400 text-sm h-20 overflow-hidden">{description}</p>
            <Link href={href} className="group mt-4 inline-flex items-center gap-1 text-sm font-bold text-orange-500">
                View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
        </div>
    </motion.div>
);

export const PageHero = ({ title, subtitle }: { title: string; subtitle: string }) => (
    <section className="h-[50vh] flex items-center justify-center relative text-center px-4 bg-black">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.div
            className="relative z-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">{title}</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">{subtitle}</p>
        </motion.div>
    </section>
);

// --- Layout Components ---

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "bg-black/80 backdrop-blur-lg shadow-lg" : "bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className="container mx-auto flex items-center justify-between px-6 py-4">
                <Link href="/" className="text-2xl font-bold text-white">
                    Tapasya <span className="text-orange-500">Reizen</span>
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <NavLink href="/">Home</NavLink>
                    <DropdownLink title="About Us" href="/about">
                        <DropdownItem href="/about">About Tapasya Reizen</DropdownItem>
                        <DropdownItem href="/about/founder">About the Founder</DropdownItem>
                    </DropdownLink>
                    <DropdownLink title="Packages" href="/packages">
                        <DropdownItem href="/packages">India tour Packages</DropdownItem>
                        <DropdownItem href="/packages">Nepal tour Packages</DropdownItem>
                        <DropdownItem href="/packages">Middle East Packages</DropdownItem>
                        <DropdownItem href="/packages">Far East Packages</DropdownItem>
                        <DropdownItem href="/packages">Carribean South America Packages</DropdownItem>
                    </DropdownLink>
                    <DropdownLink title="Group Travel" href="/group-travel">
                        <DropdownItem href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/8-Daagse-Rondreis-Brazil.pdf" isPdf={true}>
                            8 Days Brazil Salvador & Fortaleza Group Tour
                        </DropdownItem>
                        <DropdownItem href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/15-daagse-Rondreis-India-Thailand.pdf" isPdf={true}>
                            15 Days India-Thailand Tour
                        </DropdownItem>
                        <DropdownItem href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/18-daagse-Groepsrondreis-Zuid-India-.pdf" isPdf={true}>
                            18 Days South India Group Tour
                        </DropdownItem>
                        <DropdownItem href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/Char-Dham-Yatra-2025.pdf" isPdf={true}>
                            Char Dham Yatra
                        </DropdownItem>
                        <DropdownItem href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/India-Thailand-Indonesie.pdf" isPdf={true}>
                            21 Days India-Thailand-Indonesia Tour
                        </DropdownItem>
                        <DropdownItem
                            href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/Kailash-Mansarovar-Yatra-2025-Groepsreis.pdf"
                            isPdf={true}
                        >
                            Kailash Mansarovar Yatra
                        </DropdownItem>
                    </DropdownLink>
                    <DropdownLink title="Destinations" href="/destinations">
                       
                        
                        <h4 className="px-4 pt-2 pb-1 text-xs font-bold text-gray-500 uppercase">Country Information</h4>
                        <div className="my-1 h-px bg-gray-700" />
                        <DropdownItem href="https://www.tapasyareizen.nl/userfiles/tapasyareizen.nl/pdf/Golden-Triangle-Rajasthan-Zomer-2025.pdf" isPdf={true}>
                            India
                        </DropdownItem>
                        <DropdownItem href="/pdfs/nepal-info.pdf" isPdf={true}>
                            Nepal
                        </DropdownItem>
                        <DropdownItem href="/pdfs/india-info.pdf" isPdf={true}>
                            Tibet
                        </DropdownItem>
                    </DropdownLink>
                    <NavLink href="/blog">Blog</NavLink>
                </div>
                <div className="flex items-center gap-4">
                    <Link
                        href="/contact"
                        className="hidden md:block bg-orange-500 text-white font-bold text-sm px-6 py-2 rounded-full hover:bg-orange-600 transition-colors"
                    >
                        Contact
                    </Link>
                    <button className="md:hidden text-white">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export const Footer = () => (
    <footer id="contact" className="bg-black border-t border-gray-900 text-white py-24 px-6 relative overflow-hidden">
        <div
            className="absolute inset-0 z-0 opacity-5"
            style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/dot-grid.png')` }}
        ></div>
        <div className="container mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">
                Ready to start <span className="text-orange-500">your</span> story?
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-gray-400">
                Let's build a journey you'll be telling for years to come. Reach out and our travel experts will help you craft the perfect itinerary.
            </p>
            <div className="mt-10">
                <Link
                    href="/destinations#plan"
                    className="bg-orange-500 text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-orange-600 transition-colors inline-block"
                >
                    Plan Your Trip
                </Link>
            </div>
            <div className="flex justify-center gap-6 mt-16">
                <MagneticIcon>
                    <a href="#" className="text-gray-400 hover:text-white">
                        <Globe className="h-6 w-6" />
                    </a>
                </MagneticIcon>
                <MagneticIcon>
                    <a href="#" className="text-gray-400 hover:text-white">
                        <Send className="h-6 w-6" />
                    </a>
                </MagneticIcon>
                <MagneticIcon>
                    <a href="#" className="text-gray-400 hover:text-white">
                        <Paperclip className="h-6 w-6" />
                    </a>
                </MagneticIcon>
            </div>
        </div>
        <div className="container mx-auto mt-24 border-t border-gray-800 pt-8 text-center text-sm text-gray-500 relative z-10">
            <p>&copy; {new Date().getFullYear()} Tapasya Reizen. All Rights Reserved.</p>
        </div>
    </footer>
);

// --- Homepage Section Components ---
// All the sections for your homepage are included below

export const HeroSection = () => (
    <section
        className="h-screen flex items-center justify-center relative text-center px-4"
        style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
        }}
    >
        <div className="absolute inset-0 bg-black/60" />
        <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Travel is the perfect way to collect <br />
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">memories</span> and{" "}
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">wander stories</span>.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
                Stay loyal to your trails and true to your quest. We craft unforgettable journeys.
            </p>
            <motion.button
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600"
                whileHover={{ scale: 1.05 }}
            >
                Explore Packages <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
        </motion.div>
    </section>
);

export const HorizontalDestinations = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end end"] });
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);
    const destinations = [
        { location: "DUBAI", title: "Oasis of the Future", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop" },
        { location: "THAILAND", title: "The Land of Smiles", image: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?q=80&w=1974&auto=format&fit=crop" },
        { location: "AFRICA", title: "Safari Spectacle", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1974&auto=format&fit=crop" },
        { location: "ITALY", title: "Echoes of History", image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?q=80&w=2076&auto=format&fit=crop" },
        { location: "JAPAN", title: "Tradition Meets Tomorrow", image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1974&auto=format&fit=crop" },
    ];

    return (
        <section ref={scrollRef} id="destinations" className="relative h-[300vh] bg-black">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-8 px-16">
                    <div className="flex w-screen flex-shrink-0 flex-col justify-center pr-16">
                        <Globe className="h-16 w-16 text-orange-500" />
                        <h2 className="mt-4 text-5xl font-bold tracking-tighter md:text-7xl text-white">
                            Find Your <br /> Next Story.
                        </h2>
                        <p className="mt-4 max-w-lg text-gray-400">
                            From bustling cityscapes to serene natural wonders, every destination has a tale to tell. We'll help you find yours.
                        </p>
                    </div>
                    {destinations.map((dest, i) => (<DestinationCard key={i} {...dest} />))}
                </motion.div>
            </div>
        </section>
    );
};

export const AboutOwnerSection = () => (
    <section id="about" className="bg-black py-24 sm:py-32 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
            <motion.div
                className="w-full h-full flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <img
                    src="/owner-photo.png"
                    alt="Founder of Tapasya Reizen"
                    className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-full border-4 border-orange-500/50 shadow-2xl shadow-orange-500/10"
                />
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <span className="font-semibold text-orange-500">A Message from the Founder</span>
                <h2 className="mt-4 text-4xl font-bold tracking-tight text-white">My passion is to share the world with you.</h2>
                <p className="mt-6 text-gray-400">
                    "Travel has transformed my life, and my only goal with Tapasya Reizen is to offer that same transformative power to you. We're not just a
                    travel agency; we're your partners in discovery."
                </p>
                <Link href="/about" className="group mt-8 inline-flex items-center gap-2 font-bold text-orange-500">
                    Learn Our Story <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
            </motion.div>
        </div>
    </section>
);

export const TestimonialsSection = () => {
    const testimonials = [
        { name: "Anjali & Rohan", trip: "Dubai Luxury Tour", quote: "Tapasya Reizen crafted the most magical trip for our anniversary. Every detail was perfect, from the hotel to the desert safari. Unforgettable!" },
        { name: "David Chen", trip: "Thailand Adventure", quote: "As a solo traveler, I felt completely safe and supported. The itinerary was a perfect mix of culture, adventure, and relaxation. High-key recommend." },
        { name: "The Sharma Family", trip: "African Safari", quote: "Seeing the Big Five with our kids was a dream come true. The guides were knowledgeable and the lodges were incredible. 10/10 experience." },
        { name: "Chloe Williams", trip: "Italian Getaway", quote: "From the Colosseum to the canals of Venice, it was flawless. The food recommendations were a game-changer. I can't wait to book my next trip." },
    ];
    const duplicatedTestimonials = [...testimonials, ...testimonials];
    return (
        <section className="bg-black py-24 sm:py-32 overflow-hidden">
            <div className="container mx-auto text-center px-6">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">What Our Travelers Say</h2>
                <p className="mt-4 max-w-2xl mx-auto text-gray-400">Real stories from real adventurers who trusted us with their journey.</p>
            </div>
            <motion.div className="flex mt-16" animate={{ x: ["0%", "-100%"], transition: { ease: "linear", duration: 40, repeat: Infinity } }}>
                {duplicatedTestimonials.map((t, i) => (<TestimonialCard key={i} {...t} />))}
            </motion.div>
        </section>
    );
};

export const BlogSection = () => (
    <section id="blog" className="bg-black py-24 sm:py-32 px-6">
        <div className="container mx-auto">
            <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">Latest Stories</h2>
                <p className="mt-4 max-w-2xl mx-auto text-gray-400">Inspiration for your next journey, from our travel experts to you.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                <BlogCard image="https://images.unsplash.com/photo-1516546453174-5e1098a4b4af?q=80&w=1974&auto=format&fit=crop" category="GUIDES" title="The Ultimate Guide to Packing Light for a 2-Week Trip" excerpt="Discover the secrets to minimalist travel without sacrificing style or essentials. Your back will thank you." />
                <BlogCard image="https://images.unsplash.com/photo-1730983735521-3067910bd4b6?q=80&w=2070&auto=format&fit=crop" category="FOOD & DRINK" title="A Culinary Tour of Rome: Beyond Pizza and Pasta" excerpt="Explore the hidden trattorias and local markets that make Rome a world-class food destination." />
                <BlogCard image="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1974&auto=format&fit=crop" category="SOLO TRAVEL" title="Why Your First Solo Trip Should Be to Thailand" excerpt="From bustling Bangkok to serene beaches, we break down why Thailand is the perfect gateway to solo adventure." />
            </div>
        </div>
    </section>
);

export const FAQSection = () => (
    <section id="faq" className="bg-black py-24 sm:py-32 px-6">
        <div className="container mx-auto max-w-3xl">
            <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">Frequently Asked Questions</h2>
                <p className="mt-4 text-gray-400">Your questions, answered. Here's what you need to know before you go.</p>
            </div>
            <div className="mt-16">
                <AccordionItem question="What makes Tapasya Reizen different?" answer="We focus on deeply personalized, bespoke travel experiences. We don't do cookie-cutter tours. Every trip is a conversation, a collaboration between you and our travel experts to build your dream itinerary." />
                <AccordionItem question="Can you accommodate dietary restrictions?" answer="Absolutely. We work closely with our partners around the world to ensure all dietary needs, from allergies to lifestyle choices, are catered to with care and without compromising on the culinary experience." />
                <AccordionItem question="What is your booking and cancellation policy?" answer="Our policies are designed to be as flexible as possible. We offer a transparent booking process with clear terms. For cancellations, we provide options for rebooking or refunds depending on the timeframe. Please contact us for specific details regarding your planned trip." />
                <AccordionItem question="Do you offer travel insurance?" answer="While we do not sell travel insurance directly, we strongly recommend it for all our travelers. We have partnered with trusted insurance providers and can guide you to a plan that best suits your needs and destination." />
            </div>
        </div>
    </section>
);