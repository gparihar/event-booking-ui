"use client";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-[85vh] flex items-center justify-center">
      <div className="text-center max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-orange-400 mb-4 font-medium"
        >
          BOOK YOUR NEXT EXPERIENCE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl sm:text-6xl md:text-8xl font-bold leading-tight"
        >
          Discover Amazing
          <span className="text-orange-500"> Events</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto"
        >
          Book tickets for concerts, movies, sports, and live shows
          with a modern seamless experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-full font-semibold hover:scale-105">
            Explore Events
          </button>

          <button className="border border-gray-700 hover:border-white transition px-8 py-4 rounded-full font-semibold hover:scale-105">
            Learn More
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;