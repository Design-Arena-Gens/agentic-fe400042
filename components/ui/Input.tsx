"use client";

import { ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, helperText, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full px-4 py-3 rounded-xl border-2 transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500",
              "placeholder:text-neutral-400",
              "min-h-[48px]",
              icon && "pl-12",
              error
                ? "border-error focus:ring-error focus:border-error"
                : "border-neutral-200 hover:border-neutral-300",
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="mt-2 text-sm text-error">{error}</p>}
        {helperText && !error && (
          <p className="mt-2 text-sm text-neutral-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
