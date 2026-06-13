import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/hooks/useLanguage'
import { Bot, Send, Sparkles, User, Loader2 } from 'lucide-react'

const demoMessages = [
  { role: 'user', content: 'Analyze this customer feedback data' },
  { role: 'ai', content: 'Processing 1,247 feedback entries...', loading: true },
  { role: 'ai', content: 'Analysis complete! Key findings: 87% satisfaction rate, top concerns: shipping delays (23%), product quality (12%). Recommendations generated.', loading: false },
]

export default function DemoPreview() {
  const { ref, isVisible } = useScrollAnimation(0.2)
  const { t } = useLanguage()

  return (
    <section ref={ref} className="py-32 bg-gradient-to-b from-black via-indigo-950/20 to-black relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
            {t.demo.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {t.demo.headline.split('action')[0]}
            <span className="text-gradient">action</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={isVisible ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden border border-white/10"
          style={{
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(30px)',
            boxShadow: '0 25px 80px -20px rgba(99,102,241,0.2), 0 0 0 1px rgba(255,255,255,0.05)',
            perspective: '1000px',
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 bg-white/5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-xs text-white/40 font-mono">AI Workflow - Customer Feedback Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>
          </div>

          <div className="p-8 space-y-5">
            {demoMessages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: msg.role === 'user' ? 30 : -30 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.3 }}
                className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <motion.div 
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user' ? 'bg-white/10' : 'bg-indigo-500/20'
                  }`}
                  whileHover={{ scale: 1.1 }}
                >
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white/60" /> : <Bot className="w-5 h-5 text-indigo-400" />}
                </motion.div>
                <div className={`max-w-[75%] rounded-2xl px-5 py-3.5 ${
                  msg.role === 'user' 
                    ? 'bg-white/10 text-white' 
                    : 'bg-indigo-500/10 border border-indigo-500/20 text-white/80'
                }`}>
                  <div className="flex items-center gap-2">
                    {msg.loading && <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />}
                    <span className="text-sm leading-relaxed">{msg.content}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 1.5 }}
              className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10"
            >
              <div className="flex-1 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span className="text-sm text-white/40">{t.demo.placeholder}</span>
              </div>
              <motion.button 
                className="p-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send className="w-5 h-5 text-white" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
