import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { features } from '@/data'
import { Workflow, Brain, Users, Plug, LayoutTemplate, BarChart3 } from 'lucide-react'
import FeatureCard3D from './FeatureCard3D'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Workflow, Brain, Users, Plug, LayoutTemplate, BarChart3,
}

const colorMap: Record<string, string> = {
  Workflow: '#3b82f6',
  Brain: '#a855f7',
  Users: '#f97316',
  Plug: '#10b981',
  LayoutTemplate: '#eab308',
  BarChart3: '#6366f1',
}

export default function Features() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const { t } = useLanguage()

  return (
    <section id="features" ref={ref} className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* 3D floating elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span 
            className="inline-block px-5 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            {t.features.badge}
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t.features.headline.split('build AI apps')[0]}
            <span className="text-gradient">build AI apps</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            {t.features.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '1000px' }}>
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon] || Workflow
            const color = colorMap[feature.icon] || '#6366f1'
            return (
              <FeatureCard3D
                key={feature.id}
                index={i}
                icon={<Icon className="w-7 h-7 text-white" />}
                title={feature.title}
                description={feature.description}
                color={color}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
