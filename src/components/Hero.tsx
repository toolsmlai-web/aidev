import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Play, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import Scene3D from './Scene3D'

const codeLines = [
  '// Build AI workflows visually',
  'const workflow = new AIWorkflow()',
  "  .addNode('input', { type: 'text' })",
  "  .addNode('gpt-4', { prompt: 'Analyze {{input}}' })",
  "  .addNode('output', { format: 'json' })",
  '  .deploy();',
]

export default function Hero() {
  const [typedText, setTypedText] = useState('')
  const { t, lang } = useLanguage()
  const fullText = t.hero.headline

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, lang === 'bn' ? 30 : 50)
    return () => clearInterval(timer)
  }, [fullText, lang])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 3D Background */}
      <Scene3D />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-[1]" />
      <div className="absolute inset-0 bg-grid opacity-20 z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 hover:bg-white/10 transition-colors cursor-pointer group"
        >
          <Sparkles className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
          <span className="text-sm text-white/80">{t.hero.badge}</span>
          <ChevronRight className="w-4 h-4 text-white/50 group-hover:translate-x-0.5 transition-transform" />
        </motion.div>

        {/* Main Headline with 3D text effect */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          <span className="relative inline-block">
            <span className="text-gradient">{typedText}</span>
            <span className="animate-pulse text-indigo-400">|</span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99,102,241,0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-black font-semibold text-lg hover:bg-white/90 transition-all shadow-lg shadow-white/5"
          >
            {t.hero.ctaPrimary}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:bg-white/5 transition-all backdrop-blur-sm"
          >
            <Play className="w-5 h-5" />
            {t.hero.ctaSecondary}
          </motion.button>
        </motion.div>

        {/* Code Preview with 3D tilt */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative max-w-3xl mx-auto"
          style={{ perspective: '1000px' }}
        >
          <motion.div 
            className="relative rounded-2xl overflow-hidden border border-white/10"
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 25px 50px -12px rgba(99,102,241,0.15), 0 0 0 1px rgba(255,255,255,0.05)',
            }}
            whileHover={{ 
              rotateX: -2, 
              rotateY: 2,
              transition: { duration: 0.3 }
            }}
          >
            {/* Window Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-xs text-white/40 font-mono">workflow.js</span>
            </div>
            {/* Code Content */}
            <div className="p-6 text-left overflow-x-auto">
              <pre className="text-sm font-mono">
                <code className="text-white/80">
                  {codeLines.map((line, i) => (
                    <div key={i} className="flex">
                      <span className="text-white/20 w-8 text-right mr-4 select-none">{i + 1}</span>
                      <span dangerouslySetInnerHTML={{
                        __html: line
                          .replace(/\/\/.*$/, '<span class="text-green-400/60">$&</span>')
                          .replace(/('.*?')|(".*?")/g, '<span class="text-yellow-400/80">$&</span>')
                          .replace(/\b(const|new|var|let|function|return|if|else)\b/g, '<span class="text-purple-400">$&</span>')
                          .replace(/\b(addNode|deploy|AIWorkflow)\b/g, '<span class="text-cyan-400">$&</span>')
                          .replace(/\b(input|output|type|prompt|format|text|json)\b(?=\s*:)/g, '<span class="text-orange-400">$&</span>')
                      }} />
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl -z-10 opacity-60" />
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: '50K+', label: t.hero.stats.workflows },
            { value: '12K+', label: t.hero.stats.developers },
            { value: '2.5M+', label: t.hero.stats.apiCalls },
            { value: '99.99%', label: t.hero.stats.uptime },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
