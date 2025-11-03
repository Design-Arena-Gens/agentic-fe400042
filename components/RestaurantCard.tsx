"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Clock } from "lucide-react";
import Badge from "./ui/Badge";

interface RestaurantCardProps {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  distance: string;
  deliveryTime: string;
  image: string;
  isOpen: boolean;
  tags: string[];
}

export default function RestaurantCard({
  name,
  cuisine,
  rating,
  reviewCount,
  distance,
  deliveryTime,
  image,
  isOpen,
  tags,
}: RestaurantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image Container */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        {!isOpen && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Closed</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant={isOpen ? "success" : "neutral"} size="sm">
            {isOpen ? "Open" : "Closed"}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-neutral-900">{name}</h3>
          <p className="text-sm text-neutral-500 mt-0.5">{cuisine}</p>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-neutral-900">{rating}</span>
            <span className="text-neutral-400">({reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-neutral-500">
            <MapPin className="w-4 h-4" />
            <span>{distance}</span>
          </div>
          <div className="flex items-center gap-1 text-neutral-500">
            <Clock className="w-4 h-4" />
            <span>{deliveryTime}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="neutral" size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
