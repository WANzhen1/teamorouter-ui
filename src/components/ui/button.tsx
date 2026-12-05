import * as React from 'react'
import { Button as BaseButton } from '@base-ui-components/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-[#121212] text-[#fffefb] hover:bg-[#2a2622]',
        secondary: 'bg-black/5 text-foreground hover:bg-black/10',
        outline: 'border border-[#121212] bg-transparent hover:bg-black/5',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        brand: 'bg-[#121212] text-[#fffefb] hover:bg-[#2a2622]',
        link: 'text-foreground underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        default: 'h-9 px-4',
        lg: 'h-11 px-6 text-base',
        icon: 'size-9',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

type NativeButtonAttributes = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'color' | 'form' | 'type'
>

export interface ButtonProps extends NativeButtonAttributes, VariantProps<typeof buttonVariants> {
  /** Render as another element (e.g. a router Link or anchor). */
  render?: React.ReactElement
  /** Pass `false` when rendering a non-button element. */
  nativeButton?: boolean
  /** Keep the element focusable while disabled. */
  focusableWhenDisabled?: boolean
  children?: React.ReactNode
}

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <BaseButton
      ref={ref as React.Ref<HTMLElement>}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(props as Record<string, unknown>)}
    />
  ),
)
Button.displayName = 'Button'
