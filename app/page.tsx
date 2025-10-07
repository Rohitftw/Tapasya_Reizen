// app/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import all the sections from your components file
import { 
  HeroSection,
  HorizontalDestinations,
  AboutOwnerSection,
  TestimonialsSection,
  BlogSection,
  FAQSection
} from './components';


// NEW: SVG Preloader Component (Replaces the old GIF one)
const Preloader = () => {
    // This SVG features a dashed circle and a paper plane icon
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
            <motion.svg
                viewBox="-50 -50 100 100"
                className="w-24 h-24"
                // This makes the whole SVG spin in a loop
                animate={{ rotate: 360 }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity }}
            >
                {/* The dashed circle path */}
                <circle
                    cx="0"
                    cy="0"
                    r="40"
                    stroke="#ffffff"
                    strokeWidth="4"
                    strokeOpacity="0.2"
                    fill="none"
                    strokeDasharray="10 5"
                />
                {/* The paper plane icon */}
                <motion.path
                    // The "d" attribute is the shape of the paper plane
                    d="M3 3L11.66 12.38M12.38 12.38L21 21 16.62 3 12.38 12.38Z"
                    stroke="#f97316"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    // This counter-rotates the plane to keep it upright while the SVG spins
                    animate={{ rotate: -360 }}
                    transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                />
            </motion.svg>
        </motion.div>
    );
};


export default function HomePage() {
  // This logic stays exactly the same as before
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading ? (
        <Preloader key="preloader" />
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <HeroSection />
          <HorizontalDestinations />
          <AboutOwnerSection />
          <TestimonialsSection />
          <BlogSection />
          <FAQSection />
        </motion.div>
      )}
    </AnimatePresence>
  );
}