"use client";

import { motion } from "framer-motion";
import {
  Pizza,
  Sandwich,
  Coffee,
  IceCream,
  Soup,
  Salad,
  Beef,
  Cherry,
} from "lucide-react";
import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import CategoryChip from "@/components/CategoryChip";
import FoodCard from "@/components/FoodCard";
import RestaurantCard from "@/components/RestaurantCard";
import BottomNav from "@/components/BottomNav";

const categories = [
  { id: "all", label: "All", icon: null },
  { id: "pizza", label: "Pizza", icon: <Pizza className="w-4 h-4" /> },
  { id: "burger", label: "Burgers", icon: <Sandwich className="w-4 h-4" /> },
  { id: "coffee", label: "Coffee", icon: <Coffee className="w-4 h-4" /> },
  { id: "dessert", label: "Desserts", icon: <IceCream className="w-4 h-4" /> },
  { id: "soup", label: "Soups", icon: <Soup className="w-4 h-4" /> },
  { id: "salad", label: "Salads", icon: <Salad className="w-4 h-4" /> },
  { id: "meat", label: "Meat", icon: <Beef className="w-4 h-4" /> },
  { id: "fruit", label: "Fruits", icon: <Cherry className="w-4 h-4" /> },
];

const foodItems = [
  {
    id: "1",
    name: "Margherita Pizza",
    restaurant: "Luigi's Kitchen",
    price: 12.99,
    rating: 4.8,
    prepTime: "20-30 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    category: "Pizza",
  },
  {
    id: "2",
    name: "Classic Cheeseburger",
    restaurant: "Burger House",
    price: 9.99,
    rating: 4.6,
    prepTime: "15-25 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    category: "Burger",
  },
  {
    id: "3",
    name: "Caesar Salad",
    restaurant: "Green Garden",
    price: 8.49,
    rating: 4.5,
    prepTime: "10-15 min",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80",
    category: "Salad",
  },
  {
    id: "4",
    name: "Chocolate Lava Cake",
    restaurant: "Sweet Moments",
    price: 6.99,
    rating: 4.9,
    prepTime: "25-35 min",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80",
    category: "Dessert",
  },
  {
    id: "5",
    name: "Sushi Platter",
    restaurant: "Tokyo Express",
    price: 18.99,
    rating: 4.7,
    prepTime: "30-40 min",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80",
    category: "Asian",
  },
  {
    id: "6",
    name: "Pepperoni Pizza",
    restaurant: "Pizza Paradise",
    price: 14.99,
    rating: 4.8,
    prepTime: "20-30 min",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80",
    category: "Pizza",
  },
];

const restaurants = [
  {
    id: "1",
    name: "Luigi's Kitchen",
    cuisine: "Italian • Pizza",
    rating: 4.8,
    reviewCount: 234,
    distance: "1.2 km",
    deliveryTime: "20-30 min",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    isOpen: true,
    tags: ["Pizza", "Pasta", "Italian"],
  },
  {
    id: "2",
    name: "Burger House",
    cuisine: "American • Burgers",
    rating: 4.6,
    reviewCount: 189,
    distance: "0.8 km",
    deliveryTime: "15-25 min",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
    isOpen: true,
    tags: ["Burgers", "Fast Food", "American"],
  },
  {
    id: "3",
    name: "Tokyo Express",
    cuisine: "Japanese • Sushi",
    rating: 4.7,
    reviewCount: 156,
    distance: "2.1 km",
    deliveryTime: "30-40 min",
    image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80",
    isOpen: false,
    tags: ["Sushi", "Japanese", "Asian"],
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <main className="min-h-screen bg-neutral-50 pb-28">
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <HeroSection />
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SearchBar />
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-3"
        >
          <h2 className="text-lg font-semibold text-neutral-900">Categories</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
            {categories.map((category) => (
              <CategoryChip
                key={category.id}
                label={category.label}
                icon={category.icon}
                active={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
              />
            ))}
          </div>
        </motion.div>

        {/* Popular Dishes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">
              Popular Dishes
            </h2>
            <button className="text-sm font-medium text-primary-500 hover:text-primary-600">
              See All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {foodItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                <FoodCard {...item} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Restaurants */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">
              Featured Restaurants
            </h2>
            <button className="text-sm font-medium text-primary-500 hover:text-primary-600">
              See All
            </button>
          </div>
          <div className="space-y-4">
            {restaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              >
                <RestaurantCard {...restaurant} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </main>
  );
}
