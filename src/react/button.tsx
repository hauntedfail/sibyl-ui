"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:border-line disabled:bg-rail disabled:text-ink-muted",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-accent-ink font-semibold hover:bg-accent-bright",
        secondary:
          "border border-line-strong bg-elevated text-ink hover:border-ink-muted hover:bg-surface-hover",
        ghost:
          "bg-transparent text-ink-secondary hover:bg-elevated hover:text-ink",
        danger:
          "border border-danger-line bg-danger-soft text-danger hover:border-danger hover:bg-danger/20",
      },
      size: {
        sm: "h-9 gap-1.5 px-3 text-sm",
        md: "h-10 gap-2 px-4 text-sm",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
