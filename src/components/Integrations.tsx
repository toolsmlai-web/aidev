import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { integrations } from '@/data'

export default function Integrations() {
  const { ref, isVisible } = useScrollAnimation(0.15)
  const { t } = useLanguage()

  const categories = [...new Set(integrations.map(i => i.category))]

  return (
    <section id="integrations" ref={ref} className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
            {t.integrations.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t.integrations.headline.split('everything')[0]}
            <span className="text-gradient">everything</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            {t.integrations.subtitle}
          </p>
        </motion.div>

        <div className="space-y-16">
          {categories.map((category, catIndex) => (
            <div key={category}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="text-lg font-semibold text-white/60 mb-8 flex items-center gap-2"
              >
                <div className="w-8 h-px bg-white/20" />
                {category}
              </motion.h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {integrations
                  .filter(i => i.category === category)
                  .map((integration, i) => (
                    <motion.div
                      key={integration.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isVisible ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: catIndex * 0.1 + i * 0.05 }}
                      whileHover={{ 
                        y: -5, 
                        boxShadow: '0 10px 30px -10px rgba(99,102,241,0.2)',
                        borderColor: 'rgba(99,102,241,0.3)',
                      }}
                      className="group rounded-xl p-6 border border-white/10 transition-all duration-300 cursor-pointer"
                      style={{
                        background: 'rgba(255,255,255,0.02)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-sm font-bold text-white/70 group-hover:text-white transition-colors group-hover:scale-110 duration-300">
                          {integration.icon.slice(0, 2)}
                        </div>
                        <span className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                          {integration.name}
                        </span>
                      </div>
                      <p className="text-xs text-white/40 group-hover:text-white/60 transition-colors">
                        {integration.description}
                      </p>
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
