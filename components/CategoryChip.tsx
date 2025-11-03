"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CategoryChipProps {
  label: string;
  icon?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export default function CategoryChip({
  label,
  icon,
  active = false,
  onClick,
}: CategoryChipProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 whitespace-nowrap",
        "min-h-[44px]",
        active
          ? "bg-primary-500 text-white shadow-md"
          : "bg-white text-neutral-700 border border-neutral-200 hover:border-primary-200 hover:bg-primary-50"
      )}
    >
      {icon && (
        <span className={cn("flex-shrink-0", active ? "text-white" : "")}>
          {icon}
        </span>
      )}
      <span>{label}</span>
    </motion.button>
  );
}
