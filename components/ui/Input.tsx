import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-lg border border-border bg-black px-3 py-2 text-sm placeholder:text-subtle/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-subtle/40",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
