import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { faqItems } from '@/data'
import { ChevronDown } from 'lucide-react'
import * as Accordion from '@radix-ui/react-accordion'

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation(0.15)
  const { t } = useLanguage()

  return (
    <section id="faq" ref={ref} className="py-32 bg-gradient-to-b from-black via-indigo-950/10 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-sm font-medium mb-6">
            {t.faq.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {t.faq.headline.split('questions')[0]}
            <span className="text-gradient">questions</span>
          </h2>
        </motion.div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {faqItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Accordion.Item value={item.id} className="rounded-xl overflow-hidden border border-white/10 transition-all duration-300 hover:border-white/20" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)' }}>
                <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group hover:bg-white/5 transition-colors">
                  <span className="font-semibold text-white group-hover:text-indigo-300 transition-colors pr-4 text-left">
                    {item.question}
                  </span>
                  <ChevronDown className="w-5 h-5 text-white/50 group-hover:text-indigo-400 transition-all group-data-[state=open]:rotate-180 flex-shrink-0" />
                </Accordion.Trigger>
                <Accordion.Content className="overflow-hidden transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="px-6 pb-6 text-white/60 leading-relaxed">
                    {item.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            </motion.div>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
