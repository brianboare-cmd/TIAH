"use client";

import * as React from "react";
import * as ToggleGroupPrimitives from "@radix-ui/react-toggle-group";
import { cn } from "@/lib/utils";

const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitives.Root>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitives.Root
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center rounded-md border border-input bg-background p-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-ring",
      className,
    )}
    {...props}
  />
));
ToggleGroup.displayName = ToggleGroupPrimitives.Root.displayName;

const ToggleGroupItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitives.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitives.Item>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitives.Item
    ref={ref}
    className={cn(
      "rounded-md border-transparent bg-transparent px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-1 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
      className,
    )}
    {...props}
  />
));
ToggleGroupItem.displayName = ToggleGroupPrimitives.Item.displayName;

export { ToggleGroup, ToggleGroupItem };
