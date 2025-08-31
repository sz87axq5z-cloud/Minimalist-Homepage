"use client";
import * as Radix from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

export function Accordion({
  type = "single",
  collapsible = true,
  className,
  ...props
}: Radix.AccordionSingleProps & { className?: string }) {
  return (
    <Radix.Root type={type} collapsible={collapsible} className={cn("space-y-2", className)} {...props} />
  );
}

export function AccordionItem({ className, ...props }: Radix.AccordionItemProps & { className?: string }) {
  return <Radix.Item className={cn("border border-border rounded-lg", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: Radix.AccordionTriggerProps & { className?: string }) {
  return (
    <Radix.Header>
      <Radix.Trigger
        className={cn("w-full text-left px-4 py-3 font-medium hover:bg-muted rounded-lg", className)}
        {...props}
      >
        {children}
      </Radix.Trigger>
    </Radix.Header>
  );
}

export function AccordionContent({ className, ...props }: Radix.AccordionContentProps & { className?: string }) {
  return (
    <Radix.Content className={cn("px-4 pb-4 pt-2 text-subtle", className)} {...props} />
  );
}
