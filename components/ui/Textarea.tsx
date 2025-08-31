import { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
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
Textarea.displayName = "Textarea";
