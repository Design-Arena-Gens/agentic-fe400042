"use client";

import { motion } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-6 text-white shadow-lg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 space-y-4"
      >
        {/* Location */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/30 transition-colors duration-200"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">Downtown, Cairo</span>
          <ChevronDown className="w-4 h-4" />
        </motion.button>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold leading-tight">
            What are you
            <br />
            craving today?
          </h1>
          <p className="text-white/90 text-sm">
            Discover delicious food from local kitchens
          </p>
        </div>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
    </div>
  );
}
