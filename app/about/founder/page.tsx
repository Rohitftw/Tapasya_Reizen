// app/about/founder/page.tsx

"use client";

import { motion } from "framer-motion";
// Note the path is '../../components' because this file is two folders deep
import { PageHero } from "../../components";

export default function FounderPage() {
  return (
    <div className="bg-black text-white mt-10">
      <PageHero title="A Message from the Founder" subtitle="The soul of our journey begins with a passion for discovery." />

      <div className="container mx-auto py-24 px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* The Founder's Photo */}
          <motion.div
            className="w-full h-full flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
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
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl font-bold tracking-tight text-white">About the founder of Tapasya Reizen</h2>
            <p className="mt-6 text-gray-400 text-justify">
              Nargiz Raghoebarsing, the founder and owner of Tapasya reizen was born in Paramaribo, Suriname in 1983 to parents of Indian descent.
              Experiencing nature and cultural heritage tourism has always fascinated Nargiz the most throughout her childhood and later as an
              adolescent and now as an adult. Nargiz her father was part of development projects in remote areas in the interior of Suriname.
            </p>
            <p className="mt-4 text-gray-400 text-justify">
              This phenomenon had a huge impact on Nargiz, as she really encouraged education, growth and development, but could only helplessly watch
              age old lifestyle, traditions and knowledge fade away to make place for a more western approach, which seemed to be the standard for
              civilization.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
