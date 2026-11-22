"use client";

import * as React from "react";
import * as SliderPrimitives from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitives.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className,
    )}
    {...props}
  >
    <SliderPrimitives.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary" />
    <SliderPrimitives.Range className="h-2 grow bg-primary" />
  </SliderPrimitives.Root>
));
Slider.displayName = SliderPrimitives.Root.displayName;

const SliderThumb = React.forwardRef<
  React.ElementRef<typeof SliderPrimitives.Thumb>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitives.Thumb>
>(({ className, ...props }, ref) => (
  <SliderPrimitives.Thumb
    ref={ref}
    className={cn(
      "block h-4 w-4 rounded-full border border-transparent bg-primary ring-offset-background ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
SliderThumb.displayName = SliderPrimitives.Thumb.displayName;

export { Slider, SliderThumb };
