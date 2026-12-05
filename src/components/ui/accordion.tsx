import { useState } from 'react'
import { Accordion } from '@base-ui-components/react/accordion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FaqAccordion({
  items,
  className,
}: {
  items: readonly { q: string; a: string }[]
  className?: string
}) {
  const [open, setOpen] = useState<string[]>([])

  return (
    <Accordion.Root
      className={cn('w-full divide-y divide-border', className)}
      value={open}
      onValueChange={(v) => setOpen(v as string[])}
    >
      {items.map((item, i) => {
        const value = String(i)
        const isOpen = open.includes(value)
        return (
          <Accordion.Item key={item.q} value={value} className="py-1">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium outline-none transition-colors hover:text-[#fd924f] focus-visible:ring-2 focus-visible:ring-ring">
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    'size-4 shrink-0 text-muted-foreground transition-[rotate] duration-200',
                    isOpen && 'rotate-180',
                  )}
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="overflow-hidden pb-4 text-sm leading-7 text-muted-foreground">
              <div className="pt-1">{item.a}</div>
            </Accordion.Panel>
          </Accordion.Item>
        )
      })}
    </Accordion.Root>
  )
}
