import { FAQS } from '@/data/site'
import { FaqAccordion } from '@/components/ui/accordion'

export function Faq() {
  return (
    <section id="faq" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-4xl">常见问题</h2>
        <div className="mt-10">
          <FaqAccordion items={FAQS} />
        </div>
      </div>
    </section>
  )
}
