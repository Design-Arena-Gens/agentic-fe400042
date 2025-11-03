"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className,
  hoverable = false,
  onClick,
  padding = "md",
}: CardProps) {
  const paddingStyles = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  const Component = hoverable ? motion.div : "div";
  const motionProps = hoverable
    ? {
        whileHover: { y: -4, boxShadow: "0 8px 24px 0 rgba(0, 0, 0, 0.12)" },
        transition: { type: "spring", stiffness: 400, damping: 30 },
      }
    : {};

  return (
    <Component
      onClick={onClick}
      className={cn(
        "bg-white rounded-2xl shadow-md overflow-hidden",
        paddingStyles[padding],
        onClick && "cursor-pointer",
        className
      )}
      {...motionProps}
    >
      {children}
    </Component>
  );
}
