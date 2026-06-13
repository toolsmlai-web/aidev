import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'

const logos = [
  { name: 'Vercel', initials: 'V' },
  { name: 'Stripe', initials: 'S' },
  { name: 'Notion', initials: 'N' },
  { name: 'Linear', initials: 'L' },
  { name: 'Supabase', initials: 'SB' },
  { name: 'Figma', initials: 'F' },
  { name: 'GitHub', initials: 'GH' },
  { name: 'OpenAI', initials: 'AI' },
]

export default function SocialProof() {
  const { ref, isVisible } = useScrollAnimation(0.2)
  const { t } = useLanguage()

  return (
    <section ref={ref} className="py-20 bg-black border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-sm text-white/40 mb-10 uppercase tracking-widest"
        >
          {t.socialProof.title}
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center">
          {logos.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="flex items-center justify-center"
            >
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-xs font-bold text-white/50 group-hover:text-white transition-colors">
                  {logo.initials}
                </div>
                <span className="text-sm font-medium text-white/30 group-hover:text-white/60 transition-colors hidden sm:block">
                  {logo.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
