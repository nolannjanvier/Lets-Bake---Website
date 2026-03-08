import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-sand-600 text-white shadow hover:bg-sand-700 active:scale-95",
        outline:
          "border-2 border-sand-600 text-sand-700 bg-transparent hover:bg-sand-50 active:scale-95",
        ghost:
          "text-sand-700 hover:bg-sand-100 hover:text-sand-800 active:scale-95",
        link: "text-sand-600 underline-offset-4 hover:underline p-0 h-auto",
        ocean:
          "bg-ocean-600 text-white shadow hover:bg-ocean-700 active:scale-95",
        light:
          "bg-white/90 text-sand-800 shadow-md hover:bg-white active:scale-95 backdrop-blur-sm",
      },
      size: {
        default: "h-11 px-7 py-2",
        sm: "h-9 px-5 text-xs",
        lg: "h-13 px-9 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
