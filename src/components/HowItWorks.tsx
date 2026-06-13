import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { MousePointerClick, Settings, Rocket } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MousePointerClick, Settings, Rocket,
}

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation(0.2)
  const { t, lang } = useLanguage()
  const steps = t.howItWorks.steps

  const icons = [MousePointerClick, Settings, Rocket]

  return (
    <section id="how-it-works" ref={ref} className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t.howItWorks.headline.split('3 simple steps')[0]}
            <span className="text-gradient">3 simple steps</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative group"
              >
                {/* Connector Line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-px">
                    <div className="w-full h-full bg-gradient-to-r from-indigo-500/50 via-purple-500/30 to-transparent" />
                  </div>
                )}

                <motion.div 
                  className="relative rounded-2xl p-8 border border-white/10 overflow-hidden transition-all duration-500 group-hover:border-indigo-500/30"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    backdropFilter: 'blur(20px)',
                  }}
                  whileHover={{ 
                    y: -8,
                    boxShadow: '0 20px 40px -10px rgba(99,102,241,0.2)',
                  }}
                >
                  {/* Glow on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-indigo-500/5 to-transparent" />

                  <motion.div 
                    className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <Icon className="w-8 h-8 text-indigo-400" />
                  </motion.div>

                  <div className="relative text-sm font-medium text-indigo-400 mb-3">
                    {lang === 'bn' ? `ধাপ ${i + 1}` : `Step ${i + 1}`}
                  </div>
                  <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="relative text-white/50 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
