import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-semibold ring-offset-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-orange focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-gradient-primary text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md [&]:text-white',
        secondary: 'bg-white text-neutral-900 border-2 border-neutral-200 hover:border-primary-orange hover:text-primary-orange',
        outline: 'border-2 border-primary-orange text-primary-orange hover:bg-primary-orange hover:text-white',
        ghost: 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900',
        link: 'text-primary-orange underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-6 py-2.5 text-sm',
        sm: 'h-9 px-4 text-sm',
        lg: 'h-12 px-8 text-base',
        xl: 'h-14 px-10 text-lg',
        icon: 'h-10 w-10 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, style, ...props }, ref) => {
    // Asegurar que el texto sea visible en variante primary
    const buttonStyle = variant === 'primary'
      ? { ...style, color: '#FFFFFF' }
      : style;

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={buttonStyle}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }

