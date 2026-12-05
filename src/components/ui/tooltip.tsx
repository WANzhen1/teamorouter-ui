import * as React from 'react'
import { Tooltip } from '@base-ui-components/react/tooltip'
import { cn } from '@/lib/utils'

export function Hint({
  content,
  children,
  className,
}: {
  content: React.ReactNode
  children: React.ReactElement<Record<string, unknown>>
  className?: string
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner sideOffset={8} className="z-50">
          <Tooltip.Popup
            className={cn(
              'max-w-72 rounded-lg border border-border bg-popover px-3 py-2 text-xs leading-5 text-popover-foreground shadow-lg',
              className,
            )}
          >
            {content}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
