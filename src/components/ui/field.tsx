"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const Field = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
  }
>(({ className, orientation = "vertical", disabled, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex w-full flex-col gap-2",
      orientation === "horizontal" && "flex-row items-center gap-4",
      disabled && "opacity-60 pointer-events-none",
      className,
    )}
    {...props}
  />
));
Field.displayName = "Field";

export const FieldLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & { variant?: string }
>(({ className, variant, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      variant === "label"
        ? "text-xs font-medium text-muted-foreground mb-1"
        : "text-sm font-medium",
      "leading-none",
      className,
    )}
    {...props}
  />
));
FieldLabel.displayName = "FieldLabel";

export const FieldLegend = React.forwardRef<
  HTMLLegendElement,
  React.HTMLAttributes<HTMLLegendElement> & { variant?: string }
>(({ className, variant, ...props }, ref) => (
  <legend
    ref={ref}
    className={cn(
      variant === "label"
        ? "text-xs font-medium text-muted-foreground mb-1"
        : "text-sm font-medium",
      className,
    )}
    {...props}
  />
));
FieldLegend.displayName = "FieldLegend";

export const FieldSet = React.forwardRef<
  HTMLFieldSetElement,
  React.HTMLAttributes<HTMLFieldSetElement>
>(({ className, ...props }, ref) => (
  <fieldset
    ref={ref}
    className={cn("flex flex-col gap-3 rounded-md border px-3 py-2 text-sm", className)}
    {...props}
  />
));
FieldSet.displayName = "FieldSet";
