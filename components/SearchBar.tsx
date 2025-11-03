"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function SearchBar() {
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <motion.div
        animate={{
          boxShadow: focused
            ? "0 4px 12px 0 rgba(0, 0, 0, 0.1)"
            : "0 2px 8px 0 rgba(0, 0, 0, 0.08)",
        }}
        className="flex-1 relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search for food, restaurants..."
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-all duration-200 text-neutral-900 placeholder:text-neutral-400"
        />
      </motion.div>
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border-2 border-neutral-200 hover:border-primary-500 hover:bg-primary-50 transition-all duration-200"
      >
        <SlidersHorizontal className="w-5 h-5 text-neutral-700" />
      </motion.button>
    </div>
  );
}
