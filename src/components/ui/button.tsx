import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-semibold ring-offset-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-orange focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-center leading-tight",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-primary text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md [&]:text-white",
        secondary:
          "bg-white text-neutral-900 border-2 border-neutral-200 hover:border-primary-orange hover:text-primary-orange",
        outline:
          "border-2 border-primary-orange text-primary-orange hover:bg-primary-orange hover:!text-white hover:[&_*]:!text-white hover:[&_svg]:!text-white hover:[&_svg]:!stroke-white",
        ghost: "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900",
        link: "text-primary-orange underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-[2.75rem] px-4 sm:px-6 py-2.5 text-xs sm:text-sm",
        sm: "min-h-[2.25rem] px-3 sm:px-4 text-xs sm:text-sm",
        lg: "min-h-[3rem] px-5 sm:px-8 py-2.5 text-sm sm:text-base",
        xl: "min-h-[3.5rem] px-6 sm:px-10 py-3 text-sm sm:text-lg",
        icon: "h-10 w-10 text-sm flex-shrink-0",
      },
    },
    defaultVariants: {
      variant: "primary",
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
  ({ className, variant, size, style, asChild = false, ...props }, ref) => {
    // Asegurar que el texto sea visible en variante primary
    const buttonStyle =
      variant === "primary" ? { ...style, color: "#FFFFFF" } : style;

    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={buttonStyle}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
