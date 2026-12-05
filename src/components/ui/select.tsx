import * as React from 'react'
import { Select } from '@base-ui-components/react/select'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SelectOption {
  value: string
  label: string
}

export function SimpleSelect({
  value,
  onValueChange,
  options,
  className,
  ariaLabel,
}: {
  value: string
  onValueChange: (value: string) => void
  options: readonly SelectOption[]
  className?: string
  ariaLabel?: string
}) {
  const current = options.find((o) => o.value === value)
  return (
    <Select.Root value={value} onValueChange={(v) => onValueChange(v as string)}>
      <Select.Trigger
        aria-label={ariaLabel}
        className={cn(
          'inline-flex h-9 items-center gap-2 rounded-md border border-border bg-transparent px-3 text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
      >
        <Select.Value>{current?.label ?? value}</Select.Value>
        <Select.Icon>
          <ChevronDown className="size-4 text-muted-foreground" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} className="z-50">
          <Select.Popup className="max-h-72 min-w-[var(--anchor-width)] overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg">
            {options.map((o) => (
              <Select.Item
                key={o.value}
                value={o.value}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
              >
                <Select.ItemIndicator>
                  <Check className="size-3.5 text-[#fd924f]" />
                </Select.ItemIndicator>
                <Select.ItemText>{o.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
