"use client";

import { motion } from "framer-motion";
import { Heart, Star, Clock } from "lucide-react";
import { useState } from "react";
import Badge from "./ui/Badge";
import { cn } from "@/lib/utils";

interface FoodCardProps {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: number;
  prepTime: string;
  image: string;
  category: string;
  isFavorite?: boolean;
}

export default function FoodCard({
  name,
  restaurant,
  price,
  rating,
  prepTime,
  image,
  category,
  isFavorite = false,
}: FoodCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-3 right-3 z-10">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setFavorite(!favorite)}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all",
              favorite
                ? "bg-primary-500 text-white"
                : "bg-white/80 text-neutral-400 hover:text-primary-500"
            )}
          >
            <Heart
              className={cn("w-5 h-5", favorite && "fill-current")}
            />
          </motion.button>
        </div>
        <div className="absolute top-3 left-3">
          <Badge variant="primary" size="sm">
            {category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-neutral-900 line-clamp-1">
            {name}
          </h3>
          <p className="text-sm text-neutral-500 mt-0.5">{restaurant}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1 text-neutral-700">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{rating}</span>
            </div>
            <div className="flex items-center gap-1 text-neutral-500">
              <Clock className="w-4 h-4" />
              <span>{prepTime}</span>
            </div>
          </div>
          <div className="text-lg font-bold text-primary-500">
            ${price.toFixed(2)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
