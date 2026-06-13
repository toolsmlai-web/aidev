import { motion } from 'framer-motion'
import { useLanguage } from '@/hooks/useLanguage'

interface Text3DProps {
  children: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export default function Text3D({ children, className = '', as: Tag = 'span' }: Text3DProps) {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Tag className="relative z-10">{children}</Tag>
      <span 
        className="absolute inset-0 blur-sm opacity-50"
        style={{
          background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transform: 'translateY(2px)',
        }}
      >
        {children}
      </span>
    </motion.span>
  )
}
