import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { pricingPlans } from '@/data'
import { Check, Zap } from 'lucide-react'

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation(0.15)
  const { t, lang } = useLanguage()
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section id="pricing" ref={ref} className="py-32 bg-gradient-to-b from-black via-purple-950/10 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-6">
            {t.pricing.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t.pricing.headline.split('transparent pricing')[0]}
            <span className="text-gradient">transparent pricing</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10">
            {t.pricing.subtitle}
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-full bg-white/5 border border-white/10">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                !isAnnual ? 'bg-white text-black shadow-lg' : 'text-white/60 hover:text-white'
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isAnnual ? 'bg-white text-black shadow-lg' : 'text-white/60 hover:text-white'
              }`}
            >
              {t.pricing.annual}
              <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full font-bold">
                {t.pricing.save}
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto" style={{ perspective: '1000px' }}>
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ 
                y: -10,
                rotateX: 2,
                rotateY: i === 0 ? 2 : i === 2 ? -2 : 0,
              }}
              className={`relative rounded-2xl p-8 transition-all duration-500 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-indigo-500/20 to-purple-500/20 border-2 border-indigo-500/50'
                  : 'border border-white/10 hover:border-white/20'
              }`}
              style={{
                background: plan.highlighted 
                  ? 'linear-gradient(180deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.1) 100%)' 
                  : 'rgba(255,255,255,0.02)',
                backdropFilter: 'blur(20px)',
                transformStyle: 'preserve-3d',
              }}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/30">
                  <Zap className="w-3.5 h-3.5" />
                  {t.pricing.popular}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-white/50">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-white">
                  ${isAnnual ? Math.round(plan.price * 0.8) : plan.price}
                </span>
                <span className="text-white/50 ml-1">
                  /{plan.price === 0 ? t.pricing.free : (lang === 'bn' ? (isAnnual ? 'বছর' : 'মাস') : t.pricing.period || 'month')}
                </span>
              </div>

              <ul className="space-y-3.5 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-white/70">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 rounded-xl font-semibold transition-all ${
                  plan.highlighted
                    ? 'bg-white text-black hover:bg-white/90 shadow-lg shadow-white/10'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
