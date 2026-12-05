import * as React from 'react'
import { Tabs } from '@base-ui-components/react/tabs'
import { cn } from '@/lib/utils'

export const TabsRoot = Tabs.Root
export const TabsList = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof Tabs.List>
>(({ className, ...props }, ref) => (
  <Tabs.List
    ref={ref}
    className={cn(
      'relative flex items-center gap-1 overflow-x-auto rounded-lg bg-secondary p-1 text-muted-foreground',
      className,
    )}
    {...props}
  />
))
TabsList.displayName = 'TabsList'

export const TabsTrigger = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<typeof Tabs.Tab>
>(({ className, ...props }, ref) => (
  <Tabs.Tab
    ref={ref}
    className={cn(
      'relative z-10 inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium outline-none transition-colors select-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[active]:text-foreground',
      className,
    )}
    {...props}
  />
))
TabsTrigger.displayName = 'TabsTrigger'

export const TabsIndicator = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<typeof Tabs.Indicator>
>(({ className, ...props }, ref) => (
  <Tabs.Indicator
    ref={ref}
    className={cn(
      'absolute top-1 bottom-1 left-0 z-0 rounded-md bg-background shadow-sm transition-all duration-200',
      className,
    )}
    {...props}
  />
))
TabsIndicator.displayName = 'TabsIndicator'

export const TabsPanel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof Tabs.Panel>
>(({ className, ...props }, ref) => (
  <Tabs.Panel ref={ref} className={cn('outline-none', className)} {...props} />
))
TabsPanel.displayName = 'TabsPanel'
