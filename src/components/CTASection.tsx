import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
  const { ref, isVisible } = useScrollAnimation(0.3)
  const { t } = useLanguage()

  return (
    <section ref={ref} className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/15 rounded-full blur-[200px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-10"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-400">{t.cta.badge}</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            {t.cta.headline.split('first AI workflow?')[0]}
            <span className="text-gradient">first AI workflow?</span>
          </h2>

          <p className="text-lg text-white/50 max-w-xl mx-auto mb-12">
            {t.cta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(99,102,241,0.3)' }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 px-10 py-5 rounded-2xl bg-white text-black font-semibold text-lg hover:bg-white/90 transition-all shadow-xl shadow-white/10"
            >
              {t.cta.primary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 rounded-2xl border border-white/20 text-white font-semibold text-lg hover:bg-white/5 transition-all backdrop-blur-sm"
            >
              {t.cta.secondary}
            </motion.button>
          </div>

          <p className="mt-8 text-sm text-white/30">
            {t.cta.noCard}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
