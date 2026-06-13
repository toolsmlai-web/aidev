import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useLanguage } from '@/hooks/useLanguage'

interface FeatureCard3DProps {
  icon: React.ReactNode
  title: string
  description: string
  color: string
  index: number
}

export default function FeatureCard3D({ icon, title, description, color, index }: FeatureCard3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative group cursor-pointer"
    >
      <div 
        className="relative rounded-2xl p-8 border border-white/10 overflow-hidden transition-all duration-500"
        style={{
          background: isHovered 
            ? `linear-gradient(135deg, rgba(0,0,0,0.9) 0%, ${color}15 100%)` 
            : 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          transform: 'translateZ(50px)',
        }}
      >
        {/* Glow effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${color}20, transparent 70%)`,
          }}
        />

        {/* Icon */}
        <div 
          className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
          style={{ 
            background: `linear-gradient(135deg, ${color}30, ${color}10)`,
            border: `1px solid ${color}30`,
          }}
        >
          {icon}
        </div>

        {/* Content */}
        <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="relative text-white/50 text-sm leading-relaxed">
          {description}
        </p>

        {/* Shine effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 55%, transparent 60%)',
            transform: 'translateX(-100%)',
            animation: isHovered ? 'shine 1s ease-in-out' : 'none',
          }}
        />
      </div>
    </motion.div>
  )
}
