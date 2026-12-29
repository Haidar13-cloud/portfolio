import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'bg-secondary text-muted-foreground',
        success: 'border-primary/35 bg-primary/10 text-primary',
        warning: 'border-amber-300/35 bg-amber-300/10 text-amber-300',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export function Badge({
  className, variant, ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
